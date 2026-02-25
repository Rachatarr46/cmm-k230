export interface QuickStartStep {
  step: number;
  title: string;
  description: string;
  link: string;
  icon: string;
}

export const quickStartSteps: QuickStartStep[] = [
  {
    step: 1,
    title: "Learn Python Basics",
    description: "Master Python fundamentals for K230 programming and AI development",
    link: "/python-basics",
    icon: "📚",
  },
  {
    step: 2,
    title: "Understand GPIO",
    description: "Learn to control hardware components, LEDs, sensors, and peripherals",
    link: "/gpio-introduction",
    icon: "🔌",
  },
  {
    step: 3,
    title: "Explore Specifications",
    description: "Understand board capabilities, limits, and technical specifications",
    link: "/specs",
    icon: "📋",
  },
  {
    step: 4,
    title: "Build Your First Project",
    description: "Combine knowledge to create real AI-powered projects",
    link: "/gpio-introduction",
    icon: "🚀",
  },
];
