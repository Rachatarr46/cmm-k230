export interface UseCase {
  title: string;
  description: string;
  image: string;
  link: string;
  gradient: string;
}

export const useCases: UseCase[] = [
  {
    title: "AI Robotics",
    description: "Build intelligent robots with real-time computer vision and object detection",
    image: "/robot-1.jpg",
    link: "/gpio-introduction",
    gradient: "from-orange-500 to-red-500",
  },
  {
    title: "Computer Vision",
    description: "Object detection, face recognition, and tracking powered by 6 TOPS AI",
    image: "/robot-2.jpg",
    link: "/specs",
    gradient: "from-purple-500 to-blue-500",
  },
  {
    title: "Smart Devices",
    description: "Edge AI devices for IoT applications with real-time inference",
    image: "/robot-3.jpg",
    link: "/python-basics",
    gradient: "from-cyan-500 to-green-500",
  },
];
