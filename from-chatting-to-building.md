# From Chatting to Building: Why Structure Beats Vibes When Working with AI

## The Problem Everyone Has

You've probably used ChatGPT, Copilot, or some other AI tool. You typed something like "write me a function that does X" and got back some code. Sometimes it was perfect. Sometimes it was a mess. And you probably couldn't predict which one you'd get.

This unpredictability isn't random. It has a pattern, and once you see it, you can avoid it.

## What Is "Vibe Prompting"?

Vibe prompting is the most common way people use AI today. You describe what you want in natural language and let the AI figure out the rest.

> "Build me a website for my bakery"

> "Add a login page to my app"

> "Create a speed round mode for this game"

It works when the task is simple or standalone — like asking for a recipe, writing an email, or generating a small script. But it breaks down when:

1. **The project has existing rules.** Every real project has conventions — specific ways things are organized, named, and connected. The AI doesn't know these unless you tell it.

2. **The task touches multiple parts.** Adding a feature usually means changing several files in coordinated ways. Vibe prompting gives the AI no map of the territory.

3. **Quality matters.** If you need code that works *with* everything else (not just in isolation), guessing isn't good enough.

### An Everyday Analogy

Imagine you hire a painter for your office. Vibe prompting is like saying "make it look professional." The painter might choose the right colors — or they might paint everything neon green because that's what "professional" means to them.

A better approach: show them the existing color scheme, tell them which walls to paint, specify the finish (matte, not glossy), and give them a plan.

That's the difference between vibe prompting and structured prompting.

## Chat AI vs. Agentic AI

Before we go further, an important distinction.

**Chat AI** (using ChatGPT in a browser, for example) is a conversation. You type, it responds. It can only see what you paste into the chat. It can't open your files, run your code, or check if its output actually works.

**Agentic AI** (like GitHub Copilot in your code editor or terminal) is more like a co-worker. It can:
- Browse your project files
- Search through code
- Create and edit files
- Run commands to test its work

This matters because the structured approach we'll discuss works *much* better when the AI can actually explore the project itself, rather than relying on you to copy-paste the right context.

| | Chat AI | Agentic AI |
|---|---------|------------|
| **Sees your files** | Only what you paste | Can read any file |
| **Makes changes** | Shows you code to copy | Edits files directly |
| **Tests its work** | Can't run anything | Can run build + tests |
| **Finds patterns** | You have to explain them | Can search and discover |
| **Risk** | Low (you manually apply) | Higher (it makes changes) |
| **Speed** | Slow (copy-paste cycle) | Fast (direct action) |

The shift from chat to agentic AI is like the shift from emailing instructions to having someone work alongside you. More powerful, but also more important to guide well.

## Why "Just Prompting" Fails

When you give AI a big task with no structure, five things tend to go wrong:

### 1. Context Overflow

AI has a limited "window" of attention. When you dump a huge task on it, it can't hold everything in mind at once. Details from early in the conversation get fuzzy. It's like trying to remember a 20-step recipe while cooking — by step 15, you've forgotten step 3.

### 2. Hallucination

When the AI doesn't know something, it doesn't say "I don't know." It guesses — confidently. It might invent a function name that doesn't exist, reference a file that was never created, or describe a feature that the project doesn't have. This is called hallucination.

### 3. Wrong Problem

Without proper research, the AI might solve a different problem than the one you intended. You asked for a "speed round" and it built a "timed test" — similar, but not the same. This happens because natural language is ambiguous and the AI fills in the gaps with assumptions.

### 4. Scope Creep

The AI sometimes gets creative and adds things you didn't ask for. You wanted a simple timer and it also rebuilt the scoring system, added a leaderboard, and reorganized three files. More isn't always better.

### 5. Compounding Errors

One small mistake early on (like using the wrong pattern) cascades through everything that follows. If the AI skips a convention in step 1, every subsequent step builds on that mistake. By the end, the code might "work" in isolation but be completely incompatible with the rest of the project.

## The RPI Method

RPI stands for **Research, Plan, Implement**. It's a way to break AI work into three separate phases, with a human review between each one.

### Step 1: Research

**Goal:** Build a factual map of the project.

Before doing anything, the AI explores the codebase and documents what it finds:
- What files and folders exist
- What patterns and conventions the project uses
- How existing features are structured
- What the rules are for adding new things

**Analogy:** A doctor examines the patient before prescribing treatment. A lawyer reads the case files before arguing in court. Research comes first.

**What you check:** Is the research accurate? Does it capture all the important conventions? Is anything missing?

### Step 2: Plan

**Goal:** Create a detailed, step-by-step blueprint.

Using the research as a foundation, the AI creates a plan that spells out:
- Exactly which files to create or modify
- Exactly what each change should look like
- How to verify each step worked

The plan is validated against **FACTS**:

| | Meaning | Question to Ask |
|---|---------|-----------------|
| **F** | Feasible | Can this actually be done with what exists? |
| **A** | Atomic | Is this one clear action, not a bundle? |
| **C** | Clear | Would someone know exactly what to do? |
| **T** | Testable | Can we verify it worked? |
| **S** | Scoped | Does it stay within the project's rules? |

**Analogy:** An architect draws blueprints before construction begins. The blueprints get reviewed and approved. Then — and only then — does building start.

**What you check:** Does the plan follow the project's conventions? Does every step make sense? Is anything missing?

### Step 3: Implement

**Goal:** Execute the plan mechanically.

The AI follows the plan step by step. Because the research and planning are already done, implementation becomes straightforward — almost boring. And boring is good. Boring means predictable. Predictable means reliable.

**Key practice:** Start implementation in a **fresh AI session**. This prevents leftover context from the research and planning phases from causing confusion.

**What you check:** Does the code compile? Do tests pass? Does the feature work as expected?

## A Concrete Example

Let's say you want to add a "Speed Round" mode to a quiz game.

### Without RPI (Vibe Prompting)

> "Add a speed round mode with 5 questions, a timer, and bonus points"

The AI generates code that:
- Creates its own scoring formula (ignoring the project's ScoreKeeper)
- Prints output directly (ignoring the project's Display system)
- Doesn't implement the GameMode interface
- Doesn't register the mode properly
- Doesn't add tests

It compiles. It even sort of works. But it doesn't fit into the project. It's a foreign object.

### With RPI

**Research:** AI discovers 6 conventions — QuestionBank, ScoreKeeper, Display, GameMode interface, GameState, and createTestGame(). All documented with file paths.

**Plan:** Step-by-step blueprint:
1. Create `SpeedRoundMode.ts` implementing `GameMode`
2. Use `ScoreKeeper.basePoints()` plus a time-based bonus
3. Add Display methods for the timer
4. Register mode in `app.ts`
5. Add tests using `createTestGame()`

**Implement:** AI follows the plan. Every convention is respected. Tests pass. The mode shows up in the game.

Same feature. Dramatically different quality.

## When to Use What

Not every task needs the full RPI treatment. Here's a simple guide:

| Task Type | Approach | Example |
|-----------|----------|---------|
| Quick one-off | Vibe prompt is fine | "Write a function to capitalize a string" |
| Small change, familiar project | Vibe prompt with context | "Add a tooltip to this button" |
| New feature in existing project | RPI | "Add a speed round mode to the quiz game" |
| Complex, multi-file change | RPI (mandatory) | "Add multiplayer support" |

The rule of thumb: **if the task touches more than one file, or if the project has conventions the AI needs to follow, use RPI.**

## The Bottom Line

AI is a powerful tool, but it's only as good as the process you wrap around it. Vibe prompting works for simple, isolated tasks. For anything that needs to fit into an existing system, structure wins.

**Research** before you plan. **Plan** before you build. **Review** at every step.

It's not complicated. It's just disciplined. And discipline is what separates results that *look right* from results that *are right*.
