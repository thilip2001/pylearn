// Lesson types
export interface Lesson {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: LessonCategory;
  order: number;
  content: string;
  codeExamples?: CodeExample[];
  exercises?: Exercise[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  estimatedTime: number; // minutes
  prerequisites?: string[];
  nextLessonSlug?: string;
  previousLessonSlug?: string;
}

export interface CodeExample {
  title: string;
  code: string;
  language: 'python';
  output?: string;
  explanation?: string;
}

export interface Exercise {
  title: string;
  description: string;
  difficulty: 'basic' | 'challenge';
  solution?: string;
}

export type LessonCategory = 
  | 'foundations'
  | 'setup'
  | 'basics'
  | 'control-flow'
  | 'functions'
  | 'data-structures'
  | 'projects';

// Progress types
export interface UserProgress {
  completedLessons: string[];
  learningStreak: number;
  totalLessonsCompleted: number;
  lastActivityDate?: Date;
}

// Roadmap types
export interface RoadmapWeek {
  week: number;
  title: string;
  days: RoadmapDay[];
}

export interface RoadmapDay {
  day: number;
  title: string;
  topics: string[];
  lessonSlugs: string[];
}

// Project types
export interface Project {
  id: string;
  title: string;
  description: string;
  difficulty: 'beginner' | 'intermediate';
  estimatedTime: number;
  learningObjectives: string[];
  steps: ProjectStep[];
  starterCode?: string;
  solution?: string;
}

export interface ProjectStep {
  step: number;
  title: string;
  description: string;
  code?: string;
  explanation?: string;
}
