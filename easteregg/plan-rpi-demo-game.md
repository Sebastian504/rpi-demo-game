# Plan: Quiz Quest — RPI Demo Game

This is the original implementation plan used to build this project.
If you're reading this, congratulations — you found the easter egg!

This project was itself built using the RPI method. The plan below
was created before any code was written, then followed step by step.

---

## Overview

Build a terminal-based quiz game (Quiz Quest) as a teaching tool for the
RPI tutorial. The game must have clear, discoverable conventions that an
AI can either follow (with RPI) or miss (with vibe prompting). Target
audience: non-technical users (business professionals, students).

## Phase 1: Core Types & Data

### Task 1.1: Define core types
- File: `src/questions/types.ts` (create)
- Define: `Question`, `PlayerAnswer`, `GameConfig`, `RoundResult`
- Question must have: id, text, options (4), correctIndex, category, difficulty

### Task 1.2: Create question data files
- Files: `src/questions/data/{science,history,popculture}.ts` (create)
- 5 questions per category, varying difficulty (easy/medium/hard)
- All questions conform to `Question` type

## Phase 2: Core Engine

### Task 2.1: QuestionBank
- File: `src/questions/QuestionBank.ts` (create)
- Methods: addCategory(), getCategories(), getQuestions(config), getTotalCount()
- getQuestions filters by category/difficulty, shuffles, limits to questionCount

### Task 2.2: ScoreKeeper
- File: `src/engine/ScoreKeeper.ts` (create)
- Static methods: basePoints(difficulty), calculatePoints(question, isCorrect)
- Base points: easy=100, medium=200, hard=300

### Task 2.3: GameState
- File: `src/engine/GameState.ts` (create)
- Tracks: questions, answers, currentIndex, totalScore
- Methods: getCurrentQuestion(), recordAnswer(), isComplete(), getScore(), getProgress()

### Task 2.4: Display
- File: `src/display/Display.ts` (create)
- Methods: formatWelcome(), formatModeList(), formatQuestion(), formatAnswerResult(), formatGameOver(), formatCategoryList()
- Returns strings (never calls console.log directly)

## Phase 3: Game Modes & Engine

### Task 3.1: GameMode interface
- File: `src/modes/GameMode.ts` (create)
- Properties: name, description
- Methods: getConfig(), calculatePoints(question, isCorrect, timeMs?)

### Task 3.2: ClassicMode
- File: `src/modes/ClassicMode.ts` (create)
- Implements GameMode: 10 questions, no time limit, delegates to ScoreKeeper

### Task 3.3: GameEngine
- File: `src/engine/GameEngine.ts` (create)
- Methods: registerMode(), getModes(), getMode(), startGame()
- startGame creates GameState from mode config + question bank

## Phase 4: Assembly & Entry Point

### Task 4.1: App assembly
- File: `src/app.ts` (create)
- createGame() function: wires QuestionBank, Display, GameEngine, ClassicMode
- Registers all categories and modes

### Task 4.2: Main entry point
- File: `src/main.ts` (create)
- Uses readline for interactive input
- Game loop: select mode -> answer questions -> show results

## Phase 5: Tests

### Task 5.1: Test helper
- File: `tests/helpers/testContext.ts` (create)
- createTestGame() calls createGame() for isolated instances

### Task 5.2: Game tests
- File: `tests/game/quiz.test.ts` (create)
- Test groups: QuestionBank (3), ScoreKeeper (3), GameEngine (3), GameState (1), Display (2)
- All use createTestGame() for isolation

## Phase 6: Documentation & Agents

### Task 6.1: AGENTS.md
- Project conventions document (6 conventions)
- Build/test commands

### Task 6.2: Custom agents
- `.github/agents/researcher.agent.md` — read-only codebase explorer
- `.github/agents/planner.agent.md` — plan creator with FACTS validation

### Task 6.3: README
- Beginner-friendly tutorial with 4 chapters
- Analogies for non-technical audience
- Hands-on exercises

### Task 6.4: Companion article
- `from-chatting-to-building.md`
- Deeper exploration of vibe prompting vs RPI

## Verification

- [x] `npm run build` passes
- [x] `npm test` passes (12 tests)
- [x] `npm start` launches playable game
- [x] 6 clear conventions for researcher to discover
- [x] Vibe prompt exercise has predictable failure modes
- [x] RPI exercise produces better results
