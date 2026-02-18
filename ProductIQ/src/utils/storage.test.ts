/**
 * Property-based tests for localStorage persistence layer
 * Feature: product-iq-assessment
 */

import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import * as fc from 'fast-check';
import {
  saveAssessmentData,
  loadAssessmentData,
  clearAssessmentData,
  isStorageAvailable,
  StorageQuotaError,
  StorageUnavailableError,
} from './storage';
import { AssessmentPhase, Pillar, Response, AssessmentResults, UserInfo } from '../types';

// Mock localStorage for testing
class LocalStorageMock {
  private store: Map<string, string> = new Map();
  private quotaLimit: number = Infinity;

  getItem(key: string): string | null {
    return this.store.get(key) || null;
  }

  setItem(key: string, value: string): void {
    const size = new Blob([value]).size;
    if (size > this.quotaLimit) {
      const error = new DOMException('QuotaExceededError');
      error.name = 'QuotaExceededError';
      throw error;
    }
    this.store.set(key, value);
  }

  removeItem(key: string): void {
    this.store.delete(key);
  }

  clear(): void {
    this.store.clear();
  }

  setQuotaLimit(limit: number): void {
    this.quotaLimit = limit;
  }
}

let localStorageMock: LocalStorageMock;

beforeEach(() => {
  localStorageMock = new LocalStorageMock();
  global.localStorage = localStorageMock as any;
});

afterEach(() => {
  localStorageMock.clear();
});

// Arbitraries for generating test data
const assessmentPhaseArb = fc.constantFrom(
  AssessmentPhase.LANDING,
  AssessmentPhase.ASSESSMENT,
  AssessmentPhase.RESULTS_PREVIEW,
  AssessmentPhase.EMAIL_CAPTURE,
  AssessmentPhase.DETAILED_RESULTS
);

const pillarArb = fc.constantFrom(
  Pillar.STRATEGY,
  Pillar.EXECUTION,
  Pillar.ANALYTICS,
  Pillar.LEADERSHIP,
  Pillar.INNOVATION
);

const responseArb = fc.record({
  questionId: fc.string({ minLength: 1, maxLength: 50 }),
  value: fc.oneof(
    fc.string(),
    fc.integer({ min: 0, max: 10 }),
    fc.array(fc.string(), { minLength: 1, maxLength: 5 })
  ),
  timestamp: fc.integer({ min: 0, max: Date.now() }),
});

const pillarScoresArb = fc.record({
  strategy: fc.float({ min: 0, max: 100 }),
  execution: fc.float({ min: 0, max: 100 }),
  analytics: fc.float({ min: 0, max: 100 }),
  leadership: fc.float({ min: 0, max: 100 }),
  innovation: fc.float({ min: 0, max: 100 }),
});

const assessmentResultsArb = fc.record({
  overallScore: fc.float({ min: 0, max: 100 }),
  pillarScores: pillarScoresArb,
  levelBadge: fc.constantFrom(
    'Product Expert',
    'Advanced PM',
    'Intermediate PM',
    'Developing PM',
    'Beginner PM'
  ),
  strengths: fc.array(pillarArb, { minLength: 2, maxLength: 2 }),
  weaknesses: fc.array(pillarArb, { minLength: 2, maxLength: 2 }),
});

const userInfoArb = fc.record({
  name: fc.string({ minLength: 1, maxLength: 100 }),
  email: fc.emailAddress(),
  capturedAt: fc.integer({ min: 0, max: Date.now() }),
});

const assessmentDataArb = fc.record({
  currentPhase: assessmentPhaseArb,
  currentQuestionIndex: fc.integer({ min: 0, max: 24 }),
  responses: fc.array(responseArb, { maxLength: 25 }),
  results: fc.option(assessmentResultsArb, { nil: undefined }),
  userInfo: fc.option(userInfoArb, { nil: undefined }),
});

describe('Storage Persistence Layer', () => {
  describe('Property 7: Data Persistence Round Trip', () => {
    /**
     * **Feature: product-iq-assessment, Property 7: Data Persistence Round Trip**
     * **Validates: Requirements 6.1, 6.3, 6.4**
     * 
     * Property: For any valid assessment data, saving and then loading
     * should return data that is deeply equal to the original data.
     * 
     * This ensures:
     * - Data is correctly serialized and deserialized
     * - No data loss occurs during storage operations
     * - All data types are preserved correctly
     */
    it('should preserve data integrity through save/load cycle', () => {
      fc.assert(
        fc.property(assessmentDataArb, (data) => {
          // Save the data
          saveAssessmentData(data);

          // Load the data back
          const loaded = loadAssessmentData();

          // Verify data is not null
          expect(loaded).not.toBeNull();

          // Verify all fields match (excluding lastUpdated which is added by save)
          expect(loaded!.currentPhase).toBe(data.currentPhase);
          expect(loaded!.currentQuestionIndex).toBe(data.currentQuestionIndex);
          expect(loaded!.responses).toEqual(data.responses);
          expect(loaded!.results).toEqual(data.results);
          expect(loaded!.userInfo).toEqual(data.userInfo);
          expect(loaded!.lastUpdated).toBeGreaterThan(0);
        }),
        { numRuns: 100 }
      );
    });

    it('should handle multiple save/load cycles without data corruption', () => {
      fc.assert(
        fc.property(
          fc.array(assessmentDataArb, { minLength: 1, maxLength: 10 }),
          (dataArray) => {
            let lastLoaded = null;

            for (const data of dataArray) {
              saveAssessmentData(data);
              lastLoaded = loadAssessmentData();

              expect(lastLoaded).not.toBeNull();
              expect(lastLoaded!.currentPhase).toBe(data.currentPhase);
              expect(lastLoaded!.currentQuestionIndex).toBe(data.currentQuestionIndex);
            }
          }
        ),
        { numRuns: 100 }
      );
    });

    it('should return null when no data exists', () => {
      clearAssessmentData();
      const loaded = loadAssessmentData();
      expect(loaded).toBeNull();
    });
  });

  describe('Error Handling', () => {
    it('should throw StorageQuotaError when quota is exceeded', () => {
      fc.assert(
        fc.property(assessmentDataArb, (data) => {
          // Set a very small quota limit
          localStorageMock.setQuotaLimit(10);

          expect(() => saveAssessmentData(data)).toThrow(StorageQuotaError);
        }),
        { numRuns: 10 }
      );
    });

    it('should throw StorageUnavailableError when localStorage is not available', () => {
      // Remove localStorage
      (global as any).localStorage = undefined;

      expect(() => isStorageAvailable()).not.toThrow();
      expect(isStorageAvailable()).toBe(false);

      fc.assert(
        fc.property(assessmentDataArb, (data) => {
          expect(() => saveAssessmentData(data)).toThrow(StorageUnavailableError);
        }),
        { numRuns: 10 }
      );

      // Restore localStorage
      global.localStorage = localStorageMock as any;
    });
  });

  describe('Storage Availability', () => {
    it('should correctly detect localStorage availability', () => {
      expect(isStorageAvailable()).toBe(true);

      // Remove localStorage
      (global as any).localStorage = undefined;
      expect(isStorageAvailable()).toBe(false);

      // Restore localStorage
      global.localStorage = localStorageMock as any;
      expect(isStorageAvailable()).toBe(true);
    });
  });

  describe('Clear Functionality', () => {
    it('should clear stored data', () => {
      fc.assert(
        fc.property(assessmentDataArb, (data) => {
          saveAssessmentData(data);
          expect(loadAssessmentData()).not.toBeNull();

          clearAssessmentData();
          expect(loadAssessmentData()).toBeNull();
        }),
        { numRuns: 100 }
      );
    });
  });
});

  describe('Property 8: State Restoration After Interruption', () => {
    /**
     * **Feature: product-iq-assessment, Property 8: State Restoration After Interruption**
     * **Validates: Requirement 6.2**
     * 
     * Property: If a user's assessment is interrupted (browser close, page refresh),
     * the state should be fully restorable from localStorage, allowing them to
     * continue from where they left off.
     * 
     * This ensures:
     * - Assessment progress is not lost on interruption
     * - Users can resume from the exact question they were on
     * - All previous responses are preserved
     * - Current phase is correctly restored
     */
    it('should restore assessment state after interruption', () => {
      fc.assert(
        fc.property(
          assessmentDataArb,
          fc.integer({ min: 0, max: 24 }),
          (initialData, interruptionPoint) => {
            // Simulate user progressing through assessment
            const progressData = {
              ...initialData,
              currentQuestionIndex: interruptionPoint,
              responses: initialData.responses.slice(0, interruptionPoint),
            };

            // Save state before interruption
            saveAssessmentData(progressData);

            // Simulate interruption (browser close/refresh)
            // In real scenario, this would be a new session

            // Restore state after interruption
            const restored = loadAssessmentData();

            // Verify state is fully restored
            expect(restored).not.toBeNull();
            expect(restored!.currentPhase).toBe(progressData.currentPhase);
            expect(restored!.currentQuestionIndex).toBe(interruptionPoint);
            expect(restored!.responses).toHaveLength(interruptionPoint);
            expect(restored!.responses).toEqual(progressData.responses);
          }
        ),
        { numRuns: 100 }
      );
    });

    it('should handle interruption at any assessment phase', () => {
      fc.assert(
        fc.property(assessmentPhaseArb, assessmentDataArb, (phase, data) => {
          const phaseData = {
            ...data,
            currentPhase: phase,
          };

          saveAssessmentData(phaseData);
          const restored = loadAssessmentData();

          expect(restored).not.toBeNull();
          expect(restored!.currentPhase).toBe(phase);
        }),
        { numRuns: 100 }
      );
    });

    it('should preserve partial results during interruption', () => {
      fc.assert(
        fc.property(
          assessmentDataArb,
          fc.option(assessmentResultsArb, { nil: undefined }),
          (data, partialResults) => {
            const dataWithResults = {
              ...data,
              results: partialResults,
            };

            saveAssessmentData(dataWithResults);
            const restored = loadAssessmentData();

            expect(restored).not.toBeNull();
            expect(restored!.results).toEqual(partialResults);
          }
        ),
        { numRuns: 100 }
      );
    });

    it('should preserve user info during interruption', () => {
      fc.assert(
        fc.property(
          assessmentDataArb,
          fc.option(userInfoArb, { nil: undefined }),
          (data, userInfo) => {
            const dataWithUser = {
              ...data,
              userInfo,
            };

            saveAssessmentData(dataWithUser);
            const restored = loadAssessmentData();

            expect(restored).not.toBeNull();
            expect(restored!.userInfo).toEqual(userInfo);
          }
        ),
        { numRuns: 100 }
      );
    });

    it('should handle multiple interruption and restoration cycles', () => {
      fc.assert(
        fc.property(
          fc.array(assessmentDataArb, { minLength: 2, maxLength: 5 }),
          (dataSequence) => {
            let lastRestored = null;

            for (const data of dataSequence) {
              // Save current state
              saveAssessmentData(data);

              // Simulate interruption and restoration
              lastRestored = loadAssessmentData();

              expect(lastRestored).not.toBeNull();
              expect(lastRestored!.currentPhase).toBe(data.currentPhase);
              expect(lastRestored!.currentQuestionIndex).toBe(data.currentQuestionIndex);
            }
          }
        ),
        { numRuns: 100 }
      );
    });
  });
});
