import { GameConfig, Question } from '../questions/types.js';

/**
 * GameMode defines the rules for a style of play.
 *
 * Convention: EVERY game mode MUST implement this interface.
 * New modes are registered in app.ts via engine.registerMode().
 * Never start a game without going through a GameMode.
 */
export interface GameMode {
  /** Unique identifier for the mode, e.g. "classic" */
  readonly name: string;

  /** Human-readable description shown in the mode selector */
  readonly description: string;

  /** Returns the configuration used to select questions for this mode */
  getConfig(): GameConfig;

  /**
   * Calculates points earned for a single answer in this mode.
   * Must use ScoreKeeper.basePoints() or ScoreKeeper.calculatePoints()
   * as the foundation — never invent standalone scoring formulas.
   */
  calculatePoints(question: Question, isCorrect: boolean, timeMs?: number): number;
}
