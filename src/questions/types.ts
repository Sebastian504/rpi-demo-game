/**
 * Core types for Quiz Quest.
 *
 * Every question in the game follows this exact shape.
 * New categories, modes, and features must use these types —
 * never invent ad-hoc data structures for questions or answers.
 */

export interface Question {
  id: string;
  text: string;
  options: string[]; // exactly 4 options
  correctIndex: number; // 0–3
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface PlayerAnswer {
  questionId: string;
  selectedIndex: number;
  correct: boolean;
  pointsEarned: number;
}

export interface GameConfig {
  questionCount: number;
  categories?: string[];
  difficulty?: Question['difficulty'];
  timeLimitMs?: number | null;
}

export interface RoundResult {
  question: Question;
  answer: PlayerAnswer;
  questionNumber: number;
  totalQuestions: number;
}
