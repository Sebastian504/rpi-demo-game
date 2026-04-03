import { GameMode } from './GameMode.js';
import { GameConfig, Question } from '../questions/types.js';
import { ScoreKeeper } from '../engine/ScoreKeeper.js';

/**
 * ClassicMode: the standard quiz experience.
 *
 * - 10 questions from all categories and difficulties
 * - No time limit
 * - Standard scoring via ScoreKeeper
 */
export class ClassicMode implements GameMode {
  readonly name = 'classic';
  readonly description = 'Answer 10 questions at your own pace. No time pressure!';

  getConfig(): GameConfig {
    return {
      questionCount: 10,
      timeLimitMs: null,
    };
  }

  calculatePoints(question: Question, isCorrect: boolean): number {
    return ScoreKeeper.calculatePoints(question, isCorrect);
  }
}
