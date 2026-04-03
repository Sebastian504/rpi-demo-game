import { Question, PlayerAnswer } from '../questions/types.js';
import { GameMode } from '../modes/GameMode.js';

/**
 * GameState tracks everything about a game in progress.
 *
 * Convention: ALL state changes during a game session go through
 * GameState methods. Never track score, progress, or answers in
 * separate variables outside this class.
 */
export class GameState {
  private answers: PlayerAnswer[] = [];
  private currentIndex = 0;
  private totalScore = 0;

  constructor(
    private readonly questions: Question[],
    private readonly mode: GameMode,
  ) {}

  getCurrentQuestion(): Question | null {
    if (this.currentIndex >= this.questions.length) return null;
    return this.questions[this.currentIndex];
  }

  recordAnswer(answer: PlayerAnswer): void {
    this.answers.push(answer);
    this.totalScore += answer.pointsEarned;
    this.currentIndex++;
  }

  isComplete(): boolean {
    return this.currentIndex >= this.questions.length;
  }

  getScore(): number {
    return this.totalScore;
  }

  getAnswers(): PlayerAnswer[] {
    return [...this.answers];
  }

  getProgress(): { current: number; total: number } {
    return { current: this.currentIndex + 1, total: this.questions.length };
  }

  getQuestions(): Question[] {
    return [...this.questions];
  }

  getMode(): GameMode {
    return this.mode;
  }
}
