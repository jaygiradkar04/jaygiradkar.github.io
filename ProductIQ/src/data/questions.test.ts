/**
 * Property-based tests for assessment structure
 * Feature: product-iq-assessment, Property 1: Assessment Structure Consistency
 * Validates: Requirements 2.1, 2.5
 */

import * as fc from 'fast-check';
import { QUESTIONS } from './questions';
import { Pillar, QuestionType } from '../types';

describe('Property 1: Assessment Structure Consistency', () => {
  test('should have exactly 25 questions', () => {
    expect(QUESTIONS).toHaveLength(25);
  });

  test('should have exactly 5 questions per pillar', () => {
    const pillars = Object.values(Pillar);
    
    pillars.forEach(pillar => {
      const pillarQuestions = QUESTIONS.filter(q => q.pillar === pillar);
      expect(pillarQuestions).toHaveLength(5);
    });
  });

  test('should have valid question types', () => {
    const validTypes = Object.values(QuestionType);
    
    QUESTIONS.forEach(question => {
      expect(validTypes).toContain(question.type);
    });
  });

  test('should have unique question IDs', () => {
    const ids = QUESTIONS.map(q => q.id);
    const uniqueIds = new Set(ids);
    
    expect(uniqueIds.size).toBe(QUESTIONS.length);
  });

  test('should have proper structure for multiple choice questions', () => {
    const multipleChoiceQuestions = QUESTIONS.filter(
      q => q.type === QuestionType.MULTIPLE_CHOICE
    );

    multipleChoiceQuestions.forEach(question => {
      expect(question.options).toBeDefined();
      expect(Array.isArray(question.options)).toBe(true);
      expect(question.options!.length).toBeGreaterThan(0);
    });
  });

  test('should have proper structure for slider questions', () => {
    const sliderQuestions = QUESTIONS.filter(
      q => q.type === QuestionType.SLIDER
    );

    sliderQuestions.forEach(question => {
      expect(question.min).toBeDefined();
      expect(question.max).toBeDefined();
      expect(question.max!).toBeGreaterThan(question.min!);
    });
  });

  test('should have proper structure for drag-drop questions', () => {
    const dragDropQuestions = QUESTIONS.filter(
      q => q.type === QuestionType.DRAG_DROP
    );

    dragDropQuestions.forEach(question => {
      expect(question.options).toBeDefined();
      expect(Array.isArray(question.options)).toBe(true);
      expect(question.options!.length).toBeGreaterThan(1);
    });
  });

  test('should have valid weights', () => {
    QUESTIONS.forEach(question => {
      expect(question.weight).toBeDefined();
      expect(question.weight!).toBeGreaterThan(0);
    });
  });

  test('should have non-empty text for all questions', () => {
    QUESTIONS.forEach(question => {
      expect(question.text).toBeDefined();
      expect(question.text.length).toBeGreaterThan(0);
    });
  });

  test('property: each pillar has a mix of question types', () => {
    fc.assert(
      fc.property(
        fc.constantFrom(...Object.values(Pillar)),
        (pillar) => {
          const pillarQuestions = QUESTIONS.filter(q => q.pillar === pillar);
          const questionTypes = new Set(pillarQuestions.map(q => q.type));
          
          // Each pillar should have at least 2 different question types for variety
          return questionTypes.size >= 2;
        }
      ),
      { numRuns: 10 }
    );
  });

  test('property: question IDs follow consistent naming pattern', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 0, max: QUESTIONS.length - 1 }),
        (index) => {
          const question = QUESTIONS[index];
          const idPattern = /^[a-z]+-\d+$/;
          
          return idPattern.test(question.id);
        }
      ),
      { numRuns: 10 }
    );
  });

  test('property: all questions have required fields based on type', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 0, max: QUESTIONS.length - 1 }),
        (index) => {
          const question = QUESTIONS[index];
          
          // All questions must have these fields
          if (!question.id || !question.pillar || !question.type || !question.text || !question.weight) {
            return false;
          }
          
          // Type-specific validations
          if (question.type === QuestionType.MULTIPLE_CHOICE || question.type === QuestionType.DRAG_DROP) {
            return question.options !== undefined && question.options.length > 0;
          }
          
          if (question.type === QuestionType.SLIDER) {
            return question.min !== undefined && question.max !== undefined && question.max > question.min;
          }
          
          return true;
        }
      ),
      { numRuns: 10 }
    );
  });

  test('property: question distribution is balanced across pillars', () => {
    fc.assert(
      fc.property(
        fc.constant(QUESTIONS),
        (questions) => {
          const pillarCounts = new Map<Pillar, number>();
          
          questions.forEach(q => {
            pillarCounts.set(q.pillar, (pillarCounts.get(q.pillar) || 0) + 1);
          });
          
          const counts = Array.from(pillarCounts.values());
          const allEqual = counts.every(count => count === counts[0]);
          
          return allEqual && counts[0] === 5;
        }
      ),
      { numRuns: 10 }
    );
  });
});
