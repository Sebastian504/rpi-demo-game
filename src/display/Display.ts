import { Question, PlayerAnswer, RoundResult } from '../questions/types.js';

/**
 * Display handles ALL user-facing text formatting.
 *
 * Convention: NEVER use console.log() directly for game output.
 * Always call a Display method to format the text, then print
 * the returned string. This keeps the look-and-feel consistent
 * and makes output easy to test without mocking console.
 */
export class Display {
  formatWelcome(): string {
    const lines = [
      '',
      '=== QUIZ QUEST ===',
      '',
      'Test your knowledge across multiple categories!',
      'Choose a game mode and see how high you can score.',
      '',
    ];
    return lines.join('\n');
  }

  formatModeList(modes: { name: string; description: string }[]): string {
    const lines = ['Available modes:', ''];
    modes.forEach((mode, i) => {
      lines.push(`  ${i + 1}. ${mode.name} - ${mode.description}`);
    });
    lines.push('');
    return lines.join('\n');
  }

  formatCategoryList(categories: string[]): string {
    const lines = ['Categories:', ''];
    categories.forEach((cat, i) => {
      lines.push(`  ${i + 1}. ${cat}`);
    });
    lines.push('');
    return lines.join('\n');
  }

  formatQuestion(question: Question, current: number, total: number): string {
    const lines = [
      '',
      `--- Question ${current} of ${total} ---`,
      `[${question.category}] [${question.difficulty}]`,
      '',
      question.text,
      '',
    ];
    question.options.forEach((opt, i) => {
      lines.push(`  ${i + 1}. ${opt}`);
    });
    lines.push('');
    return lines.join('\n');
  }

  formatAnswerResult(result: RoundResult): string {
    const { question, answer } = result;
    const correctOption = question.options[question.correctIndex];

    if (answer.correct) {
      return `Correct! +${answer.pointsEarned} points\n`;
    }
    return `Wrong! The answer was: ${correctOption}\n`;
  }

  formatGameOver(answers: PlayerAnswer[], questions: Question[], totalScore: number): string {
    const correctCount = answers.filter((a) => a.correct).length;
    const totalCount = answers.length;
    const percentage = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;

    const lines = [
      '',
      '=== GAME OVER ===',
      '',
      `Score: ${totalScore} points`,
      `Correct: ${correctCount} / ${totalCount} (${percentage}%)`,
      '',
    ];

    // Performance message
    if (percentage === 100) {
      lines.push('Perfect score! You are a quiz master!');
    } else if (percentage >= 70) {
      lines.push('Great job! You really know your stuff!');
    } else if (percentage >= 40) {
      lines.push('Not bad! Keep learning and try again!');
    } else {
      lines.push('Better luck next time! Practice makes perfect!');
    }

    lines.push('');
    return lines.join('\n');
  }
}
