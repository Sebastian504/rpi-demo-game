import * as readline from 'readline';
import { createGame } from './app.js';

const { engine, display } = createGame();

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function ask(prompt: string): Promise<string> {
  return new Promise((resolve) => {
    rl.question(prompt, resolve);
  });
}

async function main() {
  console.log(display.formatWelcome());

  // Show available modes
  const modes = engine.getModes();
  console.log(display.formatModeList(modes));

  const modeChoice = await ask('Select a mode (enter number): ');
  const modeIndex = parseInt(modeChoice, 10) - 1;

  if (isNaN(modeIndex) || modeIndex < 0 || modeIndex >= modes.length) {
    console.log('Invalid selection. Goodbye!');
    rl.close();
    return;
  }

  const selectedMode = modes[modeIndex];
  console.log(`\nStarting ${selectedMode.name} mode...\n`);

  const state = engine.startGame(selectedMode.name);

  while (!state.isComplete()) {
    const question = state.getCurrentQuestion()!;
    const progress = state.getProgress();

    console.log(display.formatQuestion(question, progress.current, progress.total));

    const input = await ask('Your answer (1-4): ');
    const selectedIndex = parseInt(input, 10) - 1;

    if (isNaN(selectedIndex) || selectedIndex < 0 || selectedIndex >= 4) {
      console.log('Invalid choice, counting as wrong.\n');
      state.recordAnswer({
        questionId: question.id,
        selectedIndex: -1,
        correct: false,
        pointsEarned: 0,
      });
      continue;
    }

    const isCorrect = selectedIndex === question.correctIndex;
    const points = selectedMode.calculatePoints(question, isCorrect);

    state.recordAnswer({
      questionId: question.id,
      selectedIndex,
      correct: isCorrect,
      pointsEarned: points,
    });

    const answer = state.getAnswers()[state.getAnswers().length - 1];
    console.log(
      display.formatAnswerResult({
        question,
        answer,
        questionNumber: progress.current,
        totalQuestions: progress.total,
      }),
    );
  }

  console.log(display.formatGameOver(state.getAnswers(), state.getQuestions(), state.getScore()));

  rl.close();
}

main().catch(console.error);
