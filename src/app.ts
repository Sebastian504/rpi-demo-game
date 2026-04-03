import { QuestionBank } from './questions/QuestionBank.js';
import { Display } from './display/Display.js';
import { GameEngine } from './engine/GameEngine.js';
import { ClassicMode } from './modes/ClassicMode.js';
import { scienceQuestions } from './questions/data/science.js';
import { historyQuestions } from './questions/data/history.js';
import { popcultureQuestions } from './questions/data/popculture.js';

/**
 * createGame() wires every component together and returns them.
 *
 * Convention: ALL assembly happens here — new categories are
 * registered in the QuestionBank here, new modes are registered
 * on the GameEngine here. The rest of the codebase never
 * instantiates these top-level objects on its own.
 *
 * Tests use createTestGame() (in tests/helpers/testContext.ts)
 * which calls this function so every test gets a fresh, isolated
 * game instance.
 */
export function createGame() {
  // Question bank
  const questionBank = new QuestionBank();
  questionBank.addCategory('science', scienceQuestions);
  questionBank.addCategory('history', historyQuestions);
  questionBank.addCategory('popculture', popcultureQuestions);

  // Display
  const display = new Display();

  // Game engine
  const engine = new GameEngine(questionBank, display);

  // Register modes
  engine.registerMode(new ClassicMode());

  return { engine, questionBank, display };
}
