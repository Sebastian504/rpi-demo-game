import { GameMode } from '../modes/GameMode.js';
import { QuestionBank } from '../questions/QuestionBank.js';
import { Display } from '../display/Display.js';
import { GameState } from './GameState.js';

/**
 * GameEngine is the central coordinator for Quiz Quest.
 *
 * Convention: game modes are registered here via registerMode().
 * Starting a game always goes through startGame(), which creates
 * a fresh GameState. Never instantiate GameState directly outside
 * of GameEngine.
 */
export class GameEngine {
  private modes = new Map<string, GameMode>();

  constructor(
    private readonly questionBank: QuestionBank,
    private readonly display: Display,
  ) {}

  registerMode(mode: GameMode): void {
    this.modes.set(mode.name, mode);
  }

  getModes(): GameMode[] {
    return Array.from(this.modes.values());
  }

  getMode(name: string): GameMode | undefined {
    return this.modes.get(name);
  }

  getDisplay(): Display {
    return this.display;
  }

  getQuestionBank(): QuestionBank {
    return this.questionBank;
  }

  startGame(modeName: string): GameState {
    const mode = this.modes.get(modeName);
    if (!mode) {
      throw new Error(`Unknown game mode: '${modeName}'`);
    }

    const config = mode.getConfig();
    const questions = this.questionBank.getQuestions(config);
    return new GameState(questions, mode);
  }
}
