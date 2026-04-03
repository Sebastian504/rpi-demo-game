# RPI Tutorial: From Chatting with AI to Building with AI

Welcome! This tutorial will change the way you use AI to build software — even if you've never written code before.

You'll work with a real project (a quiz game called **Quiz Quest**), and you'll see first-hand why *how you talk to AI* matters just as much as *what you ask it to do*.

## Who Is This For?

Anyone curious about AI-assisted coding. You **don't** need to be a programmer. This tutorial is designed for:

- Business professionals exploring AI tools
- Students learning about technology
- Anyone who has used ChatGPT or Copilot and wants to get better results

## What You'll Learn

1. **Vibe prompting** — what most people do (and why it often goes wrong)
2. **Agentic coding** — what's different about modern AI coding tools
3. **The RPI method** — a structured approach that gets reliable results

## What You'll Need

- **Node.js** version 18 or newer ([download here](https://nodejs.org))
- **GitHub Copilot CLI** (or a similar AI coding tool)
- A **terminal** (Terminal on Mac, Command Prompt on Windows)
- About **30 minutes** of free time

---

## Quick Start

Open your terminal, navigate to this project folder, and run:

```bash
npm install      # downloads the tools the project needs
npm test         # runs the automated checks (you should see 12 tests pass)
npm start        # plays the game!
```

When you run `npm start`, you'll see something like:

```
=== QUIZ QUEST ===

Test your knowledge across multiple categories!
Choose a game mode to start.

Available modes:

  1. classic - Answer 10 questions at your own pace. No time pressure!

Select a mode (enter number):
```

Play a round to get a feel for the game. Then come back here for the tutorial.

---

## A Quick Concept: What Are "Conventions"?

Before we start, one important idea. Every project has **conventions** — rules about how things should be done. Think of them like house rules:

- In a restaurant kitchen, every dish follows a recipe. You don't just throw ingredients together.
- In a company, expense reports follow a template. You don't submit them as free-form emails.
- In this quiz game, there are 6 rules about how things work (we'll see them soon).

When AI doesn't know the conventions, it makes things that *look right* but don't *fit in*. Like a contractor who builds a beautiful bathroom — but puts it where the garage should be.

---

## Chapter 1: The "Just Ask" Approach (Vibe Prompting)

### What Is Vibe Prompting?

Vibe prompting is when you give AI a general instruction and hope for the best. Something like:

> "Add a speed round mode to this quiz game"

This is how most people use AI tools today. You describe what you want in plain English, hit enter, and see what happens. Sometimes it works great. Sometimes... it doesn't.

### Try It Yourself

Open your AI coding tool and try this prompt:

> Add a new "Speed Round" game mode. It should have only 5 questions, a 15-second time limit per question, and give bonus points for fast answers. Only include medium and hard difficulty questions.

**Don't give it any other context.** Just that one prompt. Let the AI generate the code.

### Now, Check What It Built

Here are the 6 conventions this project follows. After the AI generates its code, check each one:

| # | Convention | What to Look For | Check |
|---|-----------|-------------------|-------|
| 1 | **QuestionBank** | Did it get questions from the QuestionBank, or did it create its own question list? | |
| 2 | **ScoreKeeper** | Did it use `ScoreKeeper.calculatePoints()` for scoring, or did it make up its own math? | |
| 3 | **Display** | Did it use `Display` methods for all text output, or did it use `console.log()` directly? | |
| 4 | **GameMode interface** | Did it implement the `GameMode` interface, or did it create something custom? | |
| 5 | **GameState** | Did it track state through `GameState`, or did it use its own variables? | |
| 6 | **createTestGame()** | Did it write tests using `createTestGame()`, or did it set up tests differently? | |

### What Probably Went Wrong

Don't worry if the AI missed most of these. That's the point! Common problems include:

**Convention blindness.** The AI doesn't know this project has specific ways of doing things, so it invents its own approach. It's like a new employee who ignores the company handbook and does everything their own way.

**Partial integration.** The AI might create a new file but forget to register it in `app.ts`, so the new mode never actually shows up in the game. Like building a new room but forgetting to connect it to the hallway.

**Test isolation.** The AI might write tests that create components manually instead of using `createTestGame()`, which means the tests could interfere with each other.

**Scoring bypass.** Instead of using `ScoreKeeper`, the AI might calculate points with its own formula — making the scoring inconsistent with the rest of the game.

**Direct output.** Instead of using `Display` to format text, the AI might sprinkle `console.log()` calls throughout the code, breaking the consistent look and feel.

### Why Does This Happen?

The AI is not stupid. It's actually very capable. The problem is **context**: the AI doesn't know what it doesn't know. Without studying the project first, it falls back on generic patterns — the way it thinks *most* projects work.

This is exactly like asking a talented chef to cook in an unfamiliar kitchen. They know how to cook, but they don't know where the tools are, what the house specialties are, or what the kitchen rules are.

---

## Chapter 2: A Better Way (The RPI Method)

### The Everyday Analogy

Imagine you hire a new chef for your restaurant kitchen. Would you rather:

**Option A:** Say "make something nice" and walk away?

**Option B:** Have the chef:
1. Walk through the kitchen, learn where everything is, read the existing menu, check the inventory
2. Write out the recipe, list the ingredients, plan the timing
3. Cook the dish, following the recipe step by step

Obviously Option B. The RPI method is Option B for AI coding.

### What Is RPI?

RPI stands for **Research, Plan, Implement**. It's a three-step approach:

| Step | What Happens | Kitchen Analogy |
|------|--------------|-----------------|
| **Research** | AI studies the project — its files, patterns, and rules | The chef walks through the kitchen, reads the menu, checks the inventory |
| **Plan** | AI creates a step-by-step plan for the feature | The chef writes out the recipe, lists ingredients, plans the timing |
| **Implement** | AI follows the plan to write the code | The chef cooks the dish, following the recipe |

The key insight: **each step is done separately, with a review in between.** You don't just say "go" — you check the research, approve the plan, *then* let the AI build.

### Why Does Separation Matter?

When you do everything in one prompt, the AI has to juggle understanding, planning, and coding all at once. That's where mistakes creep in. By separating the steps:

- **Research** catches blind spots before they become bugs
- **Planning** lets you verify the approach before any code is written
- **Implementation** becomes almost mechanical — just following the plan

### Let's Try It

#### Step 1: Research

This project includes a custom AI agent called `@researcher`. Invoke it:

> @researcher Explore this project and document how it works.

The researcher will study every file and produce a `research.md` document. This document maps out the entire project — its structure, its conventions, its patterns.

**Review the output.** Open `research.md` and read through it. You should see all 6 conventions documented with specific file locations. If anything looks incomplete, run the researcher again.

#### Step 2: Plan

Now invoke the planner:

> @planner Add a "Speed Round" game mode with 5 questions, a 15-second time limit, and bonus points for fast answers. Only medium and hard questions.

The planner reads `research.md` first, then creates a `plan.md` with every step spelled out: which files to create, which files to modify, what each change should look like.

**Review the plan.** Check each task against the conventions:
- Does the plan say to implement `GameMode`? Good.
- Does it use `ScoreKeeper` for points? Good.
- Does it register the mode in `app.ts`? Good.
- Does it add tests using `createTestGame()`? Good.

If something's missing, tell the planner to revise.

#### Step 3: Implement

Now open a **fresh AI session** (this is important — it prevents context from the planning phase from causing confusion) and provide:

1. The `plan.md` file
2. An instruction like: "Implement this plan step by step"

The AI now has a clear, validated roadmap. It doesn't need to guess at conventions — they're all in the plan.

### Compare the Results

After implementing with RPI, run the same checks from Chapter 1:

| # | Convention | Vibe Prompt Result | RPI Result |
|---|-----------|-------------------|------------|
| 1 | QuestionBank | ? | ? |
| 2 | ScoreKeeper | ? | ? |
| 3 | Display | ? | ? |
| 4 | GameMode interface | ? | ? |
| 5 | GameState | ? | ? |
| 6 | createTestGame() | ? | ? |

Then verify everything works:

```bash
npm run build    # should complete with no errors
npm test         # all tests should pass (old and new)
npm start        # the new Speed Round mode should appear as an option
```

You should see a clear difference. The RPI version respects the project's conventions because the AI *studied them first* and *planned around them*.

---

## Chapter 3: What's the Difference Between Chat and Agentic?

You might be wondering: isn't this just chatting with AI but with extra steps? Not quite. There's an important distinction.

### Chat AI (like ChatGPT in a browser)

- You type a message, it types back
- It can only see what you paste into the conversation
- It can't read your project files on its own
- It can't run your code or tests

### Agentic AI (like GitHub Copilot CLI)

- It can **read files** in your project directly
- It can **search** through code to find patterns
- It can **create and edit files** on your computer
- It can **run commands** like `npm test` to verify its work

This is why the RPI method works so much better with agentic tools: the researcher agent can actually *explore your project* rather than relying on you to copy-paste the right files into a chat window.

**Chat AI** is like texting a friend for advice — they can only work with what you tell them.

**Agentic AI** is like having an assistant sitting at your desk — they can look at the screen, open files, and try things out.

---

## Chapter 4: Why This Matters Beyond Code

The RPI method isn't just a coding trick. It's a general principle:

**Structured work beats unstructured work, whether you're doing it or AI is doing it.**

This applies to:
- **Writing a report**: Research the topic, outline the structure, then write
- **Planning an event**: Survey the venue, create a timeline, then execute
- **Solving any complex problem**: Understand the situation, make a plan, then act

When you use AI, you're essentially delegating work. And delegation works best when the delegator (you) provides clear context and structure, and the worker (AI) follows a defined process.

---

## Further Reading

For a deeper dive into why structure matters and how RPI fits into the bigger picture, see the companion article:

- [`from-chatting-to-building.md`](from-chatting-to-building.md) — a more detailed exploration of vibe prompting vs. structured AI workflows

---

## Project Reference

### File Structure

```
src/
  app.ts                    ← wires everything together
  main.ts                   ← entry point (runs the game)
  engine/
    GameEngine.ts           ← central coordinator
    GameState.ts            ← tracks game progress and score
    ScoreKeeper.ts          ← handles all point calculations
  display/
    Display.ts              ← formats all user-facing text
  modes/
    GameMode.ts             ← interface all modes must implement
    ClassicMode.ts          ← the standard quiz mode
  questions/
    types.ts                ← data types (Question, PlayerAnswer, etc.)
    QuestionBank.ts         ← stores and retrieves questions
    data/
      science.ts            ← science trivia questions
      history.ts            ← history trivia questions
      popculture.ts         ← pop culture trivia questions
tests/
  helpers/
    testContext.ts          ← createTestGame() helper
  game/
    quiz.test.ts            ← game tests (12 tests)
```

### Commands

| Command | What It Does |
|---------|--------------|
| `npm install` | Downloads the project's dependencies |
| `npm run build` | Compiles the TypeScript code |
| `npm test` | Runs all 12 automated tests |
| `npm start` | Starts the quiz game |
