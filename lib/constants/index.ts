// Lesson categories with routing information
export const LESSON_CATEGORIES = {
  foundations: { label: 'Foundations', slug: 'foundations', icon: '🎓' },
  setup: { label: 'Setup', slug: 'setup', icon: '⚙️' },
  basics: { label: 'Basics', slug: 'basics', icon: '📝' },
  'control-flow': { label: 'Control Flow', slug: 'control-flow', icon: '🔀' },
  functions: { label: 'Functions', slug: 'functions', icon: '⚡' },
  'data-structures': { label: 'Data Structures', slug: 'data-structures', icon: '📦' },
  projects: { label: 'Projects', slug: 'projects', icon: '🚀' },
} as const;

// Complete learning path
export const LEARNING_PATH = [
  // Foundations
  {
    category: 'foundations',
    lessons: [
      { slug: 'what-is-computer-science', title: 'What is Computer Science?' },
      { slug: 'what-is-programming', title: 'What is Programming?' },
      { slug: 'what-is-a-programming-language', title: 'What is a Programming Language?' },
      { slug: 'what-is-python', title: 'What is Python?' },
      { slug: 'why-python', title: 'Why Python?' },
    ],
  },
  // Setup
  {
    category: 'setup',
    lessons: [
      { slug: 'install-python', title: 'Install Python' },
      { slug: 'install-vscode', title: 'Install VS Code' },
      { slug: 'first-python-program', title: 'Your First Python Program' },
    ],
  },
  // Basics
  {
    category: 'basics',
    lessons: [
      { slug: 'variables', title: 'Variables' },
      { slug: 'data-types', title: 'Data Types' },
      { slug: 'strings', title: 'Strings' },
      { slug: 'numbers', title: 'Numbers' },
      { slug: 'lists', title: 'Lists' },
      { slug: 'dictionaries', title: 'Dictionaries' },
      { slug: 'user-input', title: 'User Input' },
    ],
  },
  // Control Flow
  {
    category: 'control-flow',
    lessons: [
      { slug: 'if-else', title: 'If-Else Statements' },
      { slug: 'comparison-operators', title: 'Comparison Operators' },
      { slug: 'logical-operators', title: 'Logical Operators' },
      { slug: 'loops-for', title: 'For Loops' },
      { slug: 'loops-while', title: 'While Loops' },
      { slug: 'break-continue', title: 'Break and Continue' },
    ],
  },
  // Functions
  {
    category: 'functions',
    lessons: [
      { slug: 'introduction', title: 'Introduction to Functions' },
      { slug: 'parameters', title: 'Parameters and Arguments' },
      { slug: 'return-values', title: 'Return Values' },
      { slug: 'scope', title: 'Variable Scope' },
    ],
  },
  // Projects
  {
    category: 'projects',
    lessons: [
      { slug: 'calculator', title: 'Build a Calculator' },
      { slug: 'number-guessing-game', title: 'Number Guessing Game' },
      { slug: 'password-generator', title: 'Password Generator' },
      { slug: 'todo-cli', title: 'TODO CLI App' },
    ],
  },
] as const;

// 30-day roadmap
export const ROADMAP_30_DAYS = [
  {
    week: 1,
    title: 'Setup & Foundations',
    days: [
      {
        day: 1,
        title: 'Welcome!',
        topics: ['What is Computer Science?', 'What is Programming?'],
        lessonSlugs: ['what-is-computer-science', 'what-is-programming'],
      },
      {
        day: 2,
        title: 'Understanding Languages',
        topics: ['What is a Programming Language?', 'What is Python?'],
        lessonSlugs: ['what-is-a-programming-language', 'what-is-python'],
      },
      {
        day: 3,
        title: 'Why Python?',
        topics: ['Why Python? (Industries & Use Cases)'],
        lessonSlugs: ['why-python'],
      },
      {
        day: 4,
        title: 'Install Python',
        topics: ['Install Python on Your Computer'],
        lessonSlugs: ['install-python'],
      },
      {
        day: 5,
        title: 'Code Editor Setup',
        topics: ['Install VS Code', 'Configure Python in VS Code'],
        lessonSlugs: ['install-vscode'],
      },
      {
        day: 6,
        title: 'First Program',
        topics: ['Write Your First Python Program (Hello World!)'],
        lessonSlugs: ['first-python-program'],
      },
      {
        day: 7,
        title: 'Review & Practice',
        topics: ['Week 1 Review', 'Practice Concepts'],
        lessonSlugs: [],
      },
    ],
  },
  {
    week: 2,
    title: 'Python Basics',
    days: [
      {
        day: 8,
        title: 'Variables',
        topics: ['What are Variables?', 'Creating Variables'],
        lessonSlugs: ['variables'],
      },
      {
        day: 9,
        title: 'Data Types',
        topics: ['Introduction to Data Types'],
        lessonSlugs: ['data-types'],
      },
      {
        day: 10,
        title: 'Numbers',
        topics: ['Integers and Floats', 'Math Operations'],
        lessonSlugs: ['numbers'],
      },
      {
        day: 11,
        title: 'Strings',
        topics: ['Working with Strings', 'String Operations'],
        lessonSlugs: ['strings'],
      },
      {
        day: 12,
        title: 'User Input',
        topics: ['Getting Input from Users'],
        lessonSlugs: ['user-input'],
      },
      {
        day: 13,
        title: 'Lists',
        topics: ['Creating and Using Lists'],
        lessonSlugs: ['lists'],
      },
      {
        day: 14,
        title: 'Week 2 Review',
        topics: ['Week 2 Review & Mini-Project'],
        lessonSlugs: [],
      },
    ],
  },
  {
    week: 3,
    title: 'Control Flow & Logic',
    days: [
      {
        day: 15,
        title: 'Comparison Operators',
        topics: ['Comparing Values', 'Boolean Logic'],
        lessonSlugs: ['comparison-operators'],
      },
      {
        day: 16,
        title: 'If-Else Statements',
        topics: ['Making Decisions with If-Else'],
        lessonSlugs: ['if-else'],
      },
      {
        day: 17,
        title: 'Logical Operators',
        topics: ['AND, OR, NOT Operators'],
        lessonSlugs: ['logical-operators'],
      },
      {
        day: 18,
        title: 'For Loops',
        topics: ['Repeating Code with For Loops'],
        lessonSlugs: ['loops-for'],
      },
      {
        day: 19,
        title: 'While Loops',
        topics: ['While Loops Explained'],
        lessonSlugs: ['loops-while'],
      },
      {
        day: 20,
        title: 'Break & Continue',
        topics: ['Controlling Loop Behavior'],
        lessonSlugs: ['break-continue'],
      },
      {
        day: 21,
        title: 'Week 3 Review',
        topics: ['Week 3 Review', 'Control Flow Practice'],
        lessonSlugs: [],
      },
    ],
  },
  {
    week: 4,
    title: 'Functions & Projects',
    days: [
      {
        day: 22,
        title: 'Functions Intro',
        topics: ['What are Functions?', 'Creating Functions'],
        lessonSlugs: ['introduction'],
      },
      {
        day: 23,
        title: 'Parameters',
        topics: ['Function Parameters and Arguments'],
        lessonSlugs: ['parameters'],
      },
      {
        day: 24,
        title: 'Return Values',
        topics: ['Getting Results from Functions'],
        lessonSlugs: ['return-values'],
      },
      {
        day: 25,
        title: 'Project 1: Calculator',
        topics: ['Build a Simple Calculator'],
        lessonSlugs: ['calculator'],
      },
      {
        day: 26,
        title: 'Project 2: Number Guessing Game',
        topics: ['Build a Number Guessing Game'],
        lessonSlugs: ['number-guessing-game'],
      },
      {
        day: 27,
        title: 'Project 3: Password Generator',
        topics: ['Build a Password Generator'],
        lessonSlugs: ['password-generator'],
      },
      {
        day: 28,
        title: 'Project 4: TODO App',
        topics: ['Build a Simple TODO CLI App'],
        lessonSlugs: ['todo-cli'],
      },
      {
        day: 29,
        title: 'Review All Projects',
        topics: ['Review & Improve Your Projects'],
        lessonSlugs: [],
      },
      {
        day: 30,
        title: 'Congratulations! 🎉',
        topics: ['Next Steps in Your Programming Journey'],
        lessonSlugs: [],
      },
    ],
  },
];

// Resources
export const RESOURCES = {
  youtubeChannels: {
    tamil: [
      { name: 'Code With Durai', url: 'https://www.youtube.com/c/CodeWithDurai' },
      { name: 'Tamil Programming', url: 'https://www.youtube.com/c/TamilProgramming' },
      { name: 'Learn With Karthik', url: 'https://www.youtube.com/c/LearnWithKarthik' },
    ],
    english: [
      { name: 'Programming with Mosh', url: 'https://www.youtube.com/c/programmingwithmosh' },
      { name: 'freeCodeCamp', url: 'https://www.youtube.com/c/freecodecamp' },
      { name: 'Corey Schafer', url: 'https://www.youtube.com/c/Coreyms' },
      { name: 'Tech With Tim', url: 'https://www.youtube.com/c/TechWithTim' },
    ],
  },
  practicePlatforms: [
    { name: 'HackerRank', url: 'https://www.hackerrank.com/domains/python' },
    { name: 'LeetCode', url: 'https://leetcode.com' },
    { name: 'CodeChef', url: 'https://www.codechef.com' },
    { name: 'Codewars', url: 'https://www.codewars.com' },
  ],
};

// UI Constants
export const SITE_CONFIG = {
  name: 'Learn Python From Zero',
  description: 'A beginner-friendly Python learning platform designed for students starting their programming journey.',
  author: 'Created with ❤️',
  url: 'https://learn-python.example.com',
};
