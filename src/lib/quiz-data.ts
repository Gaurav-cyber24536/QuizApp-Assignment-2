import type { QuizQuestion } from "@/store/quizSlice";

export const fallbackQuizQuestions: QuizQuestion[] = [
  {
    id: "html-semantic",
    question: "Why are semantic HTML tags important in web development?",
    options: [
      "They only improve animations",
      "They help browsers and screen readers understand content structure",
      "They replace JavaScript functionality",
      "They automatically create APIs"
    ],
    correctAnswer:
      "They help browsers and screen readers understand content structure",
    hint: "Think accessibility and SEO.",
    explanation:
      "Semantic tags like <header>, <main>, and <article> improve accessibility, SEO, and code readability."
  },
  {
    id: "react-state",
    question: "What is the purpose of React state?",
    options: [
      "To style components with CSS",
      "To store and manage dynamic data in a component",
      "To connect directly to databases",
      "To create HTML pages automatically"
    ],
    correctAnswer:
      "To store and manage dynamic data in a component",
    hint: "It controls changing data in the UI.",
    explanation:
      "React state allows components to update and re-render when data changes."
  },
  {
    id: "nextjs-routing",
    question: "What feature does Next.js App Router provide?",
    options: [
      "Automatic file-based routing",
      "Only database management",
      "Built-in Photoshop editing",
      "Direct blockchain integration"
    ],
    correctAnswer: "Automatic file-based routing",
    hint: "Think about the app folder structure.",
    explanation:
      "Next.js App Router creates routes automatically based on folders and files inside the app directory."
  },
  {
    id: "typescript-benefit",
    question: "Why do developers use TypeScript with React?",
    options: [
      "It removes the need for components",
      "It adds static typing and better developer tooling",
      "It replaces CSS frameworks",
      "It only works on backend servers"
    ],
    correctAnswer:
      "It adds static typing and better developer tooling",
    hint: "Think type safety.",
    explanation:
      "TypeScript helps catch errors early, improves autocomplete, and makes large applications easier to maintain."
  },
  {
    id: "zustand-purpose",
    question: "What problem does Zustand solve in React apps?",
    options: [
      "Image optimization",
      "Global state management",
      "Database hosting",
      "Video rendering"
    ],
    correctAnswer: "Global state management",
    hint: "It helps components share data.",
    explanation:
      "Zustand provides a lightweight way to manage and share state across components."
  },
  {
    id: "tailwind-css",
    question: "What is a major advantage of Tailwind CSS?",
    options: [
      "It removes the need for HTML",
      "It provides utility classes for rapid UI development",
      "It automatically creates APIs",
      "It only works with React Native"
    ],
    correctAnswer:
      "It provides utility classes for rapid UI development",
    hint: "Think utility-first styling.",
    explanation:
      "Tailwind CSS speeds up UI development by using reusable utility classes directly in markup."
  },
  {
    id: "api-fetching",
    question: "Which browser API is commonly used to fetch data from a server?",
    options: [
      "localStorage",
      "fetch",
      "setTimeout",
      "querySelector"
    ],
    correctAnswer: "fetch",
    hint: "It sends HTTP requests.",
    explanation:
      "The fetch API allows applications to request and receive data from servers asynchronously."
  },
  {
    id: "authentication",
    question: "What is authentication in web applications?",
    options: [
      "Changing website colors",
      "Verifying the identity of a user",
      "Compressing images",
      "Sorting arrays in JavaScript"
    ],
    correctAnswer: "Verifying the identity of a user",
    hint: "Think login systems.",
    explanation:
      "Authentication confirms whether a user is who they claim to be through login credentials or tokens."
  },
  {
    id: "responsive-design",
    question: "What is responsive web design?",
    options: [
      "Designing only for desktops",
      "Creating layouts that adapt to different screen sizes",
      "Building apps without CSS",
      "Using only dark mode themes"
    ],
    correctAnswer:
      "Creating layouts that adapt to different screen sizes",
    hint: "Phones, tablets, and desktops.",
    explanation:
      "Responsive design ensures websites look and function well on all devices and screen sizes."
  },
  {
    id: "git-version-control",
    question: "Why do developers use Git?",
    options: [
      "To design logos",
      "To track code changes and collaborate",
      "To host videos online",
      "To replace programming languages"
    ],
    correctAnswer:
      "To track code changes and collaborate",
    hint: "Think version control.",
    explanation:
      "Git helps developers manage project history, collaborate with teams, and safely track code changes."
  }
];

export function shuffleQuestions(questions: QuizQuestion[]) {
  return [...questions].sort(() => Math.random() - 0.5);
}
