import React, { useState } from 'react';
import { ArrowRight, FileText, Globe, Send } from 'lucide-react';
import { PROFILE } from '../data/academicData';

interface HeroProps {
  onNavigate: (sectionId: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="home"
      className="relative pt-12 pb-16 md:pt-18 md:pb-22 border-b border-slate-200 dark:border-slate-800 bg-[#F3F4F6] dark:bg-slate-900"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Scholarly Identity & Mission */}
          <div className="lg:col-span-7 xl:col-span-8 flex flex-col justify-between space-y-7">
            <div className="space-y-5">
              {/* Quiet Institutional Kicker */}
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-600 dark:text-slate-400">
                <span className="font-semibold text-[#CC0000] dark:text-red-400">Texas Tech University</span>
                <span aria-hidden="true">·</span>
                <span>College of Education</span>
                <span aria-hidden="true">·</span>
                <span>Instructional Technology (EDIT)</span>
              </div>

              {/* Display Title Lockup */}
              <div className="space-y-3">
                <h1 className="font-serif-academic text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-slate-900 dark:text-white leading-[1.08] text-balance">
                  Masoud Askarnia
                </h1>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-base sm:text-lg text-slate-700 dark:text-slate-200">
                  <span className="font-semibold text-[#CC0000] dark:text-red-400">
                    Doctoral Candidate in Instructional Technology
                  </span>
                  <span className="text-slate-400 dark:text-slate-600" aria-hidden="true">/</span>
                  <span className="font-medium text-slate-700 dark:text-slate-300">
                    Graduate Part-Time Instructor (GPTI)
                  </span>
                </div>
              </div>

              {/* Editorial Research Statement */}
              <p className="font-serif-academic text-xl sm:text-2xl text-slate-800 dark:text-slate-100 italic leading-snug max-w-2xl border-t border-b border-slate-300/80 dark:border-slate-700 py-4">
                “{PROFILE.tagline}”
              </p>

              {/* Concise Scholarly Summary highlighting scaffolding & minimalist design */}
              <p className="text-base text-slate-700 dark:text-slate-300 leading-relaxed max-w-2xl">
                With over a decade of higher education teaching and instructional design experience, Masoud Askarnia approaches educational technology from a <strong className="font-semibold text-slate-900 dark:text-white">scaffolding and minimalist design perspective</strong>—investigating how AI learning companions strengthen self-regulated learning, metacognition, and computational thinking without replacing active student inquiry.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('research')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#CC0000] hover:bg-[#A60000] transition-colors rounded-sm cursor-pointer shadow-xs"
              >
                <span>Explore Research</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('honors')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-800 dark:text-slate-200 bg-white hover:bg-slate-50 dark:bg-slate-800 dark:hover:bg-slate-700 border border-slate-300 dark:border-slate-700 transition-colors rounded-sm cursor-pointer shadow-2xs"
              >
                <span>Honors &amp; Awards</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('cv')}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-700 hover:text-[#CC0000] dark:text-slate-300 dark:hover:text-red-400 transition-colors cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                <span>2-Page CV</span>
              </button>
            </div>
          </div>

          {/* Right Column: Restored Architectural Portrait Card with Circular Headshot */}
          <div className="lg:col-span-5 xl:col-span-4">
            <div className="bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 rounded-sm p-6 shadow-sm space-y-6">
              {/* Inner Layered Architectural Box */}
              <div className="relative mx-auto max-w-[280px]">
                <div className="aspect-4/5 w-full bg-linear-to-b from-slate-100 to-slate-200 dark:from-slate-700 dark:to-slate-900 rounded-sm overflow-hidden border border-slate-300 dark:border-slate-600 flex flex-col items-center justify-center p-6 text-center relative shadow-inner">
                  {/* Subtle decorative top border line */}
                  <div className="absolute top-0 inset-x-0 h-1 bg-[#CC0000]" />

                  {/* Circular Portrait Container with Newly Uploaded Headshot */}
                  <div className="w-32 h-32 rounded-full overflow-hidden border-2 border-[#CC0000] shadow-sm mb-4 bg-slate-200 dark:bg-slate-800 flex items-center justify-center">
                    {!imgError ? (
                      <img
                        src={PROFILE.headshot}
                        alt="Portrait of Masoud Askarnia, Doctoral Candidate in Instructional Technology at Texas Tech University"
                        referrerPolicy="no-referrer"
                        onError={() => setImgError(true)}
                        className="w-full h-full object-cover object-top"
                      />
                    ) : (
                      <span className="font-serif-academic text-3xl font-bold text-slate-800 dark:text-slate-100">
                        <span className="text-[#CC0000]">M</span>A
                      </span>
                    )}
                  </div>

                  <p className="font-serif-academic text-xl font-bold text-slate-900 dark:text-white leading-tight">
                    Masoud Askarnia
                  </p>
                  <p className="text-xs font-medium text-slate-600 dark:text-slate-300 mt-1">
                    Instructional Technology (EDIT)
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                    Texas Tech University
                  </p>
                </div>

                {/* Bottom-Right TTU Red Academic Rank Badge */}
                <div className="absolute -bottom-3 right-2 bg-[#CC0000] text-white text-[11px] font-semibold tracking-wide px-3 py-1 rounded-sm shadow-sm">
                  Doctoral Candidate
                </div>
              </div>

              {/* Quick-Facts Rows */}
              <div className="pt-2 space-y-2.5 text-xs">
                <div className="flex items-start justify-between gap-3 pb-2 border-b border-slate-200/80 dark:border-slate-700">
                  <span className="text-slate-500 dark:text-slate-400">Institution</span>
                  <span className="font-medium text-slate-900 dark:text-slate-100 text-right">
                    Texas Tech University
                  </span>
                </div>
                <div className="flex items-start justify-between gap-3 pb-2 border-b border-slate-200/80 dark:border-slate-700">
                  <span className="text-slate-500 dark:text-slate-400">Academic Role</span>
                  <span className="font-medium text-slate-900 dark:text-slate-100 text-right">
                    GPTI &amp; Instructional Designer
                  </span>
                </div>
                <div className="flex items-start justify-between gap-3 pb-2 border-b border-slate-200/80 dark:border-slate-700">
                  <span className="text-slate-500 dark:text-slate-400">Leadership</span>
                  <span className="font-medium text-slate-900 dark:text-slate-100 text-right">
                    AERA Liaison · AECT &amp; SERA Officer
                  </span>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <span className="text-slate-500 dark:text-slate-400">Fellowships</span>
                  <span className="font-medium text-[#CC0000] dark:text-red-400 text-right">
                    AECT Cochran Intern · TEACH Fellow
                  </span>
                </div>
              </div>

              {/* Bottom Domain & Direct Inquiry Bar (Anti-Crawler Safe) */}
              <div className="pt-3 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between gap-2 text-xs">
                <a
                  href={PROFILE.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono-code font-semibold text-slate-800 dark:text-slate-200 hover:text-[#CC0000] dark:hover:text-red-400 transition-colors"
                >
                  <Globe className="w-3.5 h-3.5 text-[#CC0000] dark:text-red-400" />
                  <span>{PROFILE.websiteDomain}</span>
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center gap-1 font-semibold text-[#CC0000] dark:text-red-400 hover:underline cursor-pointer"
                >
                  <Send className="w-3 h-3" />
                  <span>Direct Message</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Key Credentials Strip Below Split */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mt-12 pt-8 border-t border-slate-300/70 dark:border-slate-800">
          <div className="bg-white dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-sm p-4">
            <div className="font-serif-academic text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tabular-nums">
              10+ Years
            </div>
            <div className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
              Higher Education Teaching &amp; Design
            </div>
          </div>
          <div className="bg-white dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-sm p-4">
            <div className="font-serif-academic text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tabular-nums">
              2,000+
            </div>
            <div className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
              Undergraduate &amp; Graduate Students Mentored
            </div>
          </div>
          <div className="bg-white dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-sm p-4">
            <div className="font-serif-academic text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              AECT 2026
            </div>
            <div className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
              DELT Awardee &amp; Top 3 Design Finalist
            </div>
          </div>
          <div className="bg-white dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-sm p-4">
            <div className="font-serif-academic text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              AERA &amp; SERA
            </div>
            <div className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
              Outstanding Paper &amp; Top Proposal Honors
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
