import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Hero from '../components/sections/Hero';

import Skills from '../components/sections/Skills';
import StatusSection from '../components/sections/StatusSection';
import Projects from '../components/sections/Projects';
import Experience from '../components/sections/Experience';
import Certifications from '../components/sections/Certifications';
import Blogs from '../components/sections/Blogs';
import Contact from '../components/sections/Contact';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />

      <Skills />

      <Projects />
      <Experience />
      <Certifications />
      <Blogs />
      <Contact />
      <Footer />
    </div>
  );
}

