
import {
  Palette,
  Code2,
  Bot,
  BarChart3,
  Shield,
  Phone,
  Brain,
  Globe,
  Zap,
  Database,
  Cloud,
  LineChart,
  // CheckCircle,
  // Clock,
  // Users,
} from "lucide-react";

export const companyInfo = {
  name: "Parionyx Tech Solutions",
  tagline: "Automate Tomorrow, Today",
  email: "parionyx@gmail.com",
  location: "Sector 48, Gurugram, Haryana, India",
  socials: {
    twitter: "https://twitter.com",
    linkedin: "https://www.linkedin.com/company/parionyx-tech-solutions",
    github: "https://github.com",
  }
};


export const services = [
  {
    title: "UI/UX & Graphic Design",
    description: "Clean, intuitive interfaces and brand visuals that feel premium.",
    Icon: Palette,
  },
  {
    title: "Web & Software Development",
    description: "Reliable, scalable systems using modern architectures.",
    Icon: Code2,
  },
  {
    title: "AI Automation",
    description: "Practical AI that automates workflows and improves efficiency.",
    Icon: Bot,
  },
  {
    title: "CRM Tools & Custom Systems",
    description: "Custom CRM platforms tailored to your operations.",
    Icon: BarChart3,
  },
  {
    title: "AI Calling Agents",
    description: "AI agents for conversations and follow-ups at scale.",
    Icon: Phone,
  },
  {
    title: "Bulk SMS & WhatsApp Marketing",
    description: "Bulk SMS & WhatsApp Marketing for your business.",
    Icon: Shield,
  },
];

export const techStack = [
  { name: "React", icon: "⚛️" },
  { name: "Node.js", icon: "🟢" },
  { name: "Python", icon: "🐍" },
  { name: "TensorFlow", icon: "🧠" },
  { name: "AWS", icon: "☁️" },
  { name: "Docker", icon: "🐳" },
  { name: "Kubernetes", icon: "⎈" },
  { name: "PostgreSQL", icon: "🐘" },
  { name: "MongoDB", icon: "🍃" },
  { name: "Redis", icon: "⚡" },
  { name: "GraphQL", icon: "◇" },
  { name: "TypeScript", icon: "📘" },
];

export const capabilities = [
  {
    title: "AI & Intelligent Systems",
    description: "Designing and deploying AI systems that support real workflows, automation, and decision-making.",
    Icon: Brain,
  },
  {
    title: "Web & Application Architecture",
    description: "Building scalable, maintainable architectures for web and software products.",
    Icon: Globe,
  },
  {
    title: "Automation & Integrations",
    description: "Connecting tools, platforms, and processes to eliminate manual work and improve efficiency.",
    Icon: Zap,
  },
  {
    title: "CRM & Internal Tools",
    description: "Custom-built systems for managing data, workflows, and customer interactions.",
    Icon: Database,
  },
  {
    title: "Bulk SMS & WhatsApp Marketing",
    description: "Bulk SMS & WhatsApp Marketing for your business.",
    Icon: Cloud,
  },
  {
    title: "Branding & Design",
    description: "Branding & Design for your business.",
    Icon: LineChart,
  },
];

export const howWeWork = [
  {
    title: "Understanding the Problem",
    description: "Understanding real workflows, bottlenecks, and challenges before proposing solutions.",
  },
  {
    title: "Designing the System",
    description: "Clear system design focused on scalability, simplicity, and long-term maintainability.",
  },
  {
    title: "Building & Integrating",
    description: "Development and integration aligned with existing tools, teams, and processes.",
  },
  {
    title: "Delivery & Iteration",
    description: "Clean delivery, testing, and continuous refinement based on real usage.",
  },
];

export const faq = [
  {
    question: "What kind of businesses do you work with?",
    answer: "Startups, growing teams, and established businesses building reliable software and AI systems.",
  },
  {
    question: "Do you build custom solutions or use ready-made tools?",
    answer: "Custom-built solutions tailored to your operations. We integrate tools where needed.",
  },
  {
    question: "How do projects usually start?",
    answer: "A discussion to understand requirements and goals, then define scope and timelines.",
  },
  {
    question: "Do you handle both design and development?",
    answer: "Yes. Full lifecycle from design to deployment.",
  },
  {
    question: "Can you integrate AI into existing systems?",
    answer: "Yes. We integrate AI into existing systems without full rebuilds.",
  },
  {
    question: "How do you ensure quality and reliability?",
    answer: "Clear requirements, structured development, and thorough testing.",
  },
  {
    question: "How can we get in touch?",
    answer: "You can reach us directly via WhatsApp to start a conversation and explore how we can help.",
  },
];

export const achievements = [
  { icon: "🚀", label: "Fresh Innovation" },
  { icon: "💡", label: "Smart Solutions" },
  { icon: "⚡", label: "Fast Delivery" },
  { icon: "🎯", label: "Client Focus" },
];

export const testimonials = [
  {
    quote:
      "Parionyx transformed our entire operation. The AI automation they built saved us millions and scaled seamlessly.",
    author: "Sarah Chen",
    title: "CTO, Fortune 500",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
  },
  {
    quote:
      "The most impressive tech partner we've ever worked with. Their solutions are years ahead of the competition.",
    author: "Michael Rodriguez",
    title: "CEO, TechCorp",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80",
  },
  {
    quote: "Delivered beyond expectations. The custom CRM they built became our competitive advantage in the market.",
    author: "Emily Watson",
    title: "VP Operations, GlobalSync",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80",
  },
];

export const serviceDetails: Record<string, {
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  workflow: { title: string; desc: string }[];
  visualType: 'code' | 'dashboard' | 'flow' | 'mobile';
}> = {
  "ai-automation": {
    title: "AI & Business Automation",
    subtitle: "Replace repetitive tasks with intelligent systems.",
    description: "We build autonomous agents and workflows that handle your operations 24/7. From customer support bots to complex data processing pipelines, our AI solutions reduce costs and eliminate human error.",
    features: [
      "24/7 Autonomous Operations",
      "Calculated ROI & Cost Reduction",
      "Seamless API Integrations",
      "Custom LLM Fine-tuning"
    ],
    workflow: [
      { title: "Audit", desc: "We map your current manual processes." },
      { title: "Design", desc: "Architecting the AI agent workflow." },
      { title: "Deploy", desc: "Integration with your existing tools." },
      { title: "Optimize", desc: "Continuous improvement based on data." }
    ],
    visualType: 'flow'
  },
  "software-dev": {
    title: "Custom Software Development",
    subtitle: "Robust, scalable systems built for the enterprise.",
    description: "We engineer high-performance backend systems and web applications using modern technologies like Rust, Go, and TypeScript. Our focus is on reliability, security, and speed.",
    features: [
      "Microservices Architecture",
      "High-Performance Rust/Go Backends",
      "Real-time Data Processing",
      "Bank-Grade Security"
    ],
    workflow: [
      { title: "Specs", desc: "Defining technical requirements." },
      { title: "Build", desc: "Agile development sprints." },
      { title: "Test", desc: "Rigorous QA and load testing." },
      { title: "Scale", desc: "Deployment to cloud infrastructure." }
    ],
    visualType: 'code'
  },
  "ui-ux-design": {
    title: "Premium UI/UX Design",
    subtitle: "Digital products that feel expensive and work intuitively.",
    description: "We don't just make things look good; we design user journeys that convert. Our aesthetics are clean, modern, and purposeful, focusing on usability and brand authority.",
    features: [
      "User Research & Wireframing",
      "Interactive Prototyping",
      "Design Systems",
      "Micro-animations & Interactions"
    ],
    workflow: [
      { title: "Research", desc: "Understanding your user personas." },
      { title: "Wireframe", desc: "Structuring the information flow." },
      { title: "Design", desc: "High-fidelity UI with motion." },
      { title: "Handoff", desc: "Pixel-perfect specs for developers." }
    ],
    visualType: 'mobile'
  },
  "crm-systems": {
    title: "CRM & Enterprise Systems",
    subtitle: "Centralize your customer data and sales pipelines.",
    description: "Custom CRM solutions tailored to your unique sales process. stop wrestling with generic tools; get a system that fits your business like a glove.",
    features: [
      "Custom Pipeline Management",
      "Automated Lead Scoring",
      "Integration with Email/VoIP",
      "Detailed Analytics Dashboards"
    ],
    workflow: [
      { title: "Map", desc: "Analyzing your sales funnel." },
      { title: "Build", desc: "Customizing data fields and views." },
      { title: "Migrate", desc: "Importing your legacy data safely." },
      { title: "Train", desc: "Onboarding your team." }
    ],
    visualType: 'dashboard'
  }
};
