import { createGame } from '../../src/app.js';

/**
 * createTestGame() returns a completely fresh, isolated game instance.
 *
 * Convention: EVERY test file must use this helper instead of
 * manually constructing game components. This guarantees that
 * tests never share state and can run in any order.
 */
export function createTestGame() {
  return createGame();
}
