import { Question } from '../types.js';

export const historyQuestions: Question[] = [
  {
    id: 'hist-1',
    text: 'In which year did World War II end?',
    options: ['1943', '1944', '1945', '1946'],
    correctIndex: 2,
    category: 'history',
    difficulty: 'easy',
  },
  {
    id: 'hist-2',
    text: 'Who was the first person to walk on the Moon?',
    options: ['Buzz Aldrin', 'Yuri Gagarin', 'John Glenn', 'Neil Armstrong'],
    correctIndex: 3,
    category: 'history',
    difficulty: 'easy',
  },
  {
    id: 'hist-3',
    text: 'Which ancient civilization built the Machu Picchu complex?',
    options: ['Aztec', 'Maya', 'Inca', 'Olmec'],
    correctIndex: 2,
    category: 'history',
    difficulty: 'medium',
  },
  {
    id: 'hist-4',
    text: 'What year was the Berlin Wall torn down?',
    options: ['1987', '1989', '1991', '1993'],
    correctIndex: 1,
    category: 'history',
    difficulty: 'medium',
  },
  {
    id: 'hist-5',
    text: 'Which treaty ended World War I?',
    options: ['Treaty of Paris', 'Treaty of Versailles', 'Treaty of Vienna', 'Treaty of Ghent'],
    correctIndex: 1,
    category: 'history',
    difficulty: 'hard',
  },
];
