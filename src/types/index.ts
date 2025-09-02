export interface User {
  _id: string;
  email: string;
  name: string;
  role: 'admin' | 'user';
  createdAt: Date;
  updatedAt: Date;
}

export interface Question {
  _id: string;
  type: 'multiple-choice' | 'text' | 'rating' | 'checkbox';
  question: string;
  options?: string[];
  required: boolean;
  order: number;
}

export interface Survey {
  _id: string;
  title: string;
  description: string;
  questions: Question[];
  createdBy: string;
  isActive: boolean;
  startDate?: Date;
  endDate?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface SurveyAssignment {
  _id: string;
  userId: string;
  surveyId: string;
  assignedAt: Date;
  completedAt?: Date;
  status: 'assigned' | 'in-progress' | 'completed';
}

export interface Response {
  _id: string;
  userId: string;
  surveyId: string;
  answers: {
    questionId: string;
    answer: string | string[];
  }[];
  submittedAt: Date;
}

export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
}
