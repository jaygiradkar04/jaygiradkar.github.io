/**
 * Scoring calculation logic for Product IQ Assessment
 * Calculates pillar scores, overall score, and level badges
 */

import { Response, PillarScores, Question, Pillar, QuestionType, AssessmentResults } from '../types';

// Level badge thresholds
const LEVEL_THRESHOLDS = {
  EXPERT: 85,
  ADVANCED: 70,
  INTERMEDIATE: 55,
  DEVELOPING: 40,
  BEGINNER: 0,
};

/**
 * Calculate pillar scores from responses
 * @param responses - User responses to questions
 * @param questions - All assessment questions
 * @returns Pillar scores (0-100 for each pillar)
 */
export function calculatePillarScores(
  responses: Response[],
  questions: Question[]
): PillarScores {
  const pillarScores: PillarScores = {
    strategy: 0,
    execution: 0,
    analytics: 0,
    leadership: 0,
    innovation: 0,
  };

  // Group questions by pillar
  const questionsByPillar = new Map<Pillar, Question[]>();
  questions.forEach(q => {
    if (!questionsByPillar.has(q.pillar)) {
      questionsByPillar.set(q.pillar, []);
    }
    questionsByPillar.get(q.pillar)!.push(q);
  });

  // Calculate score for each pillar
  Object.values(Pillar).forEach(pillar => {
    const pillarQuestions = questionsByPillar.get(pillar) || [];
    if (pillarQuestions.length === 0) {
      return;
    }

    let totalWeightedScore = 0;
    let totalWeight = 0;

    pillarQuestions.forEach(question => {
      const response = responses.find(r => r.questionId === question.id);
      if (!response) {
        return;
      }

      const weight = question.weight || 1.0;
      const normalizedScore = normalizeScore(response.value, question);
      
      totalWeightedScore += normalizedScore * weight;
      totalWeight += weight;
    });

    // Calculate average score for this pillar (0-100)
    pillarScores[pillar] = totalWeight > 0 ? (totalWeightedScore / totalWeight) * 100 : 0;
  });

  return pillarScores;
}

/**
 * Normalize a response value to a 0-1 scale based on question type
 * @param value - Response value
 * @param question - Question definition
 * @returns Normalized score (0-1)
 */
function normalizeScore(value: string | number | string[], question: Question): number {
  switch (question.type) {
    case QuestionType.MULTIPLE_CHOICE:
      // For multiple choice, first option gets highest score
      if (typeof value === 'string' && question.options) {
        const index = question.options.indexOf(value);
        if (index === -1) return 0;
        // First option = 1.0, second = 0.75, third = 0.5, fourth = 0.25
        return 1.0 - (index * 0.25);
      }
      return 0;

    case QuestionType.SLIDER:
      // For slider, normalize to 0-1 range
      if (typeof value === 'number' && question.min !== undefined && question.max !== undefined) {
        const range = question.max - question.min;
        return range > 0 ? (value - question.min) / range : 0;
      }
      return 0;

    case QuestionType.DRAG_DROP:
      // For drag-drop, calculate score based on position
      // First item = 1.0, second = 0.75, third = 0.5, fourth = 0.25
      if (Array.isArray(value) && question.options) {
        const numOptions = question.options.length;
        let totalScore = 0;
        
        value.forEach((_, index) => {
          const positionScore = 1.0 - (index / numOptions);
          totalScore += positionScore;
        });
        
        // Average the position scores
        return value.length > 0 ? totalScore / value.length : 0;
      }
      return 0;

    default:
      return 0;
  }
}

/**
 * Calculate overall Product IQ score from pillar scores
 * @param pillarScores - Scores for each pillar
 * @returns Overall score (0-100)
 */
export function calculateOverallScore(pillarScores: PillarScores): number {
  const scores = Object.values(pillarScores);
  const sum = scores.reduce((acc, score) => acc + score, 0);
  return scores.length > 0 ? sum / scores.length : 0;
}

/**
 * Determine level badge based on overall score
 * @param overallScore - Overall Product IQ score (0-100)
 * @returns Level badge string
 */
export function determineLevelBadge(overallScore: number): string {
  if (overallScore >= LEVEL_THRESHOLDS.EXPERT) {
    return 'Product Expert';
  } else if (overallScore >= LEVEL_THRESHOLDS.ADVANCED) {
    return 'Advanced PM';
  } else if (overallScore >= LEVEL_THRESHOLDS.INTERMEDIATE) {
    return 'Intermediate PM';
  } else if (overallScore >= LEVEL_THRESHOLDS.DEVELOPING) {
    return 'Developing PM';
  } else {
    return 'Beginner PM';
  }
}

/**
 * Identify top 2 pillars (strengths)
 * @param pillarScores - Scores for each pillar
 * @returns Array of top 2 pillars
 */
export function identifyStrengths(pillarScores: PillarScores): Pillar[] {
  const sortedPillars = Object.entries(pillarScores)
    .sort(([, a], [, b]) => b - a)
    .map(([pillar]) => pillar as Pillar);
  
  return sortedPillars.slice(0, 2);
}

/**
 * Identify bottom 2 pillars (weaknesses)
 * @param pillarScores - Scores for each pillar
 * @returns Array of bottom 2 pillars
 */
export function identifyWeaknesses(pillarScores: PillarScores): Pillar[] {
  const sortedPillars = Object.entries(pillarScores)
    .sort(([, a], [, b]) => a - b)
    .map(([pillar]) => pillar as Pillar);
  
  return sortedPillars.slice(0, 2);
}

/**
 * Calculate complete assessment results
 * @param responses - User responses
 * @param questions - All assessment questions
 * @returns Complete assessment results
 */
export function calculateResults(
  responses: Response[],
  questions: Question[]
): AssessmentResults {
  const pillarScores = calculatePillarScores(responses, questions);
  const overallScore = calculateOverallScore(pillarScores);
  const levelBadge = determineLevelBadge(overallScore);
  const strengths = identifyStrengths(pillarScores);
  const weaknesses = identifyWeaknesses(pillarScores);

  return {
    overallScore,
    pillarScores,
    levelBadge,
    strengths,
    weaknesses,
  };
}
