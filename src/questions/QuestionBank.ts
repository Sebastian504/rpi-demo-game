import { Question, GameConfig } from './types.js';

/**
 * QuestionBank stores and retrieves questions.
 *
 * Convention: ALL questions must be registered here via addCategory().
 * Never hard-code question arrays elsewhere in the codebase.
 * Use getQuestions() to retrieve a filtered, shuffled set for a game session.
 */
export class QuestionBank {
  private questions: Question[] = [];
  private categoryNames: string[] = [];

  addCategory(name: string, questions: Question[]): void {
    this.categoryNames.push(name);
    this.questions.push(...questions);
  }

  getCategories(): string[] {
    return [...this.categoryNames];
  }

  getQuestions(config: GameConfig): Question[] {
    let pool = [...this.questions];

    // Filter by category if specified
    if (config.categories && config.categories.length > 0) {
      pool = pool.filter((q) => config.categories!.includes(q.category));
    }

    // Filter by difficulty if specified
    if (config.difficulty) {
      pool = pool.filter((q) => q.difficulty === config.difficulty);
    }

    // Shuffle using Fisher-Yates
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }

    // Take requested number of questions
    return pool.slice(0, config.questionCount);
  }

  getTotalCount(): number {
    return this.questions.length;
  }
}
