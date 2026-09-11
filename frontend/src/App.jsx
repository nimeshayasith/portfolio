import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { lazy, Suspense } from 'react';

// Public pages
const Home = lazy(() => import('./pages/Home'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage'));
const ExperiencePage = lazy(() => import('./pages/ExperiencePage'));
const CertificationsPage = lazy(() => import('./pages/CertificationsPage'));
const GalleryPage = lazy(() => import('./pages/GalleryPage'));
const LibraryPage = lazy(() => import('./pages/LibraryPage'));
const FreelancePage = lazy(() => import('./pages/FreelancePage'));
const BlogsPage = lazy(() => import('./pages/BlogsPage'));

// Admin pages
const AdminLogin = lazy(() => import('./pages/admin/AdminLogin'));
const AdminLayout = lazy(() => import('./pages/admin/AdminLayout'));
const Dashboard = lazy(() => import('./pages/admin/Dashboard'));
const ManageProjects = lazy(() => import('./pages/admin/ManageProjects'));
const ManageCategories = lazy(() => import('./pages/admin/ManageCategories'));
const ManageExperiences = lazy(() => import('./pages/admin/ManageExperiences'));
const ManageCertifications = lazy(() => import('./pages/admin/ManageCertifications'));
const ManageGallery = lazy(() => import('./pages/admin/ManageGallery'));
const ManageLibrary = lazy(() => import('./pages/admin/ManageLibrary'));

const Spinner = () => (
  <div className="flex items-center justify-center h-screen bg-slate-950">
    <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
  </div>
);

export default function App() {
  return (
    <BrowserRouter>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#1e1e2e',
            color: '#e2e8f0',
            border: '1px solid rgba(99,102,241,0.3)',
          },
        }}
      />
      <Suspense fallback={<Spinner />}>
        <Routes>
          {/* Public */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/:id" element={<ProjectDetailPage />} />
          <Route path="/experience" element={<ExperiencePage />} />
          <Route path="/certifications" element={<CertificationsPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/library" element={<LibraryPage />} />
          <Route path="/freelance" element={<FreelancePage />} />
          <Route path="/blogs" element={<BlogsPage />} />

          {/* Admin */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="projects" element={<ManageProjects />} />
            <Route path="categories" element={<ManageCategories />} />
            <Route path="experiences" element={<ManageExperiences />} />
            <Route path="certifications" element={<ManageCertifications />} />
            <Route path="gallery" element={<ManageGallery />} />
            <Route path="library" element={<ManageLibrary />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
