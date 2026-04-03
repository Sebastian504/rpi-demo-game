# Quiz Quest — Project Conventions

## Build & Test

```bash
npm install        # install dependencies
npm run build      # compile TypeScript
npm test           # run tests (vitest)
npm start          # play the game
```

## Core Conventions

1. **QuestionBank** — every question set is registered via `questionBank.addCategory()` in `src/app.ts`. Question data lives in `src/questions/data/`. Never hard-code questions elsewhere.

2. **ScoreKeeper** — all point calculations use `ScoreKeeper.calculatePoints()` or `ScoreKeeper.basePoints()` from `src/engine/ScoreKeeper.ts`. Never calculate scores inline.

3. **Display** — all user-facing text is formatted through `Display` methods in `src/display/Display.ts`. Never use `console.log()` directly for game output.

4. **GameMode interface** — every game mode implements `GameMode` from `src/modes/GameMode.ts`. Modes are registered via `engine.registerMode()` in `src/app.ts`.

5. **GameState** — all in-game state (score, progress, answers) is tracked through `GameState` from `src/engine/GameState.ts`. Never maintain separate score or progress variables.

6. **createTestGame()** — tests use the `createTestGame()` helper from `tests/helpers/testContext.ts`. This guarantees every test gets a fresh, isolated game instance.

## Module Structure

New game modes follow this pattern:

```
src/modes/
  GameMode.ts          ← interface (do not modify)
  ClassicMode.ts       ← reference implementation
  YourNewMode.ts       ← your new mode
```

Then register in `src/app.ts`:

```ts
engine.registerMode(new YourNewMode());
```

## Custom Agents

- `@researcher` — read-only exploration, outputs `research.md`
- `@planner` — reads research, outputs `plan.md`
