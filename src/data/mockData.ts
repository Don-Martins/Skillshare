export interface Project {
  id: string;
  title: string;
  category: string;
  image: string;
  author: string;
  description: string;
  tags: string[];
  views: string;
  likes: string;
}

export const projects: Project[] = [
  {
    id: "1",
    title: "Neural Interface Design",
    category: "UI/UX Design",
    image: "https://picsum.photos/seed/neural/1200/800",
    author: "Alex Rivers",
    description: "A comprehensive study on brain-computer interface aesthetics and usability. This project explores how we can visualize neural data in a way that is both beautiful and functional for medical professionals.",
    tags: ["Design", "AI", "Medical"],
    views: "1.2k",
    likes: "450",
  },
  {
    id: "2",
    title: "EcoTrack Mobile App",
    category: "Development",
    image: "https://picsum.photos/seed/eco/1200/800",
    author: "Sarah Chen",
    description: "EcoTrack is a mobile application designed to help users track their carbon footprint in real-time. It uses machine learning to categorize purchases and suggest sustainable alternatives.",
    tags: ["Mobile", "Sustainability", "React Native"],
    views: "890",
    likes: "310",
  },
  {
    id: "3",
    title: "Abstract Motion Graphics",
    category: "Motion",
    image: "https://picsum.photos/seed/motion/1200/800",
    author: "Marcus Bell",
    description: "A series of abstract motion pieces exploring the relationship between sound and visual geometry. Each piece is procedurally generated and reacts to ambient frequencies.",
    tags: ["Motion", "Art", "Procedural"],
    views: "2.5k",
    likes: "1.1k",
  },
  {
    id: "4",
    title: "Smart City Infrastructure",
    category: "Architecture",
    image: "https://picsum.photos/seed/city/1200/800",
    author: "Elena Petrova",
    description: "A conceptual framework for future urban environments, focusing on modular housing and integrated green spaces. The design prioritizes community interaction and resource efficiency.",
    tags: ["Architecture", "Urban", "Future"],
    views: "1.5k",
    likes: "620",
  },
  {
    id: "5",
    title: "Quantum Computing Dashboard",
    category: "UI/UX Design",
    image: "https://picsum.photos/seed/quantum/1200/800",
    author: "David Kim",
    description: "Visualizing the complex state of quantum bits is a challenge. This dashboard provides a clear, intuitive interface for researchers to monitor and manipulate quantum experiments.",
    tags: ["Quantum", "Data Viz", "Design"],
    views: "3.1k",
    likes: "980",
  },
  {
    id: "6",
    title: "Autonomous Drone System",
    category: "Engineering",
    image: "https://picsum.photos/seed/drone/1200/800",
    author: "James Wilson",
    description: "A custom-built drone system capable of fully autonomous navigation in dense forest environments. It uses LiDAR and computer vision to map its surroundings in real-time.",
    tags: ["Robotics", "AI", "Engineering"],
    views: "4.2k",
    likes: "1.5k",
  },
];
