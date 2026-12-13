import { useEffect } from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Home from '../components/sections/Home';
import About from '../components/sections/About';
import Skills from '../components/sections/Skills';
import Education from '../components/sections/Education';
import Projects from '../components/sections/Projects';

const HomePage = () => {
  useEffect(() => {
    document.title = 'Pratyush | Portfolio';
  }, []);

  return (
    <div className="min-h-screen bg-background-primary text-text-primary">
      <Navbar />
      <main>
        <Home />
        <About />
        <Skills />
        <Education />
        <Projects />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;