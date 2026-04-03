import { describe, it, expect, beforeEach } from 'vitest';
import { createTestGame } from '../helpers/testContext.js';
import { GameEngine } from '../../src/engine/GameEngine.js';
import { ScoreKeeper } from '../../src/engine/ScoreKeeper.js';
import { Display } from '../../src/display/Display.js';
import { Question } from '../../src/questions/types.js';

describe('Quiz Quest', () => {
  let engine: GameEngine;
  let display: Display;

  beforeEach(() => {
    const ctx = createTestGame();
    engine = ctx.engine;
    display = ctx.display;
  });

  describe('QuestionBank', () => {
    it('should have three categories registered', () => {
      const bank = engine.getQuestionBank();
      const categories = bank.getCategories();

      expect(categories).toContain('science');
      expect(categories).toContain('history');
      expect(categories).toContain('popculture');
      expect(categories.length).toBe(3);
    });

    it('should return filtered questions by category', () => {
      const bank = engine.getQuestionBank();
      const questions = bank.getQuestions({ questionCount: 100, categories: ['science'] });

      expect(questions.length).toBeGreaterThan(0);
      expect(questions.every((q) => q.category === 'science')).toBe(true);
    });

    it('should respect the questionCount limit', () => {
      const bank = engine.getQuestionBank();
      const questions = bank.getQuestions({ questionCount: 3 });

      expect(questions.length).toBe(3);
    });
  });

  describe('ScoreKeeper', () => {
    const easyQuestion: Question = {
      id: 'test-1',
      text: 'Test?',
      options: ['A', 'B', 'C', 'D'],
      correctIndex: 0,
      category: 'test',
      difficulty: 'easy',
    };

    it('should award 100 points for easy correct answers', () => {
      expect(ScoreKeeper.calculatePoints(easyQuestion, true)).toBe(100);
    });

    it('should award 0 points for wrong answers', () => {
      expect(ScoreKeeper.calculatePoints(easyQuestion, false)).toBe(0);
    });

    it('should return correct base points per difficulty', () => {
      expect(ScoreKeeper.basePoints('easy')).toBe(100);
      expect(ScoreKeeper.basePoints('medium')).toBe(200);
      expect(ScoreKeeper.basePoints('hard')).toBe(300);
    });
  });

  describe('GameEngine', () => {
    it('should list registered modes', () => {
      const modes = engine.getModes();

      expect(modes.length).toBe(1);
      expect(modes[0].name).toBe('classic');
    });

    it('should start a game with a valid mode', () => {
      const state = engine.startGame('classic');

      expect(state).toBeDefined();
      expect(state.isComplete()).toBe(false);
      expect(state.getScore()).toBe(0);
    });

    it('should throw for an unknown mode', () => {
      expect(() => engine.startGame('nonexistent')).toThrow("Unknown game mode: 'nonexistent'");
    });
  });

  describe('GameState', () => {
    it('should track progress through questions', () => {
      const state = engine.startGame('classic');
      const question = state.getCurrentQuestion()!;
      const progress = state.getProgress();

      expect(progress.current).toBe(1);
      expect(question).toBeDefined();

      state.recordAnswer({
        questionId: question.id,
        selectedIndex: question.correctIndex,
        correct: true,
        pointsEarned: 100,
      });

      expect(state.getScore()).toBe(100);
      expect(state.getAnswers().length).toBe(1);
      expect(state.getProgress().current).toBe(2);
    });
  });

  describe('Display', () => {
    it('should format welcome text', () => {
      const text = display.formatWelcome();

      expect(text).toContain('QUIZ QUEST');
    });

    it('should format questions with progress', () => {
      const question: Question = {
        id: 'test-1',
        text: 'What is 2+2?',
        options: ['3', '4', '5', '6'],
        correctIndex: 1,
        category: 'math',
        difficulty: 'easy',
      };
      const text = display.formatQuestion(question, 3, 10);

      expect(text).toContain('Question 3 of 10');
      expect(text).toContain('What is 2+2?');
      expect(text).toContain('1. 3');
      expect(text).toContain('2. 4');
    });
  });
});
