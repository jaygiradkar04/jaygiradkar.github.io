import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';
import { AssessmentStore, AssessmentPhase, Response, UserInfo } from '../types';
import { QUESTIONS } from '../data/questions';
import { calculateResults } from '../utils/scoring';
import { saveAssessmentData, loadAssessmentData, clearAssessmentData } from '../utils/storage';

export const useAssessmentStore = create<AssessmentStore>()(
  subscribeWithSelector((set, get) => ({
    // Initial state
    currentPhase: AssessmentPhase.LANDING,
    questions: QUESTIONS,
    currentQuestionIndex: 0,
    responses: [],
    results: null,
    userInfo: null,

    // Start the assessment
    startAssessment: () => {
      set({
        currentPhase: AssessmentPhase.ASSESSMENT,
        currentQuestionIndex: 0,
        responses: [],
        results: null,
        userInfo: null,
      });
      get().saveToStorage();
    },

    // Answer a question
    answerQuestion: (questionId: string, value: string | number | string[]) => {
      const { responses } = get();
      const existingIndex = responses.findIndex(r => r.questionId === questionId);

      const newResponse: Response = {
        questionId,
        value,
        timestamp: Date.now(),
      };

      let newResponses: Response[];
      if (existingIndex >= 0) {
        // Update existing response
        newResponses = [...responses];
        newResponses[existingIndex] = newResponse;
      } else {
        // Add new response
        newResponses = [...responses, newResponse];
      }

      set({ responses: newResponses });
      get().saveToStorage();
    },

    // Move to next question or results
    nextQuestion: () => {
      const { currentQuestionIndex, questions, responses } = get();
      const nextIndex = currentQuestionIndex + 1;

      if (nextIndex >= questions.length) {
        // All questions answered, calculate results
        const results = calculateResults(responses, questions);
        set({
          currentPhase: AssessmentPhase.RESULTS_PREVIEW,
          results,
        });
      } else {
        set({ currentQuestionIndex: nextIndex });
      }
      get().saveToStorage();
    },

    // Calculate results
    calculateResults: () => {
      const { responses, questions } = get();
      const results = calculateResults(responses, questions);
      set({ results });
      get().saveToStorage();
    },

    // Capture user email
    captureEmail: (name: string, email: string) => {
      const userInfo: UserInfo = {
        name,
        email,
        capturedAt: Date.now(),
      };
      set({
        userInfo,
        currentPhase: AssessmentPhase.DETAILED_RESULTS,
      });
      get().saveToStorage();
    },

    // Reset the assessment
    resetAssessment: () => {
      set({
        currentPhase: AssessmentPhase.LANDING,
        currentQuestionIndex: 0,
        responses: [],
        results: null,
        userInfo: null,
      });
      clearAssessmentData();
    },

    // Load state from localStorage
    loadFromStorage: () => {
      try {
        const data = loadAssessmentData();
        if (data) {
          // Validate that we have valid data before setting state
          const isValidPhase = Object.values(AssessmentPhase).includes(data.currentPhase);
          const isValidIndex = data.currentQuestionIndex >= 0 && data.currentQuestionIndex < QUESTIONS.length;
          
          if (isValidPhase && isValidIndex) {
            set({
              currentPhase: data.currentPhase,
              currentQuestionIndex: data.currentQuestionIndex,
              responses: data.responses,
              results: data.results || null,
              userInfo: data.userInfo || null,
            });
          } else {
            console.warn('Invalid stored data, resetting to landing page');
            clearAssessmentData();
          }
        }
      } catch (error) {
        console.error('Failed to load assessment data:', error);
        // Clear corrupted data
        try {
          clearAssessmentData();
        } catch {
          // Ignore errors when clearing
        }
      }
    },

    // Save state to localStorage
    saveToStorage: () => {
      try {
        const { currentPhase, currentQuestionIndex, responses, results, userInfo } = get();
        saveAssessmentData({
          currentPhase,
          currentQuestionIndex,
          responses,
          results: results || undefined,
          userInfo: userInfo || undefined,
        });
      } catch (error) {
        console.error('Failed to save assessment data:', error);
      }
    },

    // Set current phase directly
    setCurrentPhase: (phase: AssessmentPhase) => {
      set({ currentPhase: phase });
      get().saveToStorage();
    },
  }))
);
