/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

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

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      const navOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  // Scroll spy to update active section in navigation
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
      <div className="min-h-screen bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 transition-colors duration-200 flex flex-col selection:bg-red-900 selection:text-white">
        {/* Sticky Academic Navbar */}
        <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

        {/* Main Content Sections */}
        <main className="flex-1">
          {/* 1. Hero & Distinctions */}
          <Hero onNavigate={handleNavigate} />

          {/* 2. Academic Biography */}
          <About />

          {/* 3. Research Agenda & Selected Publications */}
          <Research />

          {/* 4. Teaching & Instructional Design Portfolio */}
          <Teaching />

          {/* 5. Academic Leadership & Disciplinary Service */}
          <Leadership />

          {/* 6. Honors, Recognition & Competitive Grants */}
          <Honors />

          {/* 7. Dedicated Curriculum Vitae & Download */}
          <CVSection />

          {/* 8. Contact & Professional Profiles */}
          <Contact />
        </main>

        {/* Scholarly Footer */}
        <Footer onNavigate={handleNavigate} />
      </div>
    </ThemeProvider>
  );
}
