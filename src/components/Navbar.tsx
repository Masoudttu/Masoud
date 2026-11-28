import React, { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { 
  Sun, 
  Moon, 
  Menu, 
  X, 
  FileText, 
  GraduationCap, 
  ChevronRight,
  Download
} from 'lucide-react';
import { PROFILE } from '../data/academicData';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onNavigate }) => {
  const { theme, toggleTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'research', label: 'Research' },
    { id: 'publications', label: 'Publications' },
    { id: 'teaching', label: 'Teaching & Design' },
    { id: 'leadership', label: 'Leadership' },
    { id: 'honors', label: 'Honors & Grants' },
    { id: 'cv', label: 'CV' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 dark:bg-slate-900/95 backdrop-blur-md shadow-xs border-b border-slate-200/80 dark:border-slate-800'
          : 'bg-white/80 dark:bg-slate-900/80 backdrop-blur-xs border-b border-slate-200/40 dark:border-slate-800/40'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo / Scholar Identity */}
          <button
            onClick={() => handleNavClick('home')}
            className="group text-left flex items-center space-x-3 focus:outline-hidden focus:ring-2 focus:ring-red-800 rounded-sm py-1 px-1.5 transition-colors"
          >
            <div className="w-10 h-10 rounded-sm bg-slate-900 dark:bg-slate-800 border border-slate-800 dark:border-slate-700 flex items-center justify-center text-white font-serif-academic font-bold text-lg group-hover:border-red-700 transition-colors">
              <span className="text-red-600 dark:text-red-400">M</span>A
            </div>
            <div>
              <div className="font-serif-academic text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-100 group-hover:text-red-900 dark:group-hover:text-red-400 transition-colors">
                Masoud Askarnia
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-400 font-medium">
                Texas Tech University
              </div>
            </div>
          </button>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center space-x-1" aria-label="Main Navigation">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-3 py-1.5 rounded-sm text-xs uppercase tracking-wider font-semibold transition-colors focus:outline-hidden focus:ring-2 focus:ring-red-700 ${
                    isActive
                      ? 'text-red-900 dark:text-red-400 bg-red-50/80 dark:bg-red-950/40 border-b-2 border-red-700'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/60 dark:hover:bg-slate-800/60'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Actions: Theme Toggle & CV Action */}
          <div className="hidden lg:flex items-center space-x-3">
            <button
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="p-2 rounded-sm text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white transition-colors focus:outline-hidden focus:ring-2 focus:ring-red-700"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
            </button>

            <a
              href={PROFILE.links.cvPdf}
              download="Masoud_Askarnia_Academic_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-white bg-slate-900 hover:bg-red-900 dark:bg-red-900 dark:hover:bg-red-800 transition-colors rounded-xs shadow-xs focus:outline-hidden focus:ring-2 focus:ring-red-700"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>CV (PDF)</span>
            </a>
          </div>

          {/* Mobile hamburger & Theme button */}
          <div className="flex items-center space-x-2 lg:hidden">
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-sm"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              className="p-2 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-sm"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile dropdown menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 pt-3 pb-6 space-y-2 shadow-lg">
          <div className="grid grid-cols-2 gap-1.5 pt-1 pb-3">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`text-left px-3 py-2 text-xs uppercase tracking-wider font-semibold rounded-xs transition-colors ${
                  activeSection === item.id
                    ? 'text-red-900 dark:text-red-400 bg-red-50 dark:bg-red-950/50 font-bold'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <a
              href={PROFILE.links.cvPdf}
              download="Masoud_Askarnia_Academic_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 text-xs font-semibold px-4 py-2 bg-slate-900 text-white dark:bg-red-900 rounded-xs"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Academic CV</span>
            </a>
            <div className="text-[11px] text-slate-500 dark:text-slate-400 font-mono-code">
              TTU EDIT
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
