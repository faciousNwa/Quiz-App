import { REACT_FRONTEND_QUESTIONS } from "../data/developerTopics/reactFrontend.js";
import { JAVASCRIPT_TYPESCRIPT_QUESTIONS } from "../data/developerTopics/javascriptTypescript.js";
import { PYTHON_FASTAPI_QUESTIONS } from "../data/developerTopics/pythonFastapi.js";
import { SWIFT_IOS_QUESTIONS } from "../data/developerTopics/swiftIos.js";
import { NODEJS_BACKEND_QUESTIONS } from "../data/developerTopics/nodejsBackend.js";
import { SQL_DATABASES_QUESTIONS } from "../data/developerTopics/sqlDatabases.js";
import { DEVOPS_DOCKER_QUESTIONS } from "../data/developerTopics/devopsDocker.js";
import { HTML_CSS_TAILWIND_QUESTIONS } from "../data/developerTopics/htmlCssTailwind.js";
import { RUST_GO_QUESTIONS } from "../data/developerTopics/rustGo.js";
import { ALGORITHMS_SYSTEM_DESIGN_QUESTIONS } from "../data/developerTopics/algorithmsSystemDesign.js";

export const DEV_TOPIC_CATEGORIES = [
  {
    id: "all-dev",
    name: "Full Stack Engineering",
    icon: "Layers",
    description: "Comprehensive mixed challenge across modern software stacks",
    badge: "POPULAR",
  },
  {
    id: "react",
    name: "React & Next.js",
    icon: "Atom",
    description: "Hooks, Server Components (RSC), App Router & Virtual DOM",
    badge: "FRONTEND",
  },
  {
    id: "javascript",
    name: "JavaScript & TypeScript",
    icon: "FileCode2",
    description: "Event loop, closures, generics, type narrowing & ES2024+",
    badge: "CORE",
  },
  {
    id: "swift",
    name: "Swift & iOS Native",
    icon: "Smartphone",
    description: "SwiftUI, ARC memory, Optionals, async/await & App Store dev",
    badge: "MOBILE",
  },
  {
    id: "python",
    name: "Python & FastAPI",
    icon: "Terminal",
    description: "Generators, async ASGI, decorators, GIL & backend data",
    badge: "BACKEND",
  },
  {
    id: "nodejs",
    name: "Node.js & Microservices",
    icon: "Server",
    description: "Streams, EventEmitters, Express, REST vs GraphQL & auth",
    badge: "BACKEND",
  },
  {
    id: "databases",
    name: "SQL & Databases",
    icon: "Database",
    description: "B-Trees, ACID transactions, PostgreSQL, Redis caching & joins",
    badge: "DATA",
  },
  {
    id: "devops",
    name: "DevOps & Docker",
    icon: "Box",
    description: "Containers, Kubernetes, CI/CD, Git internals & deployment",
    badge: "INFRA",
  },
  {
    id: "frontend-styles",
    name: "HTML, CSS & Tailwind",
    icon: "Palette",
    description: "Flexbox, CSS Grid, specificity, responsive design & A11y",
    badge: "DESIGN",
  },
  {
    id: "systems",
    name: "Rust & Go",
    icon: "Cpu",
    description: "Ownership, borrowing, goroutines, channels & memory safety",
    badge: "SYSTEMS",
  },
  {
    id: "algorithms",
    name: "Algorithms & System Design",
    icon: "Brain",
    description: "Big-O complexity, CAP theorem, consistent hashing & CDNs",
    badge: "SENIOR",
  },
];

export const ALL_DEV_QUESTIONS = [
  ...REACT_FRONTEND_QUESTIONS,
  ...JAVASCRIPT_TYPESCRIPT_QUESTIONS,
  ...PYTHON_FASTAPI_QUESTIONS,
  ...SWIFT_IOS_QUESTIONS,
  ...NODEJS_BACKEND_QUESTIONS,
  ...SQL_DATABASES_QUESTIONS,
  ...DEVOPS_DOCKER_QUESTIONS,
  ...HTML_CSS_TAILWIND_QUESTIONS,
  ...RUST_GO_QUESTIONS,
  ...ALGORITHMS_SYSTEM_DESIGN_QUESTIONS,
];

// Helper to shuffle array
function shuffleArray(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Dynamically queries developer questions by topic and difficulty
 */
export async function getDeveloperQuestions({
  topicId = "all-dev",
  difficulty = "all",
  amount = 10,
} = {}) {
  // Simulate minimal asynchronous loading for UI smoothness
  await new Promise((resolve) => setTimeout(resolve, 80));

  let pool = ALL_DEV_QUESTIONS;

  if (topicId && topicId !== "all-dev") {
    pool = pool.filter((q) => q.category === topicId);
  }

  if (difficulty && difficulty !== "all") {
    pool = pool.filter((q) => q.difficulty === difficulty);
  }

  if (pool.length === 0) {
    // If strict filter yields 0, fallback to general pool with topic
    pool = ALL_DEV_QUESTIONS.filter((q) => (topicId === "all-dev" ? true : q.category === topicId));
  }

  const shuffled = shuffleArray(pool);
  return shuffled.slice(0, Math.min(amount, shuffled.length));
}
