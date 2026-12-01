export const TOPICS = {
  Technical: [
    {
      id: "tech-1",
      title: "Arrays",
      prompt: "Explain how arrays are laid out in memory, their performance trade-offs, and when you would choose an array over a linked list or dynamic collection."
    },
    {
      id: "tech-2",
      title: "Hashing",
      prompt: "Explain how hash tables work, how collisions are resolved, and what determines worst-case vs average-case time complexity."
    },
    {
      id: "tech-3",
      title: "Recursion",
      prompt: "Explain recursion in your own words, the role of the call stack, and when you would favor an iterative approach over recursion."
    },
    {
      id: "tech-4",
      title: "Linked Lists",
      prompt: "Describe singly vs doubly linked lists, their pointer overhead, and scenarios where linked lists outperform arrays."
    },
    {
      id: "tech-5",
      title: "Trees",
      prompt: "Explain binary trees, balanced search trees (e.g. AVL/Red-Black), and common real-world use cases such as file systems or indexing."
    },
    {
      id: "tech-6",
      title: "Graphs",
      prompt: "Explain graph representations (adjacency list vs matrix) and describe an algorithm to detect a cycle or find the shortest path."
    },
    {
      id: "tech-7",
      title: "Dynamic Programming",
      prompt: "Explain dynamic programming, the concept of optimal substructure with overlapping subproblems, and compare memoization against tabulation."
    },
    {
      id: "tech-8",
      title: "Object-Oriented Programming",
      prompt: "Explain the four core principles of OOP (Encapsulation, Abstraction, Inheritance, Polymorphism) with practical software examples."
    },
    {
      id: "tech-9",
      title: "Databases",
      prompt: "Explain the differences between relational (SQL) and non-relational (NoSQL) databases, including ACID transactions vs eventual consistency."
    },
    {
      id: "tech-10",
      title: "Operating Systems",
      prompt: "Explain how processes and threads differ, how CPU scheduling works, and what happens during a context switch."
    },
    {
      id: "tech-11",
      title: "Computer Networks",
      prompt: "Explain what happens when you type a URL into a browser, covering DNS, TCP handshake, TLS negotiation, and HTTP request/response."
    },
    {
      id: "tech-12",
      title: "APIs",
      prompt: "Explain RESTful API principles, HTTP status codes, idempotent methods, and how REST compares to GraphQL or RPC."
    },
    {
      id: "tech-13",
      title: "System Design",
      prompt: "Walk through how you would architect a scalable system capable of serving millions of concurrent users, covering load balancers, caching, and data partitioning."
    },
    {
      id: "tech-14",
      title: "Caching",
      prompt: "Explain caching strategies (Cache-Aside, Write-Through, Write-Back), eviction policies like LRU, and how to handle cache invalidation."
    },
    {
      id: "tech-15",
      title: "SQL",
      prompt: "Explain database indexing (B-Trees), how query execution plans are used, and how to optimize slow SQL queries."
    },
    {
      id: "tech-16",
      title: "Git",
      prompt: "Explain how Git tracks repository state internally (blobs, trees, commits), and compare merging versus rebasing."
    }
  ],

  Aptitude: [
    {
      id: "apt-1",
      title: "Percentages",
      prompt: "Explain how you calculate percentage change and solve successive percentage discounts or markups in mental arithmetic."
    },
    {
      id: "apt-2",
      title: "Probability",
      prompt: "Explain independent vs dependent events and how you compute conditional probability using Bayes' theorem."
    },
    {
      id: "apt-3",
      title: "Ratios",
      prompt: "Explain ratio and proportion concepts, and how you solve partnership distribution or mixture allocation problems."
    },
    {
      id: "apt-4",
      title: "Profit and Loss",
      prompt: "Explain the relationship between cost price, selling price, marked price, discount, and profit percentage."
    },
    {
      id: "apt-5",
      title: "Time and Work",
      prompt: "Explain the unitary method and efficiency approach for solving work, wages, and pipe-and-cistern problems."
    },
    {
      id: "apt-6",
      title: "Speed Time Distance",
      prompt: "Explain relative speed calculations for two trains or objects moving in opposite vs same directions."
    },
    {
      id: "apt-7",
      title: "Number Systems",
      prompt: "Explain divisibility rules, remainders, LCM and HCF properties, and unit digit identification in exponents."
    },
    {
      id: "apt-8",
      title: "Permutations and Combinations",
      prompt: "Explain the fundamental difference between order-sensitive permutations and selection-only combinations."
    },
    {
      id: "apt-9",
      title: "Logical Reasoning",
      prompt: "Explain how you break down syllogisms or seating arrangement puzzles systematically without missing constraints."
    },
    {
      id: "apt-10",
      title: "Data Interpretation",
      prompt: "Explain your framework for reading bar charts, pie charts, and tables rapidly to compute trends and averages under time pressure."
    },
    {
      id: "apt-11",
      title: "Averages",
      prompt: "Explain weighted averages and how deviations from an assumed mean can simplify complex calculations."
    },
    {
      id: "apt-12",
      title: "Simple and Compound Interest",
      prompt: "Explain the mathematical difference between linear simple interest and exponential compounding, including the rule of 72."
    }
  ],

  Personal: [
    {
      id: "pers-1",
      title: "Tell me about yourself.",
      prompt: "Give a compelling 2-minute elevator pitch summarizing your background, your technical focus, and what drives you."
    },
    {
      id: "pers-2",
      title: "Tell me about a project you are proud of.",
      prompt: "Describe the architecture of a project you built, the key engineering decisions you made, and its tangible impact."
    },
    {
      id: "pers-3",
      title: "Tell me about a difficult problem you solved.",
      prompt: "Walk through a complex bug, performance bottleneck, or obstacle you encountered and the analytical method you used to resolve it."
    },
    {
      id: "pers-4",
      title: "Tell me about a time you worked in a team.",
      prompt: "Share an experience where collaboration, code reviews, or delegation led to a successful product release."
    },
    {
      id: "pers-5",
      title: "Tell me about a disagreement with a teammate.",
      prompt: "Explain how you handled a technical or architectural conflict constructively and reached consensus without damaging relationships."
    },
    {
      id: "pers-6",
      title: "What is something you recently learned?",
      prompt: "Discuss a new technology, framework, or concept you explored recently, why it interested you, and how you applied it."
    },
    {
      id: "pers-7",
      title: "What would you do differently in a failed project?",
      prompt: "Reflect on an initiative that did not go as planned, the root causes, and what lessons changed your future approach."
    },
    {
      id: "pers-8",
      title: "Why do you want this role?",
      prompt: "Explain what aligns your strengths and career ambitions with this specific role and domain."
    },
    {
      id: "pers-9",
      title: "What is one weakness you are working on?",
      prompt: "Discuss a genuine technical or professional area of growth and the active steps you are taking to improve."
    },
    {
      id: "pers-10",
      title: "Describe a situation where you had to adapt quickly.",
      prompt: "Describe an instance where requirements shifted abruptly or an unexpected emergency occurred, and how you delivered."
    }
  ]
};

export const CATEGORIES = [
  { id: "Technical", label: "Technical", count: TOPICS.Technical.length },
  { id: "Aptitude", label: "Aptitude", count: TOPICS.Aptitude.length },
  { id: "Personal", label: "Personal", count: TOPICS.Personal.length }
];

