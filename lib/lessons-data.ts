export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export interface CodeExample {
  title: string;
  code: string;
  output?: string;
}

export interface LessonSection {
  heading: string;
  paragraphs: string[];
  list?: string[];
  code?: CodeExample;
  subSections?: { heading: string; paragraphs: string[]; list?: string[] }[];
}

export interface LessonData {
  title: string;
  description: string;
  difficulty: Difficulty;
  estimatedTime: string;
  motivationalNote: string;
  sections: LessonSection[];
  keyPoints: string[];
  codeExamples?: CodeExample[];
}

export const LESSONS_DATA: Record<string, LessonData> = {
  'foundations/what-is-computer-science': {
    title: 'What is Computer Science?',
    description: 'Understand the fundamentals of computer science and why it matters for every programmer.',
    difficulty: 'Beginner',
    estimatedTime: '5 min',
    motivationalNote: 'You are starting at the very beginning — the best place to be. Let\'s build a strong foundation together.',
    sections: [
      {
        heading: 'The Simple Answer',
        paragraphs: [
          'Computer Science is the study of what computers can do, how to solve problems using computers, and how to communicate with them by writing instructions they understand.',
          'Think of it like this: if a computer is a very powerful calculator, then Computer Science is learning how to use that calculator to solve any problem you can imagine.',
        ],
      },
      {
        heading: 'Key Ideas in Computer Science',
        paragraphs: ['There are three big ideas you will see over and over as you learn:'],
        subSections: [
          {
            heading: 'Computation',
            paragraphs: ['Computation is a fancy word for "doing math or processing information." Every time a computer adds numbers, sorts a list, or loads a webpage — that is computation.'],
          },
          {
            heading: 'Algorithms',
            paragraphs: ['An algorithm is a step-by-step plan to solve a problem. Think of a recipe: "Add flour, then eggs, then mix" — that is an algorithm for baking. In programming, you write algorithms for computers to follow.'],
          },
          {
            heading: 'Problem Solving',
            paragraphs: ['At its heart, Computer Science is about creative problem-solving. You take a real-world problem, break it down into small steps, and write instructions for a computer to solve it.'],
          },
        ],
      },
      {
        heading: 'Why Does Computer Science Matter?',
        paragraphs: [
          'In today\'s world, computers are everywhere — in our phones, cars, hospitals, and the internet. Understanding how they work gives you incredible power.',
          'Companies like Google, Netflix, Amazon, and NASA all rely on computer science every single day. When you learn CS, you are learning the language of the modern world.',
        ],
        list: [
          'Build apps that millions of people use',
          'Automate boring tasks to save time',
          'Solve complex problems in medicine, finance, and science',
          'Create games, websites, and software',
          'Work from anywhere in the world',
        ],
      },
      {
        heading: 'Computer Science vs. Coding',
        paragraphs: [
          'Computer Science is the theory. Coding (programming) is putting that theory into practice.',
          'You need both. CS teaches you HOW to think. Coding teaches you HOW to communicate that thinking to a computer. That is exactly what we will learn together in this platform.',
        ],
      },
    ],
    keyPoints: [
      'Computer Science = studying what computers can do and how to use them to solve problems',
      'Computation = the process of doing calculations or processing information',
      'Algorithm = a step-by-step plan to solve a specific problem',
      'Programming is how you communicate your algorithms to a computer',
      'CS is used in every industry — from medicine to entertainment',
    ],
  },

  'foundations/what-is-programming': {
    title: 'What is Programming?',
    description: 'Learn what programming really is and how the Think-Write-Run cycle works.',
    difficulty: 'Beginner',
    estimatedTime: '5 min',
    motivationalNote: 'Programming is a skill anyone can learn. By the end of this lesson, you will understand exactly what programmers do all day.',
    sections: [
      {
        heading: 'Programming in Simple Words',
        paragraphs: [
          'Programming is writing instructions for a computer to follow.',
          'A computer is incredibly fast and precise — but it cannot think for itself. It only does exactly what you tell it to do. Programming is how you tell it what to do.',
          'Think of it like giving directions to a very literal friend who will follow your instructions exactly, in order, no matter what.',
        ],
      },
      {
        heading: 'The Programming Cycle',
        paragraphs: ['Every programmer follows the same basic cycle, whether they are building a simple calculator or a complex app:'],
        list: [
          'Think — Understand the problem you want to solve',
          'Plan — Break it into small, manageable steps',
          'Write — Write the code (instructions) in a programming language',
          'Run — Let the computer execute your instructions',
          'Test — Check if it worked correctly',
          'Fix — If something went wrong, find and fix the mistake (called debugging)',
        ],
      },
      {
        heading: 'A Real-World Analogy',
        paragraphs: [
          'Imagine you want to teach a robot to make a sandwich. You cannot just say "make me a sandwich" — the robot needs exact steps.',
          'You would need to say: Get two slices of bread. Open the peanut butter jar. Pick up a knife. Spread peanut butter on slice one. Put slice two on top. Done.',
          'That level of detail is exactly what programming is. You are writing precise, step-by-step instructions.',
        ],
      },
      {
        heading: 'What Does a Programming Language Do?',
        paragraphs: [
          'Computers only understand 0s and 1s (binary). Programming languages like Python are a bridge between human language and machine language.',
          'Python translates your human-readable code into instructions the computer hardware can execute. This is why programming languages exist — to make it easier for humans to write computer instructions.',
        ],
      },
      {
        heading: 'Your First Taste of Code',
        paragraphs: ['Here is the simplest Python program in the world — it prints "Hello, World!" to the screen:'],
        code: {
          title: 'Your First Python Program',
          code: 'print("Hello, World!")',
          output: 'Hello, World!',
        },
      },
    ],
    keyPoints: [
      'Programming = writing step-by-step instructions for a computer',
      'Computers are fast and precise but need exact, detailed instructions',
      'The cycle: Think → Plan → Write → Run → Test → Fix',
      'Programming languages bridge human language and machine code',
      'Python is one of the most beginner-friendly languages available',
    ],
  },

  'foundations/what-is-a-programming-language': {
    title: 'What is a Programming Language?',
    description: 'Understand how programming languages work and why there are so many of them.',
    difficulty: 'Beginner',
    estimatedTime: '5 min',
    motivationalNote: 'You have already learned what programming is. Now let\'s understand the tool you will use to program: a programming language.',
    sections: [
      {
        heading: 'Why Do Programming Languages Exist?',
        paragraphs: [
          'Computers only understand binary — sequences of 0s and 1s. Writing software in binary would be nearly impossible for humans.',
          'Programming languages were invented so that humans could write instructions in a way that is closer to how we think and speak, and then have those instructions automatically translated into binary for the computer.',
        ],
      },
      {
        heading: 'Different Languages for Different Jobs',
        paragraphs: ['Just like human languages (English, Tamil, French) exist for different communities, programming languages were built for different purposes:'],
        list: [
          'Python — science, data, AI, automation, web backends',
          'JavaScript — web browsers, interactive websites',
          'Swift — iPhone and macOS apps',
          'Kotlin — Android apps',
          'C++ — game engines, operating systems, high-performance software',
          'SQL — managing and querying databases',
        ],
      },
      {
        heading: 'High-Level vs Low-Level Languages',
        paragraphs: [
          'High-level languages (like Python) are easier to read and write, closer to human language. They handle many complex details automatically.',
          'Low-level languages (like C or Assembly) give you more control over the computer hardware but are much harder to write. Python is high-level, which is why it is perfect for beginners.',
        ],
      },
      {
        heading: 'Why Python is the Best First Language',
        paragraphs: ['Python was designed to be readable and simple. Compare the same task in two languages:'],
        code: {
          title: 'Python vs Java: Print "Hello"',
          code: '# Python — simple and clean\nprint("Hello, World!")\n\n# Java — much more complex\n# public class HelloWorld {\n#   public static void main(String[] args) {\n#     System.out.println("Hello, World!");\n#   }\n# }',
          output: 'Hello, World!',
        },
      },
    ],
    keyPoints: [
      'Programming languages bridge human thinking and computer binary code',
      'Different languages are designed for different use cases',
      'High-level languages like Python are closer to human language',
      'Python\'s simple syntax makes it the ideal first programming language',
      'Learning one language makes learning others much easier',
    ],
  },

  'foundations/what-is-python': {
    title: 'What is Python?',
    description: 'Discover what Python is, its history, and why it is loved by beginners and professionals alike.',
    difficulty: 'Beginner',
    estimatedTime: '6 min',
    motivationalNote: 'Python is used by Google, NASA, and Netflix. You are about to join millions of programmers worldwide who use this incredible language.',
    sections: [
      {
        heading: 'Python in Plain English',
        paragraphs: [
          'Python is a programming language created by Guido van Rossum in 1991. He named it after the British comedy group Monty Python — not the snake!',
          'Python was designed with one core principle: code should be easy to read. If you write Python code today and read it a year later, it should still be perfectly understandable.',
        ],
      },
      {
        heading: 'What Makes Python Special?',
        paragraphs: ['Python stands out because of these features:'],
        list: [
          'Clean syntax — Python code reads almost like English',
          'No curly braces — Python uses indentation (spaces) to organize code',
          'Versatile — used for web, data, AI, automation, scripting, games, and more',
          'Huge community — millions of developers, thousands of free libraries',
          'Cross-platform — runs on Windows, macOS, Linux, and more',
        ],
      },
      {
        heading: 'Where is Python Used?',
        paragraphs: ['Python is used across many industries and by some of the world\'s most well-known companies:'],
        list: [
          'Google — search algorithms and YouTube',
          'Netflix — recommendation system and data analysis',
          'NASA — scientific computing and space mission software',
          'Instagram — the entire backend is built with Python',
          'Spotify — music recommendations and data pipelines',
          'OpenAI — ChatGPT and other AI models',
        ],
      },
      {
        heading: 'Python Looks Like This',
        paragraphs: ['Here is a simple Python program that shows how clean and readable the language is:'],
        code: {
          title: 'Python Example — Introducing Yourself',
          code: 'name = "Priya"\nage = 20\n\nprint(f"Hello! My name is {name}.")\nprint(f"I am {age} years old.")\nprint("I am learning Python!")',
          output: 'Hello! My name is Priya.\nI am 20 years old.\nI am learning Python!',
        },
      },
    ],
    keyPoints: [
      'Python was created in 1991 by Guido van Rossum',
      'Python code is designed to be clean, readable, and almost English-like',
      'Used by Google, Netflix, NASA, Instagram, and many more',
      'Great for web, data science, AI, automation, and games',
      'One of the most popular and in-demand languages in the world',
    ],
  },

  'foundations/why-python': {
    title: 'Why Learn Python?',
    description: 'Discover the real-world reasons Python is the best first language to learn.',
    difficulty: 'Beginner',
    estimatedTime: '5 min',
    motivationalNote: 'This lesson will give you the motivation to keep going. Understanding WHY you are learning something makes the journey much easier.',
    sections: [
      {
        heading: 'Python is the Most Popular Language for Beginners',
        paragraphs: [
          'According to the TIOBE Index (which ranks programming languages by popularity), Python has been the #1 most popular language for several years in a row.',
          'Universities around the world — MIT, Stanford, Harvard — all use Python to teach introductory programming. If it is good enough for MIT students, it is definitely good enough for us.',
        ],
      },
      {
        heading: 'Career Opportunities',
        paragraphs: ['Python opens doors to some of the most exciting and well-paying careers in tech:'],
        list: [
          'Data Scientist — Analyze data and find patterns (avg. ₹8-25 LPA in India)',
          'AI/ML Engineer — Build machine learning models (avg. ₹12-40 LPA)',
          'Backend Developer — Build server-side web applications (avg. ₹6-20 LPA)',
          'Automation Engineer — Automate repetitive tasks (avg. ₹5-15 LPA)',
          'DevOps Engineer — Manage software deployments (avg. ₹8-25 LPA)',
        ],
      },
      {
        heading: 'Python Makes Complex Things Simple',
        paragraphs: [
          'With Python, things that would take 100 lines of code in other languages can be done in 10 lines. This lets you focus on solving the actual problem, not fighting with the language.',
        ],
        code: {
          title: 'Sort a list of numbers — just 2 lines!',
          code: 'numbers = [5, 2, 8, 1, 9, 3]\nnumbers.sort()\nprint(numbers)',
          output: '[1, 2, 3, 5, 8, 9]',
        },
      },
      {
        heading: 'A Learning Path That Pays Off',
        paragraphs: [
          'Once you know Python, you have a foundation to branch out into almost any area of technology — web development, data science, artificial intelligence, game development, cybersecurity, and more.',
          'The time you invest in learning Python today is one of the best investments you can make for your future.',
        ],
      },
    ],
    keyPoints: [
      'Python is the #1 most popular programming language globally',
      'Used by top universities like MIT and Stanford to teach programming',
      'Opens career paths in data science, AI, web development, and more',
      'Python code is short and clean — you focus on problems, not syntax',
      'A gateway to every area of modern technology',
    ],
  },

  'setup/install-python': {
    title: 'Install Python',
    description: 'Step-by-step guide to installing Python on Windows, macOS, or Linux.',
    difficulty: 'Beginner',
    estimatedTime: '10 min',
    motivationalNote: 'This is the practical step that gets you ready to actually run Python code. Follow along carefully — you only need to do this once!',
    sections: [
      {
        heading: 'What We Are Installing',
        paragraphs: [
          'To run Python programs on your computer, you need to install the Python interpreter — the software that reads and runs your Python code.',
          'We will install the latest stable version of Python from the official website: python.org',
        ],
      },
      {
        heading: 'Installation on Windows',
        paragraphs: ['Follow these steps if you are on Windows:'],
        list: [
          'Go to python.org/downloads and click "Download Python"',
          'Run the downloaded installer (.exe file)',
          'IMPORTANT: Check the box "Add Python to PATH" before clicking Install',
          'Click "Install Now" and wait for installation to complete',
          'Open Command Prompt (search "cmd" in Start menu)',
          'Type: python --version and press Enter',
          'You should see something like "Python 3.12.0" — success!',
        ],
      },
      {
        heading: 'Installation on macOS',
        paragraphs: ['Follow these steps if you are on a Mac:'],
        list: [
          'Go to python.org/downloads and download the macOS installer (.pkg file)',
          'Open the downloaded file and follow the installation wizard',
          'Open Terminal (search for "Terminal" in Spotlight)',
          'Type: python3 --version and press Enter',
          'You should see the Python version number',
          'Note: On Mac, use "python3" command instead of "python"',
        ],
      },
      {
        heading: 'Verify Your Installation',
        paragraphs: ['After installing, let\'s verify everything works by running Python:'],
        code: {
          title: 'Run this in your Terminal / Command Prompt',
          code: '# Windows:\npython --version\n\n# macOS/Linux:\npython3 --version',
          output: 'Python 3.12.0',
        },
      },
    ],
    keyPoints: [
      'Download Python from python.org — always use the official source',
      'On Windows: check "Add Python to PATH" during installation',
      'On macOS: use "python3" command (not "python")',
      'Verify installation by running: python --version in a terminal',
      'You only need to install Python once on your computer',
    ],
  },

  'setup/install-vscode': {
    title: 'Install VS Code',
    description: 'Set up Visual Studio Code — the best free code editor for Python development.',
    difficulty: 'Beginner',
    estimatedTime: '10 min',
    motivationalNote: 'A good code editor is like a good workspace. VS Code is free, powerful, and used by professional developers worldwide.',
    sections: [
      {
        heading: 'What is VS Code?',
        paragraphs: [
          'Visual Studio Code (VS Code) is a free, open-source code editor made by Microsoft. It has powerful features like syntax highlighting (colors your code to make it readable), auto-completion, and an integrated terminal.',
          'VS Code is the most popular code editor in the world and is completely free.',
        ],
      },
      {
        heading: 'Installing VS Code',
        paragraphs: ['Follow these steps to install VS Code:'],
        list: [
          'Go to code.visualstudio.com',
          'Click the Download button for your operating system',
          'Run the installer and follow the setup wizard',
          'Check "Add to PATH" if prompted (Windows)',
          'After installation, open VS Code',
        ],
      },
      {
        heading: 'Install the Python Extension',
        paragraphs: [
          'VS Code needs a Python extension to understand and help with Python code. Here\'s how to install it:',
        ],
        list: [
          'Open VS Code',
          'Press Ctrl+Shift+X (Windows) or Cmd+Shift+X (Mac) to open Extensions',
          'Search for "Python" in the search box',
          'Click the first result by Microsoft (it has millions of downloads)',
          'Click "Install"',
          'VS Code will restart and activate the extension',
        ],
      },
      {
        heading: 'Write and Run Your First Program',
        paragraphs: ['Let\'s write and run a Python program in VS Code:'],
        list: [
          'Create a new folder on your Desktop called "python-projects"',
          'Open VS Code and click "Open Folder" — navigate to that folder',
          'Click the New File icon and name it "hello.py"',
          'Type the code below and save the file (Ctrl+S)',
          'Click the Run button (the green triangle) in the top right',
          'You should see "Hello, World!" in the Terminal below',
        ],
        code: {
          title: 'hello.py — Your first Python file!',
          code: 'print("Hello, World!")\nprint("I am learning Python!")\nprint("This is amazing!")',
          output: 'Hello, World!\nI am learning Python!\nThis is amazing!',
        },
      },
    ],
    keyPoints: [
      'VS Code is a free, professional code editor used worldwide',
      'Download from code.visualstudio.com — it is completely free',
      'Install the Python extension by Microsoft for the best experience',
      'Python files end with .py extension',
      'Press the Run button or use the terminal to execute your Python code',
    ],
  },
};

// Build a flat ordered list of all lessons for prev/next navigation
import { LEARNING_PATH } from '@/lib/constants';

export interface FlatLesson {
  category: string;
  slug: string;
  title: string;
}

export function getFlatLessons(): FlatLesson[] {
  const flat: FlatLesson[] = [];
  for (const section of LEARNING_PATH) {
    for (const lesson of section.lessons) {
      flat.push({
        category: section.category,
        slug: lesson.slug,
        title: lesson.title,
      });
    }
  }
  return flat;
}

export function getAdjacentLessons(category: string, slug: string): {
  prev: FlatLesson | null;
  next: FlatLesson | null;
} {
  const flat = getFlatLessons();
  const idx = flat.findIndex((l) => l.category === category && l.slug === slug);
  return {
    prev: idx > 0 ? flat[idx - 1] : null,
    next: idx < flat.length - 1 ? flat[idx + 1] : null,
  };
}
