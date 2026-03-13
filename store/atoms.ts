import { atom } from 'jotai';
import { UserProgress } from '@/lib/types';

// Initialize user progress
const defaultProgress: UserProgress = {
  completedLessons: [],
  learningStreak: 0,
  totalLessonsCompleted: 0,
};

// User progress atom
export const userProgressAtom = atom<UserProgress>(defaultProgress);

// Completed lessons atom
export const completedLessonsAtom = atom<string[]>([]);

// Learning streak atom
export const learningStreakAtom = atom<number>(0);

// Dark mode atom
export const darkModeAtom = atom<boolean>(false);

// Sidebar open atom
export const sidebarOpenAtom = atom<boolean>(true);
