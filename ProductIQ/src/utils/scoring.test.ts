/**
 * Property-based tests for score calculation validity
 * Feature: product-iq-assessment, Property 4: Score Calculation Validity
 * Validates: Requirements 3.1, 3.2, 3.3
 */

import * as fc from 'fast-check';
import {
  calculatePillarScores,
  calculateOverallScore,
  determineLevelBadge,
  identifyStrengths,
  identifyWeaknesses,
  calculateResults,
} from './scoring';
import { Response, Question, Pillar, QuestionType, PillarScores } from '../types';
import { QUESTIONS } from '../data/questions';

describe('Property 4: Score Calculation Validity', () => {
  // Arbitraries for property-based testing
  const pillarArb = fc.constantFrom(...Object.values(Pillar));
  
  const multipleChoiceResponseArb = (questionId: string, options: string[]) =>
    fc.record({
      questionId: fc.constant(questionId),
      value: fc.constantFrom(...options),
      timestamp: fc.integer({ min: 0 }),
    });

  const sliderResponseArb = (questionId: string, min: number, max: number) =>
    fc.record({
      questionId: fc.constant(questionId),
      value: fc.integer({ min, max }),
      timestamp: fc.integer({ min: 0 }),
    });

  const dragDropResponseArb = (questionId: string, options: string[]) =>
    fc.record({
      questionId: fc.constant(questionId),
      value: fc.shuffledSubarray(options, { minLength: options.length, maxLength: options.length }),
      timestamp: fc.integer({ min: 0 }),
    });

  test('pillar scores should always be in 0-100 range', () => {
    // Generate responses for all questions
    const responsesArb = fc.array(
      fc.oneof(
        ...QUESTIONS.map(q => {
          if (q.type === QuestionType.MULTIPLE_CHOICE && q.options) {
            return multipleChoiceResponseArb(q.id, q.options);
          } else if (q.type === QuestionType.SLIDER && q.min !== undefined && q.max !== undefined) {
            return sliderResponseArb(q.id, q.min, q.max);
          } else if (q.type === QuestionType.DRAG_DROP && q.options) {
            return dragDropResponseArb(q.id, q.options);
          }
          return fc.constant({ questionId: q.id, value: 0, timestamp: 0 });
        })
      ),
      { minLength: 1, maxLength: QUESTIONS.length }
    );

    fc.assert(
      fc.property(responsesArb, (responses) => {
        const pillarScores = calculatePillarScores(responses, QUESTIONS);
        
        return Object.values(pillarScores).every(score => score >= 0 && score <= 100);
      }),
      { numRuns: 10 }
    );
  });

  test('overall score should always be in 0-100 range', () => {
    const pillarScoresArb = fc.record({
      strategy: fc.float({ min: 0, max: 100 }),
      execution: fc.float({ min: 0, max: 100 }),
      analytics: fc.float({ min: 0, max: 100 }),
      leadership: fc.float({ min: 0, max: 100 }),
      innovation: fc.float({ min: 0, max: 100 }),
    });

    fc.assert(
      fc.property(pillarScoresArb, (pillarScores) => {
        const overallScore = calculateOverallScore(pillarScores);
        
        return overallScore >= 0 && overallScore <= 100;
      }),
      { numRuns: 10 }
    );
  });

  test('overall score should be average of pillar scores', () => {
    const pillarScoresArb = fc.record({
      strategy: fc.float({ min: 0, max: 100 }),
      execution: fc.float({ min: 0, max: 100 }),
      analytics: fc.float({ min: 0, max: 100 }),
      leadership: fc.float({ min: 0, max: 100 }),
      innovation: fc.float({ min: 0, max: 100 }),
    });

    fc.assert(
      fc.property(pillarScoresArb, (pillarScores) => {
        const overallScore = calculateOverallScore(pillarScores);
        const expectedAverage = Object.values(pillarScores).reduce((a, b) => a + b, 0) / 5;
        
        // Allow small floating point error
        return Math.abs(overallScore - expectedAverage) < 0.001;
      }),
      { numRuns: 10 }
    );
  });

  test('level badge should match score thresholds', () => {
    fc.assert(
      fc.property(
        fc.float({ min: 0, max: 100 }),
        (score) => {
          const badge = determineLevelBadge(score);
          
          if (score >= 85) {
            return badge === 'Product Expert';
          } else if (score >= 70) {
            return badge === 'Advanced PM';
          } else if (score >= 55) {
            return badge === 'Intermediate PM';
          } else if (score >= 40) {
            return badge === 'Developing PM';
          } else {
            return badge === 'Beginner PM';
          }
        }
      ),
      { numRuns: 10 }
    );
  });

  test('strengths should return exactly 2 pillars', () => {
    const pillarScoresArb = fc.record({
      strategy: fc.float({ min: 0, max: 100 }),
      execution: fc.float({ min: 0, max: 100 }),
      analytics: fc.float({ min: 0, max: 100 }),
      leadership: fc.float({ min: 0, max: 100 }),
      innovation: fc.float({ min: 0, max: 100 }),
    });

    fc.assert(
      fc.property(pillarScoresArb, (pillarScores) => {
        const strengths = identifyStrengths(pillarScores);
        
        return strengths.length === 2;
      }),
      { numRuns: 10 }
    );
  });

  test('weaknesses should return exactly 2 pillars', () => {
    const pillarScoresArb = fc.record({
      strategy: fc.float({ min: 0, max: 100 }),
      execution: fc.float({ min: 0, max: 100 }),
      analytics: fc.float({ min: 0, max: 100 }),
      leadership: fc.float({ min: 0, max: 100 }),
      innovation: fc.float({ min: 0, max: 100 }),
    });

    fc.assert(
      fc.property(pillarScoresArb, (pillarScores) => {
        const weaknesses = identifyWeaknesses(pillarScores);
        
        return weaknesses.length === 2;
      }),
      { numRuns: 10 }
    );
  });

  test('strengths should have higher scores than weaknesses', () => {
    const pillarScoresArb = fc.record({
      strategy: fc.float({ min: 0, max: 100 }),
      execution: fc.float({ min: 0, max: 100 }),
      analytics: fc.float({ min: 0, max: 100 }),
      leadership: fc.float({ min: 0, max: 100 }),
      innovation: fc.float({ min: 0, max: 100 }),
    });

    fc.assert(
      fc.property(pillarScoresArb, (pillarScores) => {
        const strengths = identifyStrengths(pillarScores);
        const weaknesses = identifyWeaknesses(pillarScores);
        
        const minStrengthScore = Math.min(...strengths.map(p => pillarScores[p]));
        const maxWeaknessScore = Math.max(...weaknesses.map(p => pillarScores[p]));
        
        return minStrengthScore >= maxWeaknessScore;
      }),
      { numRuns: 10 }
    );
  });

  test('calculateResults should return valid assessment results', () => {
    const responsesArb = fc.array(
      fc.oneof(
        ...QUESTIONS.map(q => {
          if (q.type === QuestionType.MULTIPLE_CHOICE && q.options) {
            return multipleChoiceResponseArb(q.id, q.options);
          } else if (q.type === QuestionType.SLIDER && q.min !== undefined && q.max !== undefined) {
            return sliderResponseArb(q.id, q.min, q.max);
          } else if (q.type === QuestionType.DRAG_DROP && q.options) {
            return dragDropResponseArb(q.id, q.options);
          }
          return fc.constant({ questionId: q.id, value: 0, timestamp: 0 });
        })
      ),
      { minLength: 1, maxLength: QUESTIONS.length }
    );

    fc.assert(
      fc.property(responsesArb, (responses) => {
        const results = calculateResults(responses, QUESTIONS);
        
        // Check all scores are in valid range
        const scoresValid = Object.values(results.pillarScores).every(s => s >= 0 && s <= 100);
        const overallValid = results.overallScore >= 0 && results.overallScore <= 100;
        
        // Check strengths and weaknesses
        const strengthsValid = results.strengths.length === 2;
        const weaknessesValid = results.weaknesses.length === 2;
        
        // Check level badge exists
        const badgeValid = typeof results.levelBadge === 'string' && results.levelBadge.length > 0;
        
        return scoresValid && overallValid && strengthsValid && weaknessesValid && badgeValid;
      }),
      { numRuns: 10 }
    );
  });

  test('higher response values should generally lead to higher scores', () => {
    // Test with slider questions
    const sliderQuestion = QUESTIONS.find(q => q.type === QuestionType.SLIDER)!;
    
    fc.assert(
      fc.property(
        fc.integer({ min: sliderQuestion.min!, max: sliderQuestion.max! - 1 }),
        (value) => {
          const lowResponse: Response = {
            questionId: sliderQuestion.id,
            value: value,
            timestamp: Date.now(),
          };
          
          const highResponse: Response = {
            questionId: sliderQuestion.id,
            value: value + 1,
            timestamp: Date.now(),
          };
          
          const lowScores = calculatePillarScores([lowResponse], [sliderQuestion]);
          const highScores = calculatePillarScores([highResponse], [sliderQuestion]);
          
          return highScores[sliderQuestion.pillar] >= lowScores[sliderQuestion.pillar];
        }
      ),
      { numRuns: 10 }
    );
  });

  test('empty responses should result in zero scores', () => {
    const pillarScores = calculatePillarScores([], QUESTIONS);
    
    expect(Object.values(pillarScores).every(score => score === 0)).toBe(true);
  });

  test('score calculation should be deterministic', () => {
    const responses: Response[] = [
      { questionId: 'strategy-1', value: 'Aligning with business goals and market opportunities', timestamp: 1 },
      { questionId: 'strategy-2', value: 8, timestamp: 2 },
    ];

    const scores1 = calculatePillarScores(responses, QUESTIONS);
    const scores2 = calculatePillarScores(responses, QUESTIONS);
    
    expect(scores1).toEqual(scores2);
  });
});
