// Edit this file to personalise the whole website. Keep project descriptions factual.
export const portfolio = {
  name: 'Rehman',
  initials: 'R.',
  role: 'Developer · Frontend & Data Science',
  location: 'Pakistan',
  email: 'ar4943098@gmail.com',
  availability: 'Open to learning, collaboration & opportunities',
  hero: {
    lineOne: 'I build thoughtful',
    lineTwo: 'digital experiences.',
    description:
      'I enjoy turning ideas into useful products — from clean web interfaces to practical experiments with data and machine learning.',
  },
  about: [
    'I’m an aspiring developer interested in the details that make software useful: clear interfaces, dependable functionality, and thoughtful problem-solving.',
    'Alongside my data science coursework, I’ve been learning frontend development with JavaScript and React, as well as Python, NumPy, Pandas, machine learning fundamentals, and computer vision. I learn by building, testing, and improving practical projects.',
  ],
  social: {
    github: "https:/github.com/abdulrehman2008",
    linkedin: '',
    // Add a live website or remove the link by leaving the value empty.
    website: 'https://my-portfolio-rehman.vercel.app/',
  },
  focus: [
    { label: 'Frontend', items: ['JavaScript', 'React', 'HTML & CSS', 'Tailwind CSS'] },
    { label: 'Python & data', items: ['Python', 'NumPy', 'Pandas', 'Jupyter'] },
    { label: 'Machine learning', items: ['Machine learning fundamentals', 'YOLO fine-tuning', 'Computer vision'] },
    { label: 'Tools', items: ['Git & GitHub', 'VS Code', 'REST APIs', 'FastAPI — learning'] },
  ],
  projects: [
    {
      number: '01',
      title: 'Currency Converter',
      category: 'FRONTEND · API INTEGRATION',
      description:
        'A React-based currency conversion project built to practise working with APIs, handling user input, and presenting changing data in a clear interface.',
      stack: ['React', 'JavaScript', 'REST API', 'CSS'],
      kind: 'currency',
      status: 'Personal project',
      live: '',
      source: '',
    },
    {
      number: '02',
      title: 'Food by Rehman',
      category: 'WEB DEVELOPMENT',
      description:
        'A small web project made with vanilla JavaScript. A place to practise structuring a frontend, presenting content, and building interactions without a framework.',
      stack: ['HTML', 'CSS', 'JavaScript'],
      kind: 'food',
      status: 'Personal project',
      live: 'https://foodbyrehman.netlify.app/',
      source: '',
    },
    {
      number: '03',
      title: 'YOLO Face Detection',
      category: 'COMPUTER VISION · EXPERIMENT',
      description:
        'A learning experiment involving fine-tuning a YOLO model for face detection, exploring the computer-vision workflow and model behaviour.',
      stack: ['Python', 'YOLO', 'Computer Vision'],
      kind: 'vision',
      status: 'Learning project',
      live: '',
      source: '',
    },
    {
      number: '04',
      title: 'Document Fraud Detection',
      category: 'IDEA · IN DEVELOPMENT',
      description:
        'An exploration of a tool that could flag suspicious document edits and inconsistencies while preserving the original document for review.',
      stack: ['Python', 'Machine Learning', 'Document Analysis'],
      kind: 'document',
      status: 'Concept',
      live: '',
      source: '',
    },
  ],
}
