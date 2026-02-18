/**
 * Core type definitions for Product IQ Assessment Tool
 */

// Enums for question types and assessment phases
export enum QuestionType {
  MULTIPLE_CHOICE = 'multiple_choice',
  DRAG_DROP = 'drag_drop',
  SLIDER = 'slider',
}

export enum AssessmentPhase {
  LANDING = 'landing',
  ASSESSMENT = 'assessment',
  RESULTS_PREVIEW = 'results_preview',
  EMAIL_CAPTURE = 'email_capture',
  DETAILED_RESULTS = 'detailed_results',
}

export enum Pillar {
  STRATEGY = 'strategy',
  EXECUTION = 'execution',
  ANALYTICS = 'analytics',
  LEADERSHIP = 'leadership',
  INNOVATION = 'innovation',
}

// Question interface
export interface Question {
  id: string;
  pillar: Pillar;
  type: QuestionType;
  text: string;
  options?: string[]; // For multiple choice
  min?: number; // For slider
  max?: number; // For slider
  weight?: number; // Scoring weight
}

// Response interface
export interface Response {
  questionId: string;
  value: string | number | string[]; // Supports multiple choice, slider, or drag-drop
  timestamp: number;
}

// Pillar scores interface
export interface PillarScores {
  strategy: number;
  execution: number;
  analytics: number;
  leadership: number;
  innovation: number;
}

// User info interface
export interface UserInfo {
  name: string;
  email: string;
  capturedAt: number;
}

// Overall assessment results
export interface AssessmentResults {
  overallScore: number; // 0-100
  pillarScores: PillarScores;
  levelBadge: string;
  strengths: Pillar[];
  weaknesses: Pillar[];
}

// Storage schema with versioning
export interface StorageSchema {
  version: string;
  data: {
    currentPhase: AssessmentPhase;
    currentQuestionIndex: number;
    responses: Response[];
    results?: AssessmentResults;
    userInfo?: UserInfo;
    lastUpdated: number;
  };
}

// Assessment store interface with all required actions
export interface AssessmentStore {
  // State
  currentPhase: AssessmentPhase;
  questions: Question[];
  currentQuestionIndex: number;
  responses: Response[];
  results: AssessmentResults | null;
  userInfo: UserInfo | null;

  // Actions
  startAssessment: () => void;
  answerQuestion: (questionId: string, value: string | number | string[]) => void;
  nextQuestion: () => void;
  calculateResults: () => void;
  captureEmail: (name: string, email: string) => void;
  resetAssessment: () => void;
  loadFromStorage: () => void;
  saveToStorage: () => void;
  setCurrentPhase: (phase: AssessmentPhase) => void;
}
