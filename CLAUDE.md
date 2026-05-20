# 🚀 NIMESHA YASITH — FULL-STACK DEVELOPER PORTFOLIO
## Complete Build Guide for Claude Code

> **Instructions for Claude Code**: Read this entire file before starting. Follow every phase in order. Do not skip steps. Each phase builds on the previous one.

---

## 📋 TABLE OF CONTENTS

1. [Project Overview](#project-overview)
2. [Folder Structure](#folder-structure)
3. [Phase 1: Project Initialization](#phase-1-project-initialization)
4. [Phase 2: Backend Setup](#phase-2-backend-setup)
5. [Phase 3: Frontend Setup](#phase-3-frontend-setup)
6. [Phase 4: Design System](#phase-4-design-system)
7. [Phase 5: Frontend Components](#phase-5-frontend-components)
8. [Phase 6: Admin Panel](#phase-6-admin-panel)
9. [Phase 7: Cloudinary Integration](#phase-7-cloudinary-integration)
10. [Phase 8: Docker & DevOps](#phase-8-docker--devops)
11. [Phase 9: Deployment on Render](#phase-9-deployment-on-render)
12. [Environment Variables](#environment-variables)
13. [Real Data Seed](#real-data-seed)

---

## 🎯 PROJECT OVERVIEW

**Owner:** Nimesha Yasith  
**Role:** Computer Engineering Student | Backend & DevOps Enthusiast  
**Stack:** React + Vite · Node.js/Express · MongoDB · Cloudinary · JWT  
**Design:** Dark glassmorphism · Indigo (#6366f1) + Green (#22c55e) · Framer Motion  

---

## 📁 FOLDER STRUCTURE

Generate this exact structure at the start:

```
portfolio/
├── CLAUDE.md
├── docker-compose.yml
├── .gitignore
│
├── backend/
│   ├── Dockerfile
│   ├── package.json
│   ├── .env.example
│   ├── server.js
│   ├── config/
│   │   ├── db.js
│   │   └── cloudinary.js
│   ├── middleware/
│   │   ├── auth.js
│   │   ├── errorHandler.js
│   │   └── logger.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Category.js
│   │   ├── SubCategory.js
│   │   ├── Project.js
│   │   ├── Experience.js
│   │   └── Certification.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── categoryController.js
│   │   ├── subCategoryController.js
│   │   ├── projectController.js
│   │   ├── experienceController.js
│   │   └── certificationController.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── categories.js
│   │   ├── subCategories.js
│   │   ├── projects.js
│   │   ├── experiences.js
│   │   └── certifications.js
│   └── utils/
│       ├── cloudinaryUpload.js
│       └── seedData.js
│
└── frontend/
    ├── Dockerfile
    ├── package.json
    ├── vite.config.js
    ├── tailwind.config.js
    ├── postcss.config.js
    ├── index.html
    ├── .env.example
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── index.css
        ├── assets/
        ├── components/
        │   ├── layout/
        │   │   ├── Navbar.jsx
        │   │   └── Footer.jsx
        │   ├── ui/
        │   │   ├── GlassCard.jsx
        │   │   ├── GradientText.jsx
        │   │   ├── SkeletonLoader.jsx
        │   │   ├── AnimatedCounter.jsx
        │   │   ├── TechBadge.jsx
        │   │   └── ParticleBackground.jsx
        │   └── sections/
        │       ├── Hero.jsx
        │       ├── About.jsx
        │       ├── Skills.jsx
        │       ├── Projects.jsx
        │       ├── Experience.jsx
        │       ├── Certifications.jsx
        │       ├── Blogs.jsx
        │       └── Contact.jsx
        ├── pages/
        │   ├── Home.jsx
        │   ├── admin/
        │   │   ├── AdminLogin.jsx
        │   │   ├── AdminLayout.jsx
        │   │   ├── Dashboard.jsx
        │   │   ├── ManageProjects.jsx
        │   │   ├── ManageCategories.jsx
        │   │   ├── ManageExperiences.jsx
        │   │   └── ManageCertifications.jsx
        ├── hooks/
        │   ├── useScrollReveal.js
        │   └── useAuth.js
        ├── store/
        │   └── authStore.js
        ├── services/
        │   └── api.js
        └── utils/
            └── constants.js
```

---

## PHASE 1: PROJECT INITIALIZATION

### Step 1.1 — Create root workspace

```bash
mkdir portfolio && cd portfolio
git init
```

### Step 1.2 — Create root `.gitignore`

```
node_modules/
.env
dist/
.DS_Store
*.log
```

### Step 1.3 — Create root `docker-compose.yml`

```yaml
version: '3.8'
services:
  backend:
    build: ./backend
    ports:
      - "5000:5000"
    env_file: ./backend/.env
    depends_on:
      - mongo
    volumes:
      - ./backend:/app
      - /app/node_modules

  frontend:
    build: ./frontend
    ports:
      - "5173:80"
    env_file: ./frontend/.env
    depends_on:
      - backend

  mongo:
    image: mongo:7
    ports:
      - "27017:27017"
    volumes:
      - mongo_data:/data/db

volumes:
  mongo_data:
```

---

## PHASE 2: BACKEND SETUP

### Step 2.1 — Initialize backend

```bash
cd backend
npm init -y
npm install express mongoose dotenv cors bcryptjs jsonwebtoken multer cloudinary multer-storage-cloudinary morgan helmet express-validator express-async-errors
npm install -D nodemon
```

### Step 2.2 — `backend/package.json` scripts

```json
{
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js",
    "seed": "node utils/seedData.js"
  }
}
```

### Step 2.3 — `backend/.env.example`

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/portfolio
JWT_SECRET=your_super_secret_jwt_key_change_this
JWT_EXPIRE=7d
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
ADMIN_EMAIL=nimeshayasith@gmail.com
ADMIN_PASSWORD=KumaYasi#724
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

### Step 2.4 — `backend/server.js`

```js
require('express-async-errors');
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const connectDB = require('./config/db');
const errorHandler = require('./middleware/errorHandler');
require('dotenv').config();

const app = express();

// Connect DB
connectDB();

// Middleware
app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));
app.use(express.json({ limit: '10mb' }));
app.use(morgan('dev'));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/categories', require('./routes/categories'));
app.use('/api/subcategories', require('./routes/subCategories'));
app.use('/api/projects', require('./routes/projects'));
app.use('/api/experiences', require('./routes/experiences'));
app.use('/api/certifications', require('./routes/certifications'));

// Health check
app.get('/api/health', (req, res) => res.json({ status: 'OK', timestamp: new Date() }));

// Error handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
```

### Step 2.5 — `backend/config/db.js`

```js
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (err) {
    console.error(`❌ DB Error: ${err.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
```

### Step 2.6 — `backend/config/cloudinary.js`

```js
const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const multer = require('multer');

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const storage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: 'portfolio',
    allowed_formats: ['jpg', 'jpeg', 'png', 'webp'],
    transformation: [{ quality: 'auto', fetch_format: 'auto' }],
  },
});

const upload = multer({ storage });

module.exports = { cloudinary, upload };
```

### Step 2.7 — MODELS

#### `backend/models/User.js`
```js
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const UserSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true, select: false },
}, { timestamps: true });

UserSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

UserSchema.methods.matchPassword = async function (entered) {
  return bcrypt.compare(entered, this.password);
};

module.exports = mongoose.model('User', UserSchema);
```

#### `backend/models/Category.js`
```js
const mongoose = require('mongoose');

const CategorySchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true, trim: true },
  slug: { type: String, required: true, unique: true, lowercase: true },
  icon: { type: String, default: '' },
  order: { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('Category', CategorySchema);
```

#### `backend/models/SubCategory.js`
```js
const mongoose = require('mongoose');

const SubCategorySchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  slug: { type: String, required: true, lowercase: true },
  category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
  order: { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('SubCategory', SubCategorySchema);
```

#### `backend/models/Project.js`
```js
const mongoose = require('mongoose');

const ProjectSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  longDescription: { type: String },
  image: { type: String, default: '' },
  imagePublicId: { type: String },
  techStack: [{ type: String }],
  githubUrl: { type: String },
  liveUrl: { type: String },
  category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
  subCategory: { type: mongoose.Schema.Types.ObjectId, ref: 'SubCategory' },
  featured: { type: Boolean, default: false },
  order: { type: Number, default: 0 },
  status: { type: String, enum: ['active', 'archived'], default: 'active' },
}, { timestamps: true });

module.exports = mongoose.model('Project', ProjectSchema);
```

#### `backend/models/Experience.js`
```js
const mongoose = require('mongoose');

const ExperienceSchema = new mongoose.Schema({
  company: { type: String, required: true },
  role: { type: String, required: true },
  type: { type: String, enum: ['full-time', 'internship', 'contract', 'freelance'], default: 'internship' },
  startDate: { type: Date, required: true },
  endDate: { type: Date },
  current: { type: Boolean, default: false },
  description: { type: String },
  achievements: [{ type: String }],
  techStack: [{ type: String }],
  logo: { type: String },
  order: { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('Experience', ExperienceSchema);
```

#### `backend/models/Certification.js`
```js
const mongoose = require('mongoose');

const CertificationSchema = new mongoose.Schema({
  title: { type: String, required: true },
  issuer: { type: String, required: true },
  date: { type: Date, required: true },
  credentialUrl: { type: String },
  image: { type: String },
  imagePublicId: { type: String },
  order: { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('Certification', CertificationSchema);
```

### Step 2.8 — MIDDLEWARE

#### `backend/middleware/auth.js`
```js
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
  let token;
  if (req.headers.authorization?.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }
  if (!token) return res.status(401).json({ success: false, message: 'Not authorized' });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id);
    next();
  } catch {
    res.status(401).json({ success: false, message: 'Token invalid' });
  }
};

module.exports = { protect };
```

#### `backend/middleware/errorHandler.js`
```js
const errorHandler = (err, req, res, next) => {
  console.error(err.stack);
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    success: false,
    message: err.message || 'Server Error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
};

module.exports = errorHandler;
```

### Step 2.9 — CONTROLLERS

#### `backend/controllers/authController.js`
```js
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const signToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRE });

exports.login = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password)
    return res.status(400).json({ success: false, message: 'Provide email and password' });

  const user = await User.findOne({ email }).select('+password');
  if (!user || !(await user.matchPassword(password)))
    return res.status(401).json({ success: false, message: 'Invalid credentials' });

  const token = signToken(user._id);
  res.json({ success: true, token, user: { id: user._id, email: user.email } });
};

exports.getMe = async (req, res) => {
  res.json({ success: true, user: req.user });
};
```

#### `backend/controllers/projectController.js`
```js
const Project = require('../models/Project');
const { cloudinary } = require('../config/cloudinary');

exports.getProjects = async (req, res) => {
  const { category, subCategory, featured, page = 1, limit = 12 } = req.query;
  const filter = { status: 'active' };
  if (category) filter.category = category;
  if (subCategory) filter.subCategory = subCategory;
  if (featured) filter.featured = featured === 'true';

  const total = await Project.countDocuments(filter);
  const projects = await Project.find(filter)
    .populate('category', 'name slug')
    .populate('subCategory', 'name slug')
    .sort({ order: 1, createdAt: -1 })
    .skip((page - 1) * limit)
    .limit(Number(limit));

  res.json({ success: true, total, page: Number(page), projects });
};

exports.getProject = async (req, res) => {
  const project = await Project.findById(req.params.id)
    .populate('category subCategory');
  if (!project) return res.status(404).json({ success: false, message: 'Not found' });
  res.json({ success: true, project });
};

exports.createProject = async (req, res) => {
  const project = await Project.create(req.body);
  res.status(201).json({ success: true, project });
};

exports.updateProject = async (req, res) => {
  const project = await Project.findByIdAndUpdate(req.params.id, req.body, {
    new: true, runValidators: true,
  });
  if (!project) return res.status(404).json({ success: false, message: 'Not found' });
  res.json({ success: true, project });
};

exports.deleteProject = async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project) return res.status(404).json({ success: false, message: 'Not found' });
  if (project.imagePublicId) await cloudinary.uploader.destroy(project.imagePublicId);
  await project.deleteOne();
  res.json({ success: true, message: 'Deleted' });
};

exports.uploadImage = async (req, res) => {
  if (!req.file) return res.status(400).json({ success: false, message: 'No file' });
  res.json({ success: true, url: req.file.path, publicId: req.file.filename });
};
```

> **NOTE**: Create similar CRUD controllers for: `categoryController.js`, `subCategoryController.js`, `experienceController.js`, `certificationController.js` — follow the same pattern as `projectController.js`.

### Step 2.10 — ROUTES

#### `backend/routes/auth.js`
```js
const router = require('express').Router();
const { login, getMe } = require('../controllers/authController');
const { protect } = require('../middleware/auth');

router.post('/login', login);
router.get('/me', protect, getMe);

module.exports = router;
```

#### `backend/routes/projects.js`
```js
const router = require('express').Router();
const ctrl = require('../controllers/projectController');
const { protect } = require('../middleware/auth');
const { upload } = require('../config/cloudinary');

router.get('/', ctrl.getProjects);
router.get('/:id', ctrl.getProject);
router.post('/', protect, ctrl.createProject);
router.put('/:id', protect, ctrl.updateProject);
router.delete('/:id', protect, ctrl.deleteProject);
router.post('/upload/image', protect, upload.single('image'), ctrl.uploadImage);

module.exports = router;
```

> **NOTE**: Create similar route files for categories, subcategories, experiences, certifications.

### Step 2.11 — SEED DATA

#### `backend/utils/seedData.js`
```js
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
```

### Step 2.12 — Backend `Dockerfile`

```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 5000
CMD ["node", "server.js"]
```

---

## PHASE 3: FRONTEND SETUP

### Step 3.1 — Initialize Vite + React

```bash
cd frontend
npm create vite@latest . -- --template react
npm install
npm install framer-motion axios react-router-dom react-hook-form zustand react-intersection-observer react-hot-toast lucide-react @tailwindcss/forms
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

### Step 3.2 — `frontend/vite.config.js`

```js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
    },
  },
});
```

### Step 3.3 — `frontend/.env.example`

```env
VITE_API_URL=http://localhost:5000/api
VITE_CLOUDINARY_CLOUD_NAME=your_cloud_name
```

### Step 3.4 — Frontend `Dockerfile`

```dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### Step 3.5 — `frontend/nginx.conf`

```nginx
server {
  listen 80;
  root /usr/share/nginx/html;
  index index.html;
  location / {
    try_files $uri $uri/ /index.html;
  }
  location /api {
    proxy_pass http://backend:5000;
  }
}
```

---

## PHASE 4: DESIGN SYSTEM

### Step 4.1 — `frontend/tailwind.config.js`

```js
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#6366f1',
          50: '#eef2ff',
          100: '#e0e7ff',
          400: '#818cf8',
          500: '#6366f1',
          600: '#4f46e5',
          700: '#4338ca',
        },
        accent: {
          DEFAULT: '#22c55e',
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
        },
      },
      fontFamily: {
        heading: ['Poppins', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      backdropBlur: {
        xs: '2px',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'gradient': 'gradient 8s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          from: { boxShadow: '0 0 20px #6366f1' },
          to: { boxShadow: '0 0 40px #6366f1, 0 0 80px #6366f1' },
        },
        gradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
      backgroundSize: {
        '300%': '300%',
      },
    },
  },
  plugins: [require('@tailwindcss/forms')],
};
```

### Step 4.2 — `frontend/src/index.css`

```css
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700;800&family=Inter:wght@300;400;500;600&display=swap');

@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --primary: #6366f1;
    --accent: #22c55e;
    --bg-dark: #0a0a0f;
    --bg-card: rgba(255, 255, 255, 0.03);
    --border-glass: rgba(255, 255, 255, 0.08);
  }

  * {
    scroll-behavior: smooth;
  }

  body {
    @apply bg-slate-950 text-slate-100 font-body;
    background: radial-gradient(ellipse at 20% 50%, rgba(99, 102, 241, 0.08) 0%, transparent 50%),
                radial-gradient(ellipse at 80% 20%, rgba(34, 197, 94, 0.05) 0%, transparent 50%),
                #0a0a0f;
  }

  ::selection {
    background: rgba(99, 102, 241, 0.4);
  }

  ::-webkit-scrollbar {
    width: 6px;
  }
  ::-webkit-scrollbar-track {
    background: #0a0a0f;
  }
  ::-webkit-scrollbar-thumb {
    background: #6366f1;
    border-radius: 3px;
  }
}

@layer components {
  .glass {
    @apply bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl;
  }

  .glass-hover {
    @apply hover:bg-white/10 hover:border-white/20 transition-all duration-300;
  }

  .gradient-text {
    @apply bg-gradient-to-r from-primary-400 via-purple-400 to-accent-400 bg-clip-text text-transparent;
  }

  .btn-primary {
    @apply px-6 py-3 bg-primary-500 hover:bg-primary-600 text-white font-semibold rounded-xl
           transition-all duration-300 hover:shadow-[0_0_20px_rgba(99,102,241,0.5)]
           active:scale-95;
  }

  .btn-outline {
    @apply px-6 py-3 border border-primary-500 text-primary-400 hover:bg-primary-500/10
           font-semibold rounded-xl transition-all duration-300 active:scale-95;
  }

  .section-padding {
    @apply py-20 px-4 md:px-8 lg:px-16 max-w-7xl mx-auto;
  }

  .section-title {
    @apply text-4xl md:text-5xl font-heading font-bold mb-4;
  }

  .badge {
    @apply inline-flex items-center px-3 py-1 text-xs font-medium rounded-full
           bg-primary-500/20 text-primary-300 border border-primary-500/30;
  }
}
```

---

## PHASE 5: FRONTEND COMPONENTS

### Step 5.1 — `frontend/src/services/api.js`

```js
import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 10000,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res.data,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/admin/login';
    }
    return Promise.reject(err.response?.data || err);
  }
);

export const projectsApi = {
  getAll: (params) => api.get('/projects', { params }),
  getOne: (id) => api.get(`/projects/${id}`),
  create: (data) => api.post('/projects', data),
  update: (id, data) => api.put(`/projects/${id}`, data),
  delete: (id) => api.delete(`/projects/${id}`),
  uploadImage: (formData) => api.post('/projects/upload/image', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
};

export const categoriesApi = {
  getAll: () => api.get('/categories'),
  create: (data) => api.post('/categories', data),
  update: (id, data) => api.put(`/categories/${id}`, data),
  delete: (id) => api.delete(`/categories/${id}`),
};

export const experiencesApi = {
  getAll: () => api.get('/experiences'),
  create: (data) => api.post('/experiences', data),
  update: (id, data) => api.put(`/experiences/${id}`, data),
  delete: (id) => api.delete(`/experiences/${id}`),
};

export const certificationsApi = {
  getAll: () => api.get('/certifications'),
  create: (data) => api.post('/certifications', data),
  update: (id, data) => api.put(`/certifications/${id}`, data),
  delete: (id) => api.delete(`/certifications/${id}`),
};

export const authApi = {
  login: (data) => api.post('/auth/login', data),
  me: () => api.get('/auth/me'),
};

export default api;
```

### Step 5.2 — `frontend/src/store/authStore.js`

```js
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { authApi } from '../services/api';

const useAuthStore = create(
  persist(
    (set) => ({
      token: null,
      user: null,
      isAuthenticated: false,

      login: async (email, password) => {
        const res = await authApi.login({ email, password });
        localStorage.setItem('token', res.token);
        set({ token: res.token, user: res.user, isAuthenticated: true });
        return res;
      },

      logout: () => {
        localStorage.removeItem('token');
        set({ token: null, user: null, isAuthenticated: false });
      },
    }),
    { name: 'auth-storage', partialize: (s) => ({ token: s.token, user: s.user, isAuthenticated: s.isAuthenticated }) }
  )
);

export default useAuthStore;
```

### Step 5.3 — `frontend/src/App.jsx`

```jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { lazy, Suspense } from 'react';

const Home = lazy(() => import('./pages/Home'));
const AdminLogin = lazy(() => import('./pages/admin/AdminLogin'));
const AdminLayout = lazy(() => import('./pages/admin/AdminLayout'));
const Dashboard = lazy(() => import('./pages/admin/Dashboard'));
const ManageProjects = lazy(() => import('./pages/admin/ManageProjects'));
const ManageCategories = lazy(() => import('./pages/admin/ManageCategories'));
const ManageExperiences = lazy(() => import('./pages/admin/ManageExperiences'));
const ManageCertifications = lazy(() => import('./pages/admin/ManageCertifications'));

const Spinner = () => (
  <div className="flex items-center justify-center h-screen bg-slate-950">
    <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
  </div>
);

export default function App() {
  return (
    <BrowserRouter>
      <Toaster position="top-right" toastOptions={{
        style: { background: '#1e1e2e', color: '#e2e8f0', border: '1px solid rgba(99,102,241,0.3)' },
      }} />
      <Suspense fallback={<Spinner />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="projects" element={<ManageProjects />} />
            <Route path="categories" element={<ManageCategories />} />
            <Route path="experiences" element={<ManageExperiences />} />
            <Route path="certifications" element={<ManageCertifications />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
```

### Step 5.4 — KEY UI COMPONENTS

#### `frontend/src/components/ui/GlassCard.jsx`
```jsx
import { motion } from 'framer-motion';

export default function GlassCard({ children, className = '', hover = true, ...props }) {
  return (
    <motion.div
      whileHover={hover ? { y: -4, scale: 1.01 } : {}}
      transition={{ type: 'spring', stiffness: 300 }}
      className={`glass ${hover ? 'glass-hover cursor-pointer' : ''} ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
}
```

#### `frontend/src/components/ui/GradientText.jsx`
```jsx
export default function GradientText({ children, className = '' }) {
  return (
    <span className={`gradient-text ${className}`}>
      {children}
    </span>
  );
}
```

#### `frontend/src/components/ui/AnimatedCounter.jsx`
```jsx
import { useEffect, useState, useRef } from 'react';
import { useInView } from 'react-intersection-observer';

export default function AnimatedCounter({ target, suffix = '', duration = 2000 }) {
  const [count, setCount] = useState(0);
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true });

  useEffect(() => {
    if (!inView) return;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
}
```

#### `frontend/src/components/ui/SkeletonLoader.jsx`
```jsx
export function SkeletonCard() {
  return (
    <div className="glass p-6 animate-pulse">
      <div className="w-full h-48 bg-white/5 rounded-xl mb-4" />
      <div className="h-5 bg-white/5 rounded w-3/4 mb-3" />
      <div className="h-4 bg-white/5 rounded w-full mb-2" />
      <div className="h-4 bg-white/5 rounded w-5/6" />
      <div className="flex gap-2 mt-4">
        {[1,2,3].map(i => <div key={i} className="h-6 w-16 bg-white/5 rounded-full" />)}
      </div>
    </div>
  );
}
```

#### `frontend/src/components/ui/TechBadge.jsx`
```jsx
const COLORS = {
  'React': 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30',
  'Node.js': 'bg-green-500/20 text-green-300 border-green-500/30',
  'Python': 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
  'Docker': 'bg-blue-500/20 text-blue-300 border-blue-500/30',
  'MongoDB': 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
  'AWS': 'bg-orange-500/20 text-orange-300 border-orange-500/30',
  'default': 'bg-primary-500/20 text-primary-300 border-primary-500/30',
};

export default function TechBadge({ tech }) {
  const color = COLORS[tech] || COLORS.default;
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${color}`}>
      {tech}
    </span>
  );
}
```

### Step 5.5 — NAVBAR

#### `frontend/src/components/layout/Navbar.jsx`

```jsx
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Menu, X, Terminal } from 'lucide-react';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, type: 'spring' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-slate-950/80 backdrop-blur-xl border-b border-white/5 shadow-lg shadow-black/20' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between h-16">
        {/* Logo */}
        <a href="#hero" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center group-hover:shadow-[0_0_15px_rgba(99,102,241,0.6)] transition-all duration-300">
            <Terminal className="w-4 h-4 text-white" />
          </div>
          <span className="font-heading font-bold text-lg gradient-text">NY</span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map(link => (
            <a
              key={link.label}
              href={link.href}
              className="px-4 py-2 text-sm text-slate-400 hover:text-white hover:bg-white/5 rounded-lg transition-all duration-200"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Admin Button */}
        <div className="flex items-center gap-3">
          <Link
            to="/admin/login"
            className="hidden md:block btn-outline text-sm py-2 px-4"
          >
            Admin
          </Link>
          <button
            className="md:hidden p-2 text-slate-400 hover:text-white"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-slate-950/95 backdrop-blur-xl border-b border-white/5 px-4 pb-4"
          >
            {NAV_LINKS.map(link => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block py-3 text-slate-400 hover:text-white border-b border-white/5 last:border-0"
              >
                {link.label}
              </a>
            ))}
            <Link to="/admin/login" className="block mt-3 btn-primary text-center text-sm">Admin</Link>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
```

### Step 5.6 — HERO SECTION

#### `frontend/src/components/sections/Hero.jsx`

```jsx
import { motion } from 'framer-motion';
import { Github, Linkedin, Youtube, Download, ArrowRight } from 'lucide-react';
import AnimatedCounter from '../ui/AnimatedCounter';
import GradientText from '../ui/GradientText';

const STATS = [
  { label: 'Projects', value: 15, suffix: '+' },
  { label: 'Technologies', value: 20, suffix: '+' },
  { label: 'Certifications', value: 10, suffix: '+' },
];

const SOCIAL = [
  { icon: Github, href: 'https://github.com/nimeshayasith', label: 'GitHub' },
  { icon: Linkedin, href: 'https://linkedin.com/in/nimeshayasith', label: 'LinkedIn' },
  { icon: Youtube, href: 'https://youtube.com/@nimeshayasith', label: 'YouTube' },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};
const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

export default function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-accent-500/8 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }} />
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: 'linear-gradient(rgba(99,102,241,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.5) 1px, transparent 1px)',
          backgroundSize: '50px 50px',
        }} />
      </div>

      <div className="section-padding text-center relative z-10">
        <motion.div variants={container} initial="hidden" animate="show">
          {/* Badge */}
          <motion.div variants={item} className="inline-flex items-center gap-2 glass px-4 py-2 mb-8 text-sm text-slate-400">
            <span className="w-2 h-2 bg-accent-500 rounded-full animate-pulse" />
            Available for Opportunities
          </motion.div>

          {/* Name */}
          <motion.h1 variants={item} className="text-5xl md:text-7xl lg:text-8xl font-heading font-black mb-4 leading-none">
            <span className="text-white">Nimesha</span>{' '}
            <GradientText>Yasith</GradientText>
          </motion.h1>

          {/* Title */}
          <motion.p variants={item} className="text-lg md:text-xl text-slate-400 mb-8 max-w-2xl mx-auto leading-relaxed">
            <span className="text-slate-200 font-medium">Computer Engineering Student</span>
            <br />
            Backend & DevOps Enthusiast · Building Scalable Systems
          </motion.p>

          {/* CTA Buttons */}
          <motion.div variants={item} className="flex flex-wrap items-center justify-center gap-4 mb-12">
            <a href="#projects" className="btn-primary flex items-center gap-2">
              View Projects <ArrowRight className="w-4 h-4" />
            </a>
            <a href="#contact" className="btn-outline flex items-center gap-2">
              Contact Me
            </a>
            <a
              href="/resume.pdf"
              className="flex items-center gap-2 px-6 py-3 text-slate-400 hover:text-white border border-white/10 hover:border-white/20 rounded-xl transition-all duration-300"
            >
              <Download className="w-4 h-4" /> Resume
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div variants={item} className="flex items-center justify-center gap-4 mb-16">
            {SOCIAL.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="w-10 h-10 glass glass-hover flex items-center justify-center rounded-xl text-slate-400 hover:text-primary-400 transition-all duration-300"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </motion.div>

          {/* Stats */}
          <motion.div variants={item} className="grid grid-cols-3 gap-4 max-w-sm mx-auto">
            {STATS.map(({ label, value, suffix }) => (
              <div key={label} className="glass p-4 text-center">
                <div className="text-2xl md:text-3xl font-heading font-bold gradient-text">
                  <AnimatedCounter target={value} suffix={suffix} />
                </div>
                <div className="text-xs text-slate-500 mt-1">{label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-xs text-slate-600">Scroll down</span>
          <div className="w-0.5 h-8 bg-gradient-to-b from-primary-500/50 to-transparent animate-pulse" />
        </motion.div>
      </div>
    </section>
  );
}
```

### Step 5.7 — PROJECTS SECTION

#### `frontend/src/components/sections/Projects.jsx`

```jsx
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, ExternalLink, Filter } from 'lucide-react';
import { useInView } from 'react-intersection-observer';
import GlassCard from '../ui/GlassCard';
import TechBadge from '../ui/TechBadge';
import { SkeletonCard } from '../ui/SkeletonLoader';
import { projectsApi, categoriesApi } from '../../services/api';

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState('all');
  const [loading, setLoading] = useState(true);
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  useEffect(() => {
    const load = async () => {
      try {
        const [pRes, cRes] = await Promise.all([
          projectsApi.getAll({ limit: 20 }),
          categoriesApi.getAll(),
        ]);
        setProjects(pRes.projects || []);
        setCategories(cRes.categories || []);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const filtered = activeCategory === 'all'
    ? projects
    : projects.filter(p => p.category?.slug === activeCategory);

  return (
    <section id="projects" ref={ref} className="section-padding">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <div className="text-center mb-12">
          <span className="badge mb-4">Portfolio</span>
          <h2 className="section-title">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            A collection of projects spanning software engineering, DevOps, and AI/ML.
          </p>
        </div>

        {/* Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          <button
            onClick={() => setActiveCategory('all')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
              activeCategory === 'all'
                ? 'bg-primary-500 text-white shadow-[0_0_20px_rgba(99,102,241,0.4)]'
                : 'glass glass-hover text-slate-400'
            }`}
          >
            All
          </button>
          {categories.map(cat => (
            <button
              key={cat._id}
              onClick={() => setActiveCategory(cat.slug)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                activeCategory === cat.slug
                  ? 'bg-primary-500 text-white shadow-[0_0_20px_rgba(99,102,241,0.4)]'
                  : 'glass glass-hover text-slate-400'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading
            ? Array(6).fill(0).map((_, i) => <SkeletonCard key={i} />)
            : (
              <AnimatePresence mode="popLayout">
                {filtered.map((project, i) => (
                  <motion.div
                    key={project._id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3, delay: i * 0.05 }}
                  >
                    <GlassCard className="overflow-hidden group h-full flex flex-col">
                      {/* Image */}
                      <div className="relative h-48 overflow-hidden bg-gradient-to-br from-primary-900/30 to-slate-900">
                        {project.image ? (
                          <img
                            src={project.image}
                            alt={project.title}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                            loading="lazy"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <div className="w-16 h-16 rounded-2xl bg-primary-500/20 flex items-center justify-center">
                              <span className="text-2xl font-bold text-primary-400">{project.title[0]}</span>
                            </div>
                          </div>
                        )}
                        {project.featured && (
                          <div className="absolute top-3 right-3 badge text-xs">Featured</div>
                        )}
                        {/* Category badge */}
                        <div className="absolute bottom-3 left-3">
                          <span className="badge text-xs">{project.category?.name}</span>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-5 flex flex-col flex-1">
                        <h3 className="font-heading font-bold text-lg text-white mb-2">{project.title}</h3>
                        <p className="text-slate-400 text-sm leading-relaxed mb-4 flex-1">{project.description}</p>

                        {/* Tech Stack */}
                        <div className="flex flex-wrap gap-1.5 mb-4">
                          {project.techStack?.slice(0, 4).map(tech => (
                            <TechBadge key={tech} tech={tech} />
                          ))}
                          {project.techStack?.length > 4 && (
                            <span className="text-xs text-slate-500">+{project.techStack.length - 4}</span>
                          )}
                        </div>

                        {/* Links */}
                        <div className="flex gap-3 pt-4 border-t border-white/5">
                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="flex items-center gap-1.5 text-sm text-slate-400 hover:text-primary-400 transition-colors"
                            >
                              <Github className="w-4 h-4" /> Code
                            </a>
                          )}
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="flex items-center gap-1.5 text-sm text-slate-400 hover:text-accent-400 transition-colors ml-auto"
                            >
                              <ExternalLink className="w-4 h-4" /> Live
                            </a>
                          )}
                        </div>
                      </div>
                    </GlassCard>
                  </motion.div>
                ))}
              </AnimatePresence>
            )
          }
        </div>
      </motion.div>
    </section>
  );
}
```

### Step 5.8 — EXPERIENCE SECTION

#### `frontend/src/components/sections/Experience.jsx`

```jsx
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Briefcase, Calendar } from 'lucide-react';
import GlassCard from '../ui/GlassCard';
import TechBadge from '../ui/TechBadge';
import { experiencesApi } from '../../services/api';

export default function Experience() {
  const [experiences, setExperiences] = useState([]);
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  useEffect(() => {
    experiencesApi.getAll().then(res => setExperiences(res.experiences || [])).catch(console.error);
  }, []);

  const formatDate = (date) => date
    ? new Date(date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
    : 'Present';

  return (
    <section id="experience" ref={ref} className="section-padding">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
        <div className="text-center mb-12">
          <span className="badge mb-4">Career</span>
          <h2 className="section-title">Work <span className="gradient-text">Experience</span></h2>
        </div>

        <div className="relative max-w-3xl mx-auto">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 via-primary-500/30 to-transparent" />

          <div className="space-y-8">
            {experiences.map((exp, i) => (
              <motion.div
                key={exp._id}
                initial={{ opacity: 0, x: -30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative flex gap-6"
              >
                {/* Timeline dot */}
                <div className="relative z-10 flex-shrink-0 w-16 h-16 glass flex items-center justify-center rounded-2xl border border-primary-500/30">
                  <Briefcase className="w-6 h-6 text-primary-400" />
                </div>

                {/* Content */}
                <GlassCard className="flex-1 p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                    <div>
                      <h3 className="font-heading font-bold text-white text-lg">{exp.role}</h3>
                      <p className="text-primary-400 font-medium">{exp.company}</p>
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-500 text-sm">
                      <Calendar className="w-4 h-4" />
                      {formatDate(exp.startDate)} — {exp.current ? 'Present' : formatDate(exp.endDate)}
                    </div>
                  </div>

                  <p className="text-slate-400 text-sm mb-4">{exp.description}</p>

                  {exp.achievements?.length > 0 && (
                    <ul className="space-y-1.5 mb-4">
                      {exp.achievements.map((ach, j) => (
                        <li key={j} className="flex items-start gap-2 text-sm text-slate-300">
                          <span className="text-accent-500 mt-0.5">▹</span>
                          {ach}
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="flex flex-wrap gap-1.5">
                    {exp.techStack?.map(tech => <TechBadge key={tech} tech={tech} />)}
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
```

### Step 5.9 — SKILLS SECTION

Build `frontend/src/components/sections/Skills.jsx` with:
- Categories: Backend, DevOps, Frontend, AI/ML, Cloud
- Skill bars with animated fill on scroll-into-view
- Framer Motion stagger animations
- Glass card layout per category

```jsx
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import GlassCard from '../ui/GlassCard';

const SKILLS = [
  {
    category: 'Backend',
    color: 'from-primary-500 to-purple-500',
    skills: [
      { name: 'Node.js / Express', level: 85 },
      { name: 'Python / FastAPI', level: 80 },
      { name: 'Java / Spring Boot', level: 70 },
      { name: 'REST API Design', level: 88 },
    ],
  },
  {
    category: 'DevOps & Cloud',
    color: 'from-accent-500 to-cyan-500',
    skills: [
      { name: 'Docker / Kubernetes', level: 82 },
      { name: 'AWS (EC2, S3, EKS)', level: 75 },
      { name: 'CI/CD (GitHub Actions)', level: 80 },
      { name: 'Terraform', level: 65 },
    ],
  },
  {
    category: 'Frontend',
    color: 'from-pink-500 to-orange-500',
    skills: [
      { name: 'React / Vite', level: 78 },
      { name: 'Tailwind CSS', level: 85 },
      { name: 'JavaScript (ES6+)', level: 82 },
    ],
  },
  {
    category: 'AI/ML & Data',
    color: 'from-yellow-500 to-red-500',
    skills: [
      { name: 'Python / Scikit-learn', level: 76 },
      { name: 'TensorFlow / PyTorch', level: 65 },
      { name: 'MLflow / MLOps', level: 70 },
    ],
  },
];

function SkillBar({ name, level, color, delay }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });
  return (
    <div ref={ref}>
      <div className="flex justify-between text-sm mb-1.5">
        <span className="text-slate-300">{name}</span>
        <span className="text-slate-500">{level}%</span>
      </div>
      <div className="h-2 bg-white/5 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : {}}
          transition={{ duration: 1.2, delay, ease: 'easeOut' }}
          className={`h-full rounded-full bg-gradient-to-r ${color}`}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="skills" ref={ref} className="section-padding">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
        <div className="text-center mb-12">
          <span className="badge mb-4">Expertise</span>
          <h2 className="section-title">Technical <span className="gradient-text">Skills</span></h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SKILLS.map((cat, i) => (
            <GlassCard key={cat.category} className="p-6">
              <h3 className={`font-heading font-bold text-lg mb-5 bg-gradient-to-r ${cat.color} bg-clip-text text-transparent`}>
                {cat.category}
              </h3>
              <div className="space-y-4">
                {cat.skills.map((skill, j) => (
                  <SkillBar key={skill.name} {...skill} color={cat.color} delay={j * 0.1} />
                ))}
              </div>
            </GlassCard>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
```

### Step 5.10 — CONTACT SECTION

Build `frontend/src/components/sections/Contact.jsx` with:
- Form fields: Name, Email, Subject, Message
- `react-hook-form` validation
- Submit via EmailJS or backend `/api/contact`
- Success/error toast notifications
- Glass card layout

### Step 5.11 — CERTIFICATIONS SECTION

Build `frontend/src/components/sections/Certifications.jsx` with:
- Fetch from `/api/certifications`
- Image cards from Cloudinary
- Hover zoom + glow effect
- Lazy-loaded images

### Step 5.12 — ABOUT SECTION

Build `frontend/src/components/sections/About.jsx` with:
- Professional bio for Nimesha Yasith
- Tech stack badge grid
- Glass card layout
- Framer Motion scroll reveal

### Step 5.13 — FOOTER

Build `frontend/src/components/layout/Footer.jsx` with:
- Social links: GitHub, LinkedIn, YouTube, Twitter
- Navigation links
- Copyright line
- Gradient divider

### Step 5.14 — HOME PAGE

#### `frontend/src/pages/Home.jsx`
```jsx
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Hero from '../components/sections/Hero';
import About from '../components/sections/About';
import Skills from '../components/sections/Skills';
import Projects from '../components/sections/Projects';
import Experience from '../components/sections/Experience';
import Certifications from '../components/sections/Certifications';
import Contact from '../components/sections/Contact';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Certifications />
      <Contact />
      <Footer />
    </div>
  );
}
```

---

## PHASE 6: ADMIN PANEL

### Step 6.1 — Admin Login Page

#### `frontend/src/pages/admin/AdminLogin.jsx`

```jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Lock, Mail, Eye, EyeOff, Terminal } from 'lucide-react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import useAuthStore from '../../store/authStore';

export default function AdminLogin() {
  const [showPass, setShowPass] = useState(false);
  const navigate = useNavigate();
  const login = useAuthStore(s => s.login);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();

  const onSubmit = async (data) => {
    try {
      await login(data.email, data.password);
      toast.success('Welcome back, Admin!');
      navigate('/admin');
    } catch (err) {
      toast.error(err.message || 'Invalid credentials');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 p-4">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md glass p-8 relative z-10"
      >
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-12 h-12 bg-primary-500 rounded-2xl flex items-center justify-center mb-3 shadow-[0_0_30px_rgba(99,102,241,0.4)]">
            <Terminal className="w-6 h-6 text-white" />
          </div>
          <h1 className="font-heading font-bold text-2xl text-white">Admin Portal</h1>
          <p className="text-slate-500 text-sm mt-1">Portfolio Management System</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Email */}
          <div>
            <label className="block text-sm text-slate-400 mb-1.5">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                {...register('email', { required: 'Email is required' })}
                type="email"
                className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all"
                placeholder="admin@example.com"
              />
            </div>
            {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm text-slate-400 mb-1.5">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                {...register('password', { required: 'Password is required' })}
                type={showPass ? 'text' : 'password'}
                className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-10 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all"
                placeholder="••••••••"
              />
              <button type="button" onClick={() => setShowPass(!showPass)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300">
                {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password.message}</p>}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full btn-primary flex items-center justify-center gap-2 py-3"
          >
            {isSubmitting ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <Lock className="w-4 h-4" /> Sign In
              </>
            )}
          </button>
        </form>
      </motion.div>
    </div>
  );
}
```

### Step 6.2 — Admin Layout + Sidebar

#### `frontend/src/pages/admin/AdminLayout.jsx`

```jsx
import { Navigate, Outlet, Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LayoutDashboard, FolderOpen, Tag, Briefcase, Award, LogOut, Terminal } from 'lucide-react';
import useAuthStore from '../../store/authStore';

const MENU = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/admin' },
  { icon: FolderOpen, label: 'Projects', path: '/admin/projects' },
  { icon: Tag, label: 'Categories', path: '/admin/categories' },
  { icon: Briefcase, label: 'Experience', path: '/admin/experiences' },
  { icon: Award, label: 'Certifications', path: '/admin/certifications' },
];

export default function AdminLayout() {
  const { isAuthenticated, logout } = useAuthStore();
  const { pathname } = useLocation();

  if (!isAuthenticated) return <Navigate to="/admin/login" replace />;

  return (
    <div className="min-h-screen flex bg-slate-950">
      {/* Sidebar */}
      <aside className="w-64 glass border-r border-white/5 flex flex-col">
        {/* Brand */}
        <div className="p-5 border-b border-white/5 flex items-center gap-3">
          <div className="w-9 h-9 bg-primary-500 rounded-xl flex items-center justify-center">
            <Terminal className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="font-heading font-bold text-white text-sm">Admin Panel</p>
            <p className="text-slate-600 text-xs">Portfolio CMS</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1">
          {MENU.map(({ icon: Icon, label, path }) => {
            const active = pathname === path;
            return (
              <Link
                key={path}
                to={path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                  active
                    ? 'bg-primary-500/20 text-primary-300 border border-primary-500/30'
                    : 'text-slate-400 hover:bg-white/5 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
                {active && (
                  <motion.div
                    layoutId="sidebar-indicator"
                    className="ml-auto w-1.5 h-1.5 bg-primary-400 rounded-full"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-white/5">
          <button
            onClick={logout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-slate-400 hover:text-red-400 hover:bg-red-400/5 transition-all duration-200"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 p-8 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
}
```

### Step 6.3 — Manage Projects Page

#### `frontend/src/pages/admin/ManageProjects.jsx`

Build a full CRUD page with:
- Data table listing all projects (title, category, featured, actions)
- Modal form for Create/Edit with:
  - All project fields (title, description, category, subCategory, techStack, githubUrl, liveUrl, featured)
  - Image upload to Cloudinary via `/api/projects/upload/image`
  - Preview uploaded image
- Delete confirmation modal
- Toast notifications on success/error
- Pagination

> Follow the same pattern for `ManageCategories.jsx`, `ManageExperiences.jsx`, `ManageCertifications.jsx`.

---

## PHASE 7: CLOUDINARY INTEGRATION

### Image Upload Flow

1. Admin selects image in form
2. Frontend sends `multipart/form-data` to `POST /api/projects/upload/image`
3. Backend uses multer + CloudinaryStorage
4. Cloudinary returns optimized URL with `f_auto,q_auto`
5. URL saved to MongoDB project document
6. Frontend displays image from Cloudinary CDN

### Cloudinary URL Optimization

Always use transformation parameters:
```
https://res.cloudinary.com/{cloud}/image/upload/f_auto,q_auto,w_800/{public_id}
```

---

## PHASE 8: DOCKER & DEVOPS

### `docker-compose.yml` (root) — already defined in Phase 1.

### CI/CD — `.github/workflows/deploy.yml`

```yaml
name: Deploy Portfolio

on:
  push:
    branches: [main]

jobs:
  test-backend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
      - run: cd backend && npm ci
      - run: cd backend && npm test || true

  deploy:
    needs: test-backend
    runs-on: ubuntu-latest
    steps:
      - name: Deploy to Render
        run: |
          curl -X POST "${{ secrets.RENDER_DEPLOY_HOOK_BACKEND }}"
          curl -X POST "${{ secrets.RENDER_DEPLOY_HOOK_FRONTEND }}"
```

---

## PHASE 9: DEPLOYMENT ON RENDER

### Step 9.1 — Prepare for Deployment

1. Push your code to GitHub: `github.com/nimeshayasith/portfolio`
2. Set up MongoDB Atlas (free tier): https://cloud.mongodb.com
3. Set up Cloudinary (free tier): https://cloudinary.com

### Step 9.2 — Deploy Backend on Render

1. Go to https://render.com → New → Web Service
2. Connect your GitHub repo
3. Set:
   - **Root Directory**: `backend`
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
   - **Environment**: Node
4. Add Environment Variables (see below)
5. Deploy

### Step 9.3 — Deploy Frontend on Render

1. New → Static Site
2. Connect same repo
3. Set:
   - **Root Directory**: `frontend`
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `dist`
4. Add: `VITE_API_URL=https://your-backend.onrender.com/api`
5. Deploy

### Step 9.4 — Run Seed Data

After backend is live:
```bash
# SSH into Render or run locally with production env
MONGO_URI=<your-atlas-uri> ADMIN_EMAIL=nimeshayasith@gmail.com ADMIN_PASSWORD=KumaYasi#724 node utils/seedData.js
```

### Step 9.5 — Update CORS

In `backend/.env` on Render:
```
CLIENT_URL=https://your-frontend.onrender.com
```

---

## ENVIRONMENT VARIABLES

### Backend `.env` (production)

```env
PORT=5000
NODE_ENV=production
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/portfolio
JWT_SECRET=generate_a_strong_secret_min_32_chars
JWT_EXPIRE=7d
CLOUDINARY_CLOUD_NAME=your_cloudname
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
ADMIN_EMAIL=nimeshayasith@gmail.com
ADMIN_PASSWORD=KumaYasi#724
CLIENT_URL=https://your-frontend.onrender.com
```

### Frontend `.env` (production)

```env
VITE_API_URL=https://your-backend.onrender.com/api
VITE_CLOUDINARY_CLOUD_NAME=your_cloudname
```

---

## REAL DATA REFERENCE

### Personal Details

```
Name: Nimesha Yasith
Email: nimeshayasith@gmail.com
Title: Computer Engineering Student | Backend & DevOps Enthusiast
GitHub: https://github.com/nimeshayasith
LinkedIn: https://linkedin.com/in/nimeshayasith
```

### Projects

| Title | Category | SubCategory | Tech |
|-------|----------|-------------|------|
| Calm Mind | Software Engineering | AI/ML | React Native, Node.js, MongoDB |
| AntiSleep System | Software Engineering | AI/ML | Python, OpenCV, MediaPipe |
| Finance Tracker | Software Engineering | AI/ML | React, Express, MongoDB |
| Student System | Software Engineering | Information Security | Java, Spring Boot, MySQL |
| IPL ML Project | DevOps | MLOps | Python, MLflow, Docker |
| Quiz App | Software Engineering | AI/ML | React, Socket.io, Redis |

### Experiences

| Company | Role | Period |
|---------|------|--------|
| Boffo System Labs | Software Engineering Intern | Jun 2024 – Sep 2024 |
| DevOps Micro Internship | DevOps Engineer Intern | Jan 2024 – Mar 2024 |

---

## QUICK START COMMANDS

```bash
# 1. Clone and setup
git clone https://github.com/nimeshayasith/portfolio
cd portfolio

# 2. Install all dependencies
cd backend && npm install && cd ..
cd frontend && npm install && cd ..

# 3. Setup environment
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
# Edit both .env files with your values

# 4. Seed the database
cd backend && npm run seed

# 5. Run development
# Terminal 1:
cd backend && npm run dev
# Terminal 2:
cd frontend && npm run dev

# 6. Or run with Docker
docker-compose up --build
```

---

## CHECKLIST FOR CLAUDE CODE

When building this project, complete these in order:

- [ ] Create folder structure
- [ ] Backend: package.json, server.js, config files
- [ ] Backend: All 6 models (User, Category, SubCategory, Project, Experience, Certification)
- [ ] Backend: All middleware (auth, errorHandler, logger)
- [ ] Backend: All controllers (auth, category, subCategory, project, experience, certification)
- [ ] Backend: All routes with CRUD endpoints
- [ ] Backend: Seed data script
- [ ] Backend: Dockerfile
- [ ] Frontend: Vite setup, Tailwind config, index.css design system
- [ ] Frontend: services/api.js with all API calls
- [ ] Frontend: Zustand auth store
- [ ] Frontend: App.jsx with routing
- [ ] Frontend: UI components (GlassCard, GradientText, AnimatedCounter, SkeletonLoader, TechBadge)
- [ ] Frontend: Navbar with scroll blur
- [ ] Frontend: Hero section with stats
- [ ] Frontend: About section
- [ ] Frontend: Skills section with animated bars
- [ ] Frontend: Projects section with filter
- [ ] Frontend: Experience timeline section
- [ ] Frontend: Certifications section
- [ ] Frontend: Contact section with form
- [ ] Frontend: Footer
- [ ] Admin: Login page with JWT
- [ ] Admin: Layout with sidebar
- [ ] Admin: Dashboard overview
- [ ] Admin: Manage Projects (full CRUD + image upload)
- [ ] Admin: Manage Categories
- [ ] Admin: Manage Experiences
- [ ] Admin: Manage Certifications
- [ ] Docker: docker-compose.yml, Dockerfiles
- [ ] CI/CD: GitHub Actions workflow
- [ ] Deploy: Render backend + frontend

---

*Generated for Nimesha Yasith · Portfolio v1.0 · Full-Stack + DevOps + Admin Panel*
