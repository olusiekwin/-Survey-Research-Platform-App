export interface User {
  id: string;
  email: string;
  name: string;
  role: string;
  token: string;
}

export interface Survey {
  id: string;
  title: string;
  description: string;
  county: string;
  subCounty: string;
  ward: string;
  village: string;
  questions: Question[];
  isActive: boolean;
  createdAt: string;
}

export interface Question {
  id: string;
  type: 'text' | 'number' | 'dropdown' | 'multiple-choice' | 'date' | 'boolean';
  question: string;
  required: boolean;
  options?: string[];
  validation?: {
    min?: number;
    max?: number;
    pattern?: string;
  };
}

export interface Respondent {
  name: string;
  age: number;
  sex: 'Male' | 'Female' | 'Other';
  phoneNumber: string;
  consent: boolean;
}

export interface SurveyResponse {
  id: string;
  surveyId: string;
  respondent: Respondent;
  answers: Record<string, any>;
  location?: {
    latitude: number;
    longitude: number;
  };
  submittedAt: string;
  syncStatus: 'pending' | 'synced' | 'error';
  agentId: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}