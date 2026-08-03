
import {
  Palette,
  Code2,
  Bot,
  BarChart3,
  Phone,
  Brain,
  Globe,
  Zap,
  Database,
  Cloud,
  PenTool,
  MessageSquare,
  MapPin,
} from "lucide-react";

export const companyInfo = {
  name: "Parionyx Tech Solutions",
  tagline: "Automate Tomorrow, Today",
  email: "parionyx@gmail.com",
  location: "Sector 48, Gurugram, Haryana, India",
  socials: {
    twitter: "https://twitter.com/parionyx",
    linkedin: "https://www.linkedin.com/company/parionyx-tech-solutions",
    github: "https://github.com/parionyx",
  }
};


export const services = [
  {
    title: "Website Development",
    description: "High-performance business websites built for speed and SEO.",
    Icon: Globe,
  },
  {
    title: "Landing Page Development",
    description: "Conversion-optimized landing pages that turn clicks into leads.",
    Icon: Zap,
  },
  {
    title: "Branding",
    description: "Premium logo design and brand identities that establish authority.",
    Icon: Palette,
  },
  {
    title: "Google Business Profile",
    description: "Local SEO and profile optimization to dominate local search.",
    Icon: MapPin,
  },
  {
    title: "AI Automation",
    description: "Autonomous agents and n8n workflows that run your business 24/7.",
    Icon: Bot,
  },
  {
    title: "WhatsApp Automation",
    description: "Automated customer support and marketing directly on WhatsApp.",
    Icon: MessageSquare,
  },
  {
    title: "Custom CRM Development",
    description: "Tailor-made CRMs and enterprise software that fit your exact workflow.",
    Icon: Database,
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
    description: "Reach your audience at scale with targeted bulk SMS and WhatsApp campaigns.",
    Icon: MessageSquare,
  },
  {
    title: "Branding & Design",
    description: "Craft compelling brand identities and visual systems that stand out.",
    Icon: PenTool,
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
  "website-development": {
    title: "Website Development",
    subtitle: "High-performance websites that drive revenue.",
    description: "We engineer modern, fast, and SEO-optimized business websites using technologies like React and Next.js. Stop losing customers to slow, outdated WordPress sites.",
    features: [
      "Custom UI/UX Design",
      "Sub-second Load Times",
      "Technical SEO Built-in",
      "Mobile-First Responsive"
    ],
    workflow: [
      { title: "Strategy", desc: "Mapping user journeys and SEO targets." },
      { title: "Design", desc: "Creating high-fidelity Figma prototypes." },
      { title: "Develop", desc: "Writing clean, modular code." },
      { title: "Launch", desc: "Deploying to edge networks." }
    ],
    visualType: 'code'
  },
  "landing-page-development": {
    title: "Landing Page Development",
    subtitle: "Turn ad spend into actual customers.",
    description: "Laser-focused landing pages designed for one thing: conversion. We use data-driven psychology, A/B testing principles, and lightning-fast code to maximize your ROI.",
    features: [
      "Conversion Rate Optimization (CRO)",
      "A/B Testing Ready",
      "Integrated Lead Capture Forms",
      "Analytics & Tracking Setup"
    ],
    workflow: [
      { title: "Copywriting", desc: "Crafting compelling headlines and CTAs." },
      { title: "Design", desc: "Structuring the page for maximum trust." },
      { title: "Build", desc: "Developing the page for speed." },
      { title: "Test", desc: "Ensuring perfect tracking." }
    ],
    visualType: 'mobile'
  },
  "branding": {
    title: "Branding & Identity",
    subtitle: "Look like the market leader you are.",
    description: "We craft premium brand identities that establish immediate trust. From logos to complete design systems, we ensure your business looks professional across all touchpoints.",
    features: [
      "Logo & Identity Design",
      "Brand Guidelines & Typography",
      "Social Media Creatives",
      "Marketing Collateral"
    ],
    workflow: [
      { title: "Discovery", desc: "Understanding your brand values." },
      { title: "Concepts", desc: "Exploring visual directions." },
      { title: "Refinement", desc: "Perfecting the chosen identity." },
      { title: "Guidelines", desc: "Delivering a comprehensive brand book." }
    ],
    visualType: 'mobile'
  },
  "google-business-profile": {
    title: "Google Business Profile",
    subtitle: "Dominate local search in your city.",
    description: "If you aren't in the top 3 on Google Maps, you're losing money. We optimize and manage your Google Business Profile to drive consistent, high-intent local traffic to your door.",
    features: [
      "Profile Setup & Verification",
      "Keyword Optimization",
      "Weekly Posts & Updates",
      "Review Management Strategy"
    ],
    workflow: [
      { title: "Audit", desc: "Analyzing current local presence." },
      { title: "Optimize", desc: "Updating all profile data and keywords." },
      { title: "Publish", desc: "Posting photos, offers, and updates." },
      { title: "Monitor", desc: "Tracking calls and direction requests." }
    ],
    visualType: 'dashboard'
  },
  "ai-automation": {
    title: "AI Automation",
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
  "whatsapp-automation": {
    title: "WhatsApp Automation",
    subtitle: "Engage customers where they already are.",
    description: "Automate your customer support, sales, and marketing directly on WhatsApp. We build intelligent flows that qualify leads, answer FAQs, and drive sales automatically.",
    features: [
      "Automated Lead Qualification",
      "24/7 Customer Support",
      "Broadcast Marketing Campaigns",
      "CRM Integration"
    ],
    workflow: [
      { title: "Mapping", desc: "Designing conversation flows." },
      { title: "Setup", desc: "Configuring the WhatsApp Business API." },
      { title: "Integration", desc: "Connecting to your CRM or database." },
      { title: "Launch", desc: "Testing and deploying the bot." }
    ],
    visualType: 'flow'
  },
  "custom-crm": {
    title: "Custom CRM Development",
    subtitle: "Centralize your customer data and sales pipelines.",
    description: "Stop wrestling with generic tools like Salesforce or Zoho. We build custom CRM solutions tailored to your unique sales process, integrating perfectly with how your team actually works.",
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
