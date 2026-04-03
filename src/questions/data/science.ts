import { Question } from '../types.js';

export const scienceQuestions: Question[] = [
  {
    id: 'sci-1',
    text: 'What planet is known as the Red Planet?',
    options: ['Venus', 'Mars', 'Jupiter', 'Saturn'],
    correctIndex: 1,
    category: 'science',
    difficulty: 'easy',
  },
  {
    id: 'sci-2',
    text: 'What gas do plants absorb from the atmosphere?',
    options: ['Oxygen', 'Nitrogen', 'Carbon dioxide', 'Hydrogen'],
    correctIndex: 2,
    category: 'science',
    difficulty: 'easy',
  },
  {
    id: 'sci-3',
    text: 'What is the chemical symbol for gold?',
    options: ['Go', 'Gd', 'Au', 'Ag'],
    correctIndex: 2,
    category: 'science',
    difficulty: 'medium',
  },
  {
    id: 'sci-4',
    text: 'How many bones are in the adult human body?',
    options: ['186', '206', '226', '256'],
    correctIndex: 1,
    category: 'science',
    difficulty: 'medium',
  },
  {
    id: 'sci-5',
    text: 'What is the speed of light in a vacuum (km/s)?',
    options: ['150,000', '200,000', '300,000', '400,000'],
    correctIndex: 2,
    category: 'science',
    difficulty: 'hard',
  },
];
