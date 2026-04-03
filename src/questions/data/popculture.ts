import { Question } from '../types.js';

export const popcultureQuestions: Question[] = [
  {
    id: 'pop-1',
    text: 'Which movie features the quote "May the Force be with you"?',
    options: ['Star Trek', 'Star Wars', 'Guardians of the Galaxy', 'The Matrix'],
    correctIndex: 1,
    category: 'popculture',
    difficulty: 'easy',
  },
  {
    id: 'pop-2',
    text: 'What band released the album "Abbey Road"?',
    options: ['The Rolling Stones', 'Led Zeppelin', 'The Beatles', 'Pink Floyd'],
    correctIndex: 2,
    category: 'popculture',
    difficulty: 'easy',
  },
  {
    id: 'pop-3',
    text: 'In the Harry Potter series, what position does Harry play in Quidditch?',
    options: ['Chaser', 'Beater', 'Keeper', 'Seeker'],
    correctIndex: 3,
    category: 'popculture',
    difficulty: 'medium',
  },
  {
    id: 'pop-4',
    text: 'Which video game franchise features a character named Link?',
    options: ['Final Fantasy', 'The Legend of Zelda', 'Super Mario', 'Metroid'],
    correctIndex: 1,
    category: 'popculture',
    difficulty: 'medium',
  },
  {
    id: 'pop-5',
    text: 'What year was the first iPhone released?',
    options: ['2005', '2006', '2007', '2008'],
    correctIndex: 2,
    category: 'popculture',
    difficulty: 'hard',
  },
];
