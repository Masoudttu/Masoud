import React from 'react';
import { PROFILE } from '../data/academicData';
import { ArrowUp, FileText, Mail, ShieldCheck } from 'lucide-react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start pb-8 border-b border-slate-100 dark:border-slate-800">
          
          {/* Identity & Department */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center space-x-2">
              <span className="w-8 h-8 rounded-xs bg-slate-900 dark:bg-slate-800 text-white font-serif-academic font-bold flex items-center justify-center text-sm border border-slate-700">
                <span className="text-red-600 dark:text-red-400">M</span>A
              </span>
              <span className="font-serif-academic font-bold text-slate-900 dark:text-white text-base">
                Masoud Askarnia
              </span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 max-w-sm leading-relaxed">
              Doctoral Researcher &amp; Graduate Instructor in Instructional Technology, College of Education, Texas Tech University. Investigating AI-enhanced learning, self-regulated learning, and computational problem-solving.
            </p>
            <div className="text-[11px] font-mono-code text-slate-500">
              Lubbock, TX • <a href={PROFILE.links.email} className="hover:underline text-red-800 dark:text-red-400">{PROFILE.email}</a>
            </div>
          </div>

          {/* Quick Academic Navigation */}
          <div className="md:col-span-4 grid grid-cols-2 gap-4 text-xs">
            <div>
              <span className="font-bold uppercase tracking-wider font-mono-code text-[11px] text-slate-900 dark:text-white block mb-2">
                Scholarship
              </span>
              <ul className="space-y-1.5 text-slate-600 dark:text-slate-400">
                <li><button onClick={() => onNavigate('research')} className="hover:text-red-800 dark:hover:text-red-400">Research Themes</button></li>
                <li><button onClick={() => onNavigate('publications')} className="hover:text-red-800 dark:hover:text-red-400">Publications</button></li>
                <li><button onClick={() => onNavigate('teaching')} className="hover:text-red-800 dark:hover:text-red-400">Teaching &amp; Design</button></li>
                <li><button onClick={() => onNavigate('honors')} className="hover:text-red-800 dark:hover:text-red-400">Honors &amp; Grants</button></li>
              </ul>
            </div>

            <div>
              <span className="font-bold uppercase tracking-wider font-mono-code text-[11px] text-slate-900 dark:text-white block mb-2">
                Leadership
              </span>
              <ul className="space-y-1.5 text-slate-600 dark:text-slate-400">
                <li><button onClick={() => onNavigate('leadership')} className="hover:text-red-800 dark:hover:text-red-400">AERA &amp; AECT Roles</button></li>
                <li><button onClick={() => onNavigate('leadership')} className="hover:text-red-800 dark:hover:text-red-400">University Service</button></li>
                <li><button onClick={() => onNavigate('cv')} className="hover:text-red-800 dark:hover:text-red-400">Curriculum Vitae</button></li>
                <li><button onClick={() => onNavigate('contact')} className="hover:text-red-800 dark:hover:text-red-400">Contact Masoud</button></li>
              </ul>
            </div>
          </div>

          {/* Back to top button */}
          <div className="md:col-span-3 flex md:justify-end">
            <button
              onClick={scrollToTop}
              className="inline-flex items-center space-x-1.5 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xs transition-colors"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>

        {/* Legal & Academic Integrity */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 space-y-2 sm:space-y-0">
          <div>
            © {new Date().getFullYear()} Masoud Askarnia. Personal Academic Portfolio.
          </div>
          <div className="flex items-center space-x-4">
            <span>Texas Tech University College of Education</span>
            <span>•</span>
            <a href={PROFILE.links.cvPdf} download className="hover:text-red-800 dark:hover:text-red-400 font-medium">
              CV (PDF)
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};
