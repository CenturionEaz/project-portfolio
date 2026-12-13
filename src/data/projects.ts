export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  demoUrl: string;
  githubUrl: string;
  technologies: string[];
  category: 'frontend' | 'ml' | 'ai';
}

export const projects: Project[] = [
  {
    id: 1,
    title: 'Visual Cue Response System',
    description: 'Automates system input based on real-time screen analysis and predefined pixel-based visual conditions.',
    image: 'https://pplx-res.cloudinary.com/image/upload/v1747062789/gpt4o_images/crmsyh4uk2rtprhjcqbv.png',
    demoUrl: 'https://example.com',
    githubUrl: '#',
    technologies: ['Python', 'YOLO', 'Pandas', 'Numpy', 'OpenCV'],
    category: 'ml',
  },
  {
    id: 2,
    title: 'Named Entity Recognition',
    description: 'Deep learning-based NER system that identifies and classifies named entities (person names, organizations, locations) in text using state-of-the-art transformer models.',
    image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    demoUrl: 'https://example.com',
    githubUrl: 'https://colab.research.google.com/drive/1oDbZPm1uaFPNywd0CAkFxaifuEwoiDw5?usp=sharing',
    technologies: ['PyTorch', 'Transformers', 'CNN', 'spaCy','LSTM'],
    category: 'ai',
  },
  {
    id: 3,
    title: 'PlanEase — Your Gateway to Dining and Destinations',
    description: 'Effortlessly plan your journey or dining experience — explore destinations, book stays, or reserve the perfect table, all in one place.',
    image: 'https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    demoUrl: 'https://example.com',
    githubUrl: 'https://github.com',
    technologies: ['React', 'Next.js', 'Tailwind CSS', 'Framer Motion'],
    category: 'frontend',
  },
  {
    id: 4,
    title: 'Breast Cancer Detection',
    description: 'A machine learning model that classifies breast tumors as benign or malignant using diagnostic features and supervised learning algorithms.',
    image: 'https://pplx-res.cloudinary.com/image/upload/v1747323791/gpt4o_images/teasbhgewnkn6ndmzpuv.png',
    demoUrl: 'https://example.com',
    githubUrl: 'https://github.com/CenturionEaz/Breast-Cancer-Detection-ML',
    technologies: ['Scikit-learn', 'Logistic Regression', 'Pandas', 'Matplotlib'],
    category: 'ml',
  },
  {
    id: 5,
    title: 'Foggy Image Enhancement',
    description: 'AI-powered system that enhances visibility in foggy images and videos using deep learning-based image processing techniques.',
    image: 'https://images.pexels.com/photos/167699/pexels-photo-167699.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    demoUrl: 'https://example.com',
    githubUrl: 'https://github.com',
    technologies: ['PyTorch', 'GANs', 'OpenCV', 'CUDA'],
    category: 'ai',
  },
  {
    id: 6,
    title: 'Real-time Chat-Bot Application',
    description: 'An Chat-Bot application, answering the question using Google gemini Key.',
    image: 'https://images.pexels.com/photos/2882566/pexels-photo-2882566.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    demoUrl: 'https://example.com',
    githubUrl: 'https://github.com/CenturionEaz',
    technologies: ['React', 'Vite', 'Tailwind CSS', 'Gemini API'],
    category: 'frontend',
  }
];