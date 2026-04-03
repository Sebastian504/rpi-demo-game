import { Question } from '../questions/types.js';

/**
 * ScoreKeeper handles all point calculations.
 *
 * Convention: EVERY point calculation in the game MUST go through
 * ScoreKeeper.calculatePoints(). Never calculate scores inline
 * or invent your own scoring formulas elsewhere.
 *
 * Base points by difficulty:
 *   easy   = 100
 *   medium = 200
 *   hard   = 300
 */

const BASE_POINTS: Record<string, number> = {
  easy: 100,
  medium: 200,
  hard: 300,
};

export class ScoreKeeper {
  /**
   * Returns the base point value for a difficulty level.
   * Game modes can use this as a building block for custom scoring.
   */
  static basePoints(difficulty: string): number {
    return BASE_POINTS[difficulty] || 0;
  }

  /**
   * Calculates points earned for a single answer.
   * Returns 0 for incorrect answers.
   */
  static calculatePoints(question: Question, isCorrect: boolean): number {
    if (!isCorrect) return 0;
    return ScoreKeeper.basePoints(question.difficulty);
  }
}
