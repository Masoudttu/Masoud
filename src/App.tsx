import React, { useState, useEffect } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Research } from './components/Research';
import { Teaching } from './components/Teaching';
import { Leadership } from './components/Leadership';
import { Honors } from './components/Honors';
import { CVSection } from './components/CVSection';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [contactPrefillSubject, setContactPrefillSubject] = useState<string>('');

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      const navOffset = 76;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  const handleRequestFullCV = () => {
    setContactPrefillSubject('Request for Full Academic Curriculum Vitae');
    handleNavigate('contact');
  };

  useEffect(() => {
    const sectionIds = [
      'home',
      'about',
      'research',
      'publications',
      'teaching',
      'leadership',
      'honors',
      'cv',
      'contact',
    ];

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 120;
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-[#F3F4F6] dark:bg-slate-900 text-slate-800 dark:text-slate-100 transition-colors duration-200 flex flex-col selection:bg-[#CC0000] selection:text-white">
        <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

        <main className="flex-1">
          <Hero onNavigate={handleNavigate} />
          <About />
          <Research />
          <Teaching />
          <Leadership />
          <Honors />
          <CVSection onRequestFullCV={handleRequestFullCV} />
          <Contact prefillSubject={contactPrefillSubject} />
        </main>

        <Footer onNavigate={handleNavigate} />
      </div>
    </ThemeProvider>
  );
}
