import {
  Cpu,
  Code2,
  Bug,
  Box,
  Sparkles,
  Bot,
  Rocket,
  Network,
  Brain,
  Puzzle,
  Briefcase,
  Megaphone,
  Gamepad2,
} from "lucide-react";

export const CATEGORIES = [
  { id: "all", label: "All" },
  { id: "technical", label: "Technical Events" },
  { id: "workshops", label: "Workshops" },
  { id: "nonTechnical", label: "Non-Technical Events" },
];

const RULE_NOTE = "For more details kindly refer the Rule Book.";

export const EVENTS = [
  // ───────── Technical Events ─────────
  {
    id: "ai-arena",
    category: "technical",
    title: "AI Arena",
    tagline: "Beyond Human Imagination",
    teamSize: "2 Members",
    icon: Cpu,
    description:
      "Think you know AI? Put your knowledge and creativity to the test! AI ARENA is an exciting blend of technical challenges and fun activities where you will explore AI through interactive quizzes, the Human vs AI challenge, and real-world problem-solving. Challenge your observation skills, think creatively, and discover how AI is transforming the world around us. Think smart, challenge AI, and claim your victory!",
    note: RULE_NOTE,
  },
  {
    id: "coderush",
    category: "technical",
    title: "CodeRush",
    tagline: "The 60-Minute Build Challenge",
    teamSize: "2–3 Members",
    icon: Code2,
    description:
      "Ready to turn ideas into innovation? Take part in this fast-paced mini-hackathon where teams tackle a surprise problem statement and build a working website within 60 minutes. Showcase your coding skills, creativity, and problem-solving abilities before the judges! Think fast, code smart, and build beyond limits!",
    note: RULE_NOTE,
  },
  {
    id: "bugzilla",
    category: "technical",
    title: "BUGZILLA",
    tagline: "Think. Debug. Conquer.",
    teamSize: "Individual",
    icon: Bug,
    description:
      "A two-round programming challenge! Round 1 features a technical MCQ quiz covering C, C++, Java, and Python. Shortlisted participants advance to Round 2, where they must identify and fix bugs in given programs.",
    note: RULE_NOTE,
  },
  {
    id: "black-box",
    category: "technical",
    title: "BLACK BOX",
    tagline: "Decode. Discover. Rebuild.",
    teamSize: "2–4 Members",
    icon: Box,
    description:
      "Participants will be given mystery systems or challenges. Their task is to analyze how each system works, identify its hidden rules and logic, and solve the challenges through observation and logical thinking.",
    note: RULE_NOTE,
  },
  {
    id: "prompt-to-pixel",
    category: "technical",
    title: "PROMPT TO PIXEL",
    tagline: "Ideas to Websites Using AI",
    teamSize: "2–4 Members",
    icon: Sparkles,
    description:
      "Participants will be given a theme or idea and must transform it into a functional website using AI tools. The challenge is to turn creative prompts into an actual website with a suitable design and working features.",
    note: RULE_NOTE,
  },

  // ───────── Workshops ─────────
  {
    id: "agentx",
    category: "workshops",
    title: "AgentX",
    tagline: "Build an AI Agent That Takes Action!",
    eligibility: "All Year Students",
    teamSize: "Individual / Team of 2",
    icon: Bot,
    description:
      "Go beyond AI chatbots and discover the power of Agentic AI! Learn how AI agents can think, make decisions, use tools, and automate everyday tasks. Get hands-on experience with n8n, Google Gemini, and MCP to build and test your own intelligent AI agent through practical activities. Don't just interact with AI—build an AI agent that takes action!",
    note: RULE_NOTE,
  },
  {
    id: "fde-101",
    category: "workshops",
    title: "FDE 101",
    tagline: "Learn. Build. Deploy.",
    eligibility: "All Year Students",
    teamSize: "Individual",
    icon: Rocket,
    description:
      "Curious about the role of a Forward Deployed Engineer? Explore the exciting intersection of software engineering, AI, and real-world problem-solving. Learn how to identify practical challenges, build technology-driven solutions, and deploy them in real-world environments. Think like an engineer, build real solutions, and make an impact!",
    note: RULE_NOTE,
  },
  {
    id: "networking-workshop",
    category: "workshops",
    title: "HANDS-ON NETWORKING WORKSHOP",
    tagline: "Learn, Connect, Configure, and Troubleshoot!",
    eligibility: "All Year Students",
    teamSize: "Individual",
    icon: Network,
    description:
      "Go beyond theory and explore the world of computer networking! Gain hands-on experience with network configuration, understand networking fundamentals, and learn to troubleshoot common connectivity issues through practical demonstrations and real-world activities. Learn, connect, configure, and troubleshoot!",
    note: RULE_NOTE,
  },

  // ───────── Non-Technical Events ─────────
  {
    id: "memory-heist",
    category: "nonTechnical",
    title: "Memory Heist",
    tagline: "Recover the Missing Truth",
    teamSize: "2 Members",
    icon: Brain,
    description:
      "Put your memory and observation skills to the test! Challenge yourself to recall hidden details, identify missing information, solve memory puzzles, and reconstruct events through exciting interactive rounds. Work together, think fast, and uncover the missing truth through fun and challenging activities! Don't just remember the clues—connect them, crack the mystery, and recover the missing truth!",
    note: RULE_NOTE,
  },
  {
    id: "mind-maze",
    category: "nonTechnical",
    title: "Mind Maze",
    tagline: "The Ultimate Brain Challenge",
    teamSize: "3 Members",
    icon: Puzzle,
    description:
      "Think you've got what it takes to crack the challenge? Test your brainpower through three exciting rounds featuring a Quick Quiz, Crossword Challenge, and Picture Connections. Put your logic, observation, and general knowledge to the test in this fun-filled team competition! Think sharp, play smart, and conquer the maze!",
    note: RULE_NOTE,
  },
  {
    id: "biznova",
    category: "nonTechnical",
    title: "BIZNOVA",
    tagline: "Think Different. Pitch Bold. Sell Smart.",
    teamSize: "2 Members",
    icon: Briefcase,
    description:
      "Ready to unleash your inner entrepreneur? Take on two exciting business challenges! In Mystery Box Business, transform ordinary products into innovative business ideas. In Sell the Impossible, use your creativity, humour, and marketing skills to convince the judges to buy the most unusual products. Think creatively, pitch confidently, and sell smart!",
    note: RULE_NOTE,
  },
  {
    id: "sell-me-this",
    category: "nonTechnical",
    title: "SELL ME THIS!",
    tagline: "Brand an Unusual Product",
    teamSize: "2–3 Members",
    icon: Megaphone,
    description:
      "A twist on the classic pitch challenge — teams will be handed an unusual product they must rebrand, package and sell with a creative marketing campaign. Present a product story, slogan, and pricing strategy to convince the judges and win the deal!",
    note: RULE_NOTE,
  },
  {
    id: "rapid-rush",
    category: "nonTechnical",
    title: "Rapid Rush",
    tagline: "60 Seconds. One Shot. Total Fun.",
    teamSize: "2 Members",
    icon: Gamepad2,
    description:
      "A collection of quick-fire mini challenges, each lasting 60 seconds! Teams rotate through fun physical and mental tasks — speed, balance, memory and teamwork decide who takes the title. Blink and you might miss it!",
    note: RULE_NOTE,
  },
];
