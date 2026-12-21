export type ProjectStatus = "completed" | "in-progress" | "prototype";

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  slug: string;
  image: string;
  badge: string;
  title: string;
  summary: string;
  description: string;
  status: ProjectStatus;
  technologies: string[];
  metrics?: ProjectMetric[];
  github?: string;
  demo?: string;
  report?: string;
}

export const projects: Project[] = [
  {
    slug: "saferent",
    image: "/projects/covers/saferent-studio.webp",
    badge: "Rental Safety",
    title: "SafeRent",
    summary: "Rental property hazard reporting",
    description:
      "Tenants can check nearby properties for reported hazards. I built the safety scoring, evidence uploads, and dispute workflow for landlords and inspectors.",
    status: "in-progress",
    technologies: ["Django REST Framework", "PostgreSQL", "React", "Docker"],
    github: "https://github.com/thexcomrade/saferent",
  },
  {
    slug: "trip-geni",
    image: "/projects/covers/tripgenius-studio.webp",
    badge: "Generative AI & RAG",
    title: "Trip Geni",
    summary: "AI-Powered Full-Stack Travel Planning Platform",
    description:
      "An AI-powered travel planning platform that generates personalized itineraries, destination insights, and budget breakdowns using Gemini and Tourism RAG.",
    status: "completed",
    technologies: [
      "Next.js",
      "FastAPI",
      "Gemini 2.5 Flash",
      "Tourism RAG",
      "TypeScript",
    ],
    metrics: [
      { label: "Knowledge Base", value: "100+ Destinations" },
      { label: "Architecture", value: "Full-Stack RAG" },
    ],
    github: "https://github.com/thexcomrade/tripgeni",
    demo: "https://tripgenius-kohl.vercel.app/",
  },
  {
    slug: "deepfake-detection",
    image: "/projects/covers/deepfake-studio.webp",
    badge: "Computer Vision & ML",
    title: "Deepfake Face Detection System",
    summary: "High-Precision Facial Manipulation Classifier",
    description:
      "A computer vision application that analyzes facial images to identify potential deepfakes using machine learning and image-processing techniques.",
    status: "completed",
    technologies: [
      "Python",
      "OpenCV",
      "Scikit-Learn",
      "Linear SVC",
      "Flask",
    ],
    metrics: [
      { label: "Evaluation Acc", value: "93.40%" },
      { label: "CPU Latency", value: "7.63ms" },
    ],
    github: "https://github.com/thexcomrade/DEEP-FAKE-FACE-DETECTION",
    demo: "https://deepfakefacedetection.vercel.app/",
  },
  {
    slug: "parallax",
    image: "/projects/covers/parallax-studio.webp",
    badge: "College Project",
    title: "PARALLAX",
    summary: "Audio-visual deepfake detection",
    description:
      "I built a pipeline that analyzes facial motion and speech across 16-frame video windows. I’m refining how it weighs audio and visual evidence to detect manipulated clips.",
    status: "completed",
    technologies: ["Python", "PyTorch", "ViT-B/16", "MFCC"],
    github: "https://github.com/thexcomrade/parallax",
  },
  {
    slug: "trustmile",
    image: "/projects/covers/trustmile-studio.webp",
    badge: "Research & Design",
    title: "TRUSTMILE",
    summary: "Freelance project risk research",
    description:
      "What makes a freelance project stall? I’m mapping how clients and freelancers agree on milestones, track deliverables, and spot early signs of delay.",
    status: "in-progress",
    technologies: ["Requirements analysis", "System design", "Risk modeling"],
    github: "https://github.com/thexcomrade/trustmile",
  },
  {
    slug: "nutriplan-ai",
    image: "/projects/covers/nutriplan-studio.webp",
    badge: "Healthcare & Nutrition AI",
    title: "Nutri Plan AI",
    summary: "AI-Powered Dietary Intelligence Prototype",
    description:
      "An AI-powered nutrition assistant prototype that provides personalized dietary plans and health recommendations using machine learning.",
    status: "prototype",
    technologies: [
      "Python",
      "FastAPI",
      "Scikit-Learn",
      "REST APIs",
    ],
    metrics: [
      { label: "Status", value: "AI Prototype" },
      { label: "Design", value: "Modular APIs" },
    ],
    github: "https://github.com/thexcomrade/NutriPlan-AI",
  },
  {
    slug: "smart-obstacle-robot",
    image: "/projects/covers/robot-studio.webp",
    badge: "Robotics & Embedded",
    title: "Bluetooth Obstacle Avoidance Robot",
    summary: "Autonomous 4-Wheel Microcontroller Mobile Robot",
    description:
      "An autonomous four-wheel robotic vehicle featuring ultrasonic distance sensing, micro-servo scanning, and Bluetooth remote navigation.",
    status: "completed",
    technologies: [
      "Arduino",
      "C++",
      "Ultrasonic Sensor",
      "HC-05 Bluetooth",
      "L293D",
    ],
    metrics: [
      { label: "Platform", value: "Arduino 4-Wheel" },
      { label: "Navigation", value: "Dual Autonomous" },
    ],
    github: "https://github.com/thexcomrade/smart-obstacle-avoiding-robot",
  },
  {
    slug: "frobo-companion",
    image: "/projects/covers/frobo-studio.webp",
    badge: "Hardware & Robotics",
    title: "FROBO Companion Robot",
    summary: "Interactive Desktop Companion Prototype",
    description:
      "An interactive desktop companion robot prototype combining microcontroller hardware, animated OLED emotional expressions, and touch sensing.",
    status: "prototype",
    technologies: [
      "ESP32",
      "Arduino C++",
      "OLED Display",
      "Capacitive Touch",
    ],
    metrics: [
      { label: "Display", value: "OLED Animation" },
      { label: "Control", value: "Capacitive Touch" },
    ],
    github: "https://github.com/thexcomrade/FROBO",
  },
  {
    slug: "love-chronicles",
    image: "/projects/covers/lovechronicles-studio.webp",
    badge: "Interactive Web",
    title: "Love Chronicles",
    summary: "Dynamic Storytelling & Animated Web Experience",
    description:
      "A responsive digital storytelling web experience featuring fluid interactive animations, dynamic timelines, and multimedia memory galleries.",
    status: "completed",
    technologies: [
      "JavaScript",
      "HTML5",
      "CSS3",
      "Flask",
    ],
    metrics: [
      { label: "Core", value: "Vanilla JS" },
      { label: "Interaction", value: "Fluid Motion" },
    ],
    github: "https://github.com/thexcomrade/Love-Chronicles",
  },
];
