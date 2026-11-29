import React from 'react';
import { PROFILE } from '../data/academicData';
import { ArrowUp, Globe } from 'lucide-react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-12 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start pb-8 border-b border-slate-200/80 dark:border-slate-800">
          {/* Identity & Canonical Domain with [MA] Box Logo */}
          <div className="md:col-span-6 space-y-3">
            <div className="inline-flex items-center gap-2.5">
              <span className="inline-flex items-center justify-center w-8 h-8 border-2 border-slate-900 dark:border-slate-200 bg-white dark:bg-slate-800 font-serif-academic text-base font-bold tracking-tight rounded-xs">
                <span className="text-[#CC0000]">M</span>
                <span className="text-slate-900 dark:text-white">A</span>
              </span>
              <span className="font-serif-academic font-bold text-slate-900 dark:text-white text-lg">
                Masoud Askarnia
              </span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 max-w-md leading-relaxed">
              Doctoral Candidate in Instructional Technology &amp; Graduate Part-Time Instructor, College of Education, Texas Tech University.
            </p>
            <div className="flex items-center gap-2 text-xs font-mono-code text-slate-600 dark:text-slate-300">
              <Globe className="w-3.5 h-3.5 text-[#CC0000] dark:text-red-400" />
              <a
                href={PROFILE.website}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#CC0000] dark:hover:text-red-400 hover:underline font-semibold"
              >
                {PROFILE.websiteDomain}
              </a>
              <span aria-hidden="true">·</span>
              <span>{PROFILE.location}</span>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-4 grid grid-cols-2 gap-4 text-xs">
            <div className="space-y-2">
              <span className="font-semibold text-slate-900 dark:text-white block">
                Scholarship
              </span>
              <ul className="space-y-1.5 text-slate-600 dark:text-slate-400">
                <li>
                  <button type="button" onClick={() => onNavigate('research')} className="hover:text-[#CC0000] dark:hover:text-red-400 cursor-pointer">
                    Research
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onNavigate('publications')} className="hover:text-[#CC0000] dark:hover:text-red-400 cursor-pointer">
                    Publications
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onNavigate('teaching')} className="hover:text-[#CC0000] dark:hover:text-red-400 cursor-pointer">
                    Teaching &amp; Design
                  </button>
                </li>
              </ul>
            </div>

            <div className="space-y-2">
              <span className="font-semibold text-slate-900 dark:text-white block">
                Recognition &amp; Info
              </span>
              <ul className="space-y-1.5 text-slate-600 dark:text-slate-400">
                <li>
                  <button type="button" onClick={() => onNavigate('leadership')} className="hover:text-[#CC0000] dark:hover:text-red-400 cursor-pointer">
                    Leadership &amp; Service
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onNavigate('honors')} className="hover:text-[#CC0000] dark:hover:text-red-400 cursor-pointer">
                    Honors &amp; Awards
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onNavigate('cv')} className="hover:text-[#CC0000] dark:hover:text-red-400 cursor-pointer">
                    2-Page CV
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onNavigate('contact')} className="hover:text-[#CC0000] dark:hover:text-red-400 cursor-pointer">
                    Contact
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* Back to Top */}
          <div className="md:col-span-2 flex md:justify-end">
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-sm transition-colors cursor-pointer"
            >
              <span>Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 dark:text-slate-400 gap-2">
          <div>© {new Date().getFullYear()} Masoud Askarnia · {PROFILE.websiteDomain}</div>
          <div>Texas Tech University · College of Education</div>
        </div>
      </div>
    </footer>
  );
};
