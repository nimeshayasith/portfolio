require('dotenv').config();
const connectDB = require('../config/db');
const User = require('../models/User');
const Category = require('../models/Category');
const SubCategory = require('../models/SubCategory');
const Experience = require('../models/Experience');
const Project = require('../models/Project');

const seed = async () => {
  await connectDB();

  // Clean
  await User.deleteMany();
  await Category.deleteMany();
  await SubCategory.deleteMany();
  await Experience.deleteMany();
  await Project.deleteMany();

  // Admin user
  await User.create({
    email: process.env.ADMIN_EMAIL,
    password: process.env.ADMIN_PASSWORD,
  });

  // Categories
  const softwareEng = await Category.create({ name: 'Software Engineering', slug: 'software-engineering', order: 1 });
  const devops = await Category.create({ name: 'DevOps', slug: 'devops', order: 2 });

  // Subcategories
  const infosec = await SubCategory.create({ name: 'Information Security', slug: 'information-security', category: softwareEng._id });
  const aiml = await SubCategory.create({ name: 'AI/ML', slug: 'ai-ml', category: softwareEng._id });
  const blockchain = await SubCategory.create({ name: 'Blockchain', slug: 'blockchain', category: softwareEng._id });
  const mlops = await SubCategory.create({ name: 'MLOps', slug: 'mlops', category: devops._id });
  const aiops = await SubCategory.create({ name: 'AIOps', slug: 'aiops', category: devops._id });
  const cloud = await SubCategory.create({ name: 'Cloud', slug: 'cloud', category: devops._id });
  const cloudSec = await SubCategory.create({ name: 'Cloud Security', slug: 'cloud-security', category: devops._id });

  // Projects
  await Project.insertMany([
    {
      title: 'Calm Mind',
      description: 'A mental wellness app with guided meditation, mood tracking, and personalized insights.',
      techStack: ['React Native', 'Node.js', 'MongoDB', 'TensorFlow.js'],
      category: softwareEng._id,
      subCategory: aiml._id,
      featured: true,
      githubUrl: 'https://github.com/nimeshayasith/calm-mind',
    },
    {
      title: 'AntiSleep System',
      description: 'Real-time drowsiness detection system using computer vision and alerts for drivers.',
      techStack: ['Python', 'OpenCV', 'MediaPipe', 'FastAPI', 'Docker'],
      category: softwareEng._id,
      subCategory: aiml._id,
      featured: true,
      githubUrl: 'https://github.com/nimeshayasith/antisleep',
    },
    {
      title: 'Finance Tracker',
      description: 'Full-stack personal finance management app with analytics and budget planning.',
      techStack: ['React', 'Express', 'MongoDB', 'Chart.js'],
      category: softwareEng._id,
      subCategory: aiml._id,
      githubUrl: 'https://github.com/nimeshayasith/finance-tracker',
    },
    {
      title: 'Student System',
      description: 'Comprehensive student management system with attendance, grades, and reporting.',
      techStack: ['Java', 'Spring Boot', 'MySQL', 'Thymeleaf'],
      category: softwareEng._id,
      subCategory: infosec._id,
      githubUrl: 'https://github.com/nimeshayasith/student-system',
    },
    {
      title: 'IPL ML Project',
      description: 'Machine learning pipeline predicting IPL match outcomes using historical data.',
      techStack: ['Python', 'Scikit-learn', 'Pandas', 'MLflow', 'Docker'],
      category: devops._id,
      subCategory: mlops._id,
      featured: true,
      githubUrl: 'https://github.com/nimeshayasith/ipl-ml',
    },
    {
      title: 'Quiz App',
      description: 'Real-time multiplayer quiz application with leaderboards and category filtering.',
      techStack: ['React', 'Socket.io', 'Node.js', 'Redis'],
      category: softwareEng._id,
      subCategory: aiml._id,
      githubUrl: 'https://github.com/nimeshayasith/quiz-app',
    },
  ]);

  // Experiences
  await Experience.insertMany([
    {
      company: 'Boffo System Labs',
      role: 'Software Engineering Intern',
      type: 'internship',
      startDate: new Date('2024-06-01'),
      endDate: new Date('2024-09-30'),
      current: false,
      description: 'Worked on backend microservices and API development for enterprise clients.',
      achievements: [
        'Built 3 RESTful APIs serving 10k+ requests/day',
        'Reduced API response time by 40% with Redis caching',
        'Implemented CI/CD pipeline using GitHub Actions',
      ],
      techStack: ['Node.js', 'Express', 'MongoDB', 'Redis', 'Docker', 'GitHub Actions'],
      order: 1,
    },
    {
      company: 'DevOps Micro Internship',
      role: 'DevOps Engineer Intern',
      type: 'internship',
      startDate: new Date('2024-01-01'),
      endDate: new Date('2024-03-31'),
      current: false,
      description: 'Focused on containerization, CI/CD automation, and cloud infrastructure.',
      achievements: [
        'Containerized 5 legacy apps using Docker',
        'Set up Kubernetes cluster on AWS EKS',
        'Reduced deployment time by 60%',
      ],
      techStack: ['Docker', 'Kubernetes', 'AWS', 'Terraform', 'Jenkins', 'Prometheus'],
      order: 2,
    },
  ]);

  console.log('✅ Seed data inserted successfully');
  process.exit(0);
};

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
