import React from 'react';
import { 
  ArrowRight, 
  FileText, 
  Mail, 
  Sparkles, 
  Brain, 
  Code2, 
  Award, 
  BookOpen, 
  Compass,
  CheckCircle2,
  ExternalLink
} from 'lucide-react';
import { PROFILE, RESEARCH_THEMES, RESEARCH_PROJECTS, HONORS_AWARDS } from '../data/academicData';

interface HeroProps {
  onNavigate: (sectionId: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const topHonor = HONORS_AWARDS.find((h) => h.id === 'award-aect-design-2026') || HONORS_AWARDS[0];

  return (
    <section id="home" className="relative pt-8 pb-16 md:pt-14 md:pb-24 overflow-hidden border-b border-slate-200/80 dark:border-slate-800">
      {/* Subtle academic background pattern */}
      <div className="absolute inset-0 -z-10 opacity-30 dark:opacity-10 pointer-events-none">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-red-100 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-10 w-80 h-80 bg-slate-200 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Notification / Distinctions Badge */}
        <div className="flex items-center space-x-2 mb-6">
          <div className="inline-flex items-center space-x-2 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-red-950 dark:text-red-200 bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-900/60 rounded-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-red-700 dark:bg-red-400 animate-pulse"></span>
            <span>AECT 2026 Cochran Leadership Intern &amp; Design Finalist</span>
          </div>
          <span className="text-xs text-slate-500 dark:text-slate-400 hidden sm:inline">
            Texas Tech University College of Education
          </span>
        </div>

        {/* Main Grid: Left Text Column & Right Portrait / Profile Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
          <div className="lg:col-span-8 space-y-6">
            <div>
              <h1 className="font-serif-academic text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.12]">
                Masoud Askarnia
              </h1>
              <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-base sm:text-lg text-slate-700 dark:text-slate-300 font-medium">
                <span className="text-red-900 dark:text-red-400 font-semibold">Doctoral Researcher</span>
                <span className="text-slate-300 dark:text-slate-600">|</span>
                <span>Graduate Instructor (GPTI)</span>
                <span className="text-slate-300 dark:text-slate-600">|</span>
                <span className="text-slate-900 dark:text-slate-200 font-medium">Instructional Technology</span>
              </div>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400 font-mono-code">
                Texas Tech University • College of Education
              </p>
            </div>

            {/* Suggested Tagline */}
            <div className="relative pl-5 border-l-3 border-red-800 dark:border-red-600 py-1">
              <blockquote className="font-serif-academic text-xl sm:text-2xl text-slate-800 dark:text-slate-100 italic leading-snug">
                "{PROFILE.tagline}"
              </blockquote>
            </div>

            {/* Focused Introduction */}
            <p className="text-base sm:text-lg text-slate-700 dark:text-slate-300 leading-relaxed max-w-3xl">
              I am an instructor and doctoral researcher in Instructional Technology at Texas Tech University with over ten years of teaching experience across higher education. My scholarship investigates how artificial intelligence learning companions and adaptive scaffolding can be designed to support self-regulated learning, metacognition, and computational thinking in programming education without short-circuiting critical inquiry.
            </p>

            {/* Prominent Action Links */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => onNavigate('research')}
                className="inline-flex items-center space-x-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white bg-slate-900 hover:bg-red-900 dark:bg-red-800 dark:hover:bg-red-700 transition-colors rounded-xs shadow-xs focus:ring-2 focus:ring-red-700"
              >
                <span>Explore Research</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => onNavigate('cv')}
                className="inline-flex items-center space-x-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-slate-800 dark:text-slate-200 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 border border-slate-300 dark:border-slate-700 transition-colors rounded-xs focus:ring-2 focus:ring-slate-400"
              >
                <FileText className="w-4 h-4 text-slate-600 dark:text-slate-300" />
                <span>View Full CV</span>
              </button>

              <button
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center space-x-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white transition-colors focus:ring-2 focus:ring-slate-400"
              >
                <Mail className="w-4 h-4" />
                <span>Contact Masoud</span>
              </button>
            </div>

            {/* Research metrics & credentials row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-slate-200 dark:border-slate-800">
              <div className="space-y-0.5">
                <div className="font-serif-academic text-2xl font-bold text-slate-900 dark:text-white">10+ Years</div>
                <div className="text-xs text-slate-600 dark:text-slate-400 font-medium">Teaching &amp; Higher Ed</div>
              </div>
              <div className="space-y-0.5">
                <div className="font-serif-academic text-2xl font-bold text-slate-900 dark:text-white">2,000+</div>
                <div className="text-xs text-slate-600 dark:text-slate-400 font-medium">Students Mentored</div>
              </div>
              <div className="space-y-0.5">
                <div className="font-serif-academic text-2xl font-bold text-slate-900 dark:text-white">AECT 2026</div>
                <div className="text-xs text-slate-600 dark:text-slate-400 font-medium">Top 3 Design Finalist</div>
              </div>
              <div className="space-y-0.5">
                <div className="font-serif-academic text-2xl font-bold text-slate-900 dark:text-white">AERA &amp; SERA</div>
                <div className="text-xs text-slate-600 dark:text-slate-400 font-medium">Paper &amp; Proposal Honors</div>
              </div>
            </div>
          </div>

          {/* Right Column: Scholarly Portrait / Affiliation Card */}
          <div className="lg:col-span-4">
            <div className="bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-sm p-6 shadow-sm space-y-6">
              {/* Professional Academic Portrait Placeholder with clean architectural frame */}
              <div className="relative group mx-auto max-w-[280px]">
                <div className="aspect-4/5 w-full bg-linear-to-b from-slate-100 to-slate-200 dark:from-slate-700 dark:to-slate-900 rounded-sm overflow-hidden border border-slate-300 dark:border-slate-600 flex flex-col items-center justify-center p-6 text-center relative shadow-inner">
                  {/* Subtle scholarly watermark */}
                  <div className="absolute inset-0 bg-radial from-transparent to-black/10 dark:to-black/30 pointer-events-none"></div>

                  <div className="w-24 h-24 rounded-full bg-slate-900 dark:bg-slate-800 border-2 border-red-700/60 dark:border-red-500/60 flex items-center justify-center text-white font-serif-academic text-2xl font-bold mb-4 shadow-sm">
                    MA
                  </div>
                  <h3 className="font-serif-academic font-bold text-slate-900 dark:text-white text-base">
                    Masoud Askarnia
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                    Instructional Technology (EDIT)
                  </p>
                  <p className="text-[11px] text-red-800 dark:text-red-400 font-mono-code font-semibold mt-0.5">
                    Texas Tech University
                  </p>

                  <div className="mt-4 pt-3 border-t border-slate-300/80 dark:border-slate-600/80 w-full text-[11px] text-slate-500 dark:text-slate-400 leading-tight">
                    Professional Portrait
                  </div>
                </div>

                <div className="absolute -bottom-3 right-2 bg-red-900 text-white text-[10px] uppercase font-mono-code font-bold tracking-wider px-2 py-0.5 rounded-xs shadow-xs">
                  Ph.D. Candidate
                </div>
              </div>

              {/* Fast Affiliation Quick-Facts */}
              <div className="space-y-3 pt-2 text-xs border-t border-slate-200 dark:border-slate-700">
                <div className="flex items-start justify-between">
                  <span className="text-slate-500 dark:text-slate-400 font-medium">Institution</span>
                  <span className="text-slate-900 dark:text-slate-200 font-semibold text-right">Texas Tech University</span>
                </div>
                <div className="flex items-start justify-between">
                  <span className="text-slate-500 dark:text-slate-400 font-medium">Academic Role</span>
                  <span className="text-slate-900 dark:text-slate-200 font-semibold text-right">Instructor (GPTI) &amp; RA</span>
                </div>
                <div className="flex items-start justify-between">
                  <span className="text-slate-500 dark:text-slate-400 font-medium">Leadership</span>
                  <span className="text-red-900 dark:text-red-400 font-semibold text-right">EGSO President | AERA Liaison</span>
                </div>
                <div className="flex items-start justify-between">
                  <span className="text-slate-500 dark:text-slate-400 font-medium">Fellowship</span>
                  <span className="text-slate-900 dark:text-slate-200 font-semibold text-right">TEACH Fellow (2026–2027)</span>
                </div>
              </div>

              {/* Verified academic email link */}
              <a
                href={PROFILE.links.email}
                className="w-full inline-flex items-center justify-center space-x-2 py-2 px-3 text-xs font-semibold text-slate-800 dark:text-slate-200 bg-slate-100 hover:bg-slate-200 dark:bg-slate-700/60 dark:hover:bg-slate-700 rounded-xs transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-red-800 dark:text-red-400" />
                <span>M.Askarnia@ttu.edu</span>
              </a>
            </div>
          </div>
        </div>

        {/* THREE CONCISE RESEARCH FOCUS CARDS (As requested) */}
        <div className="mt-16 pt-12 border-t border-slate-200 dark:border-slate-800">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-xs font-bold uppercase tracking-widest text-red-800 dark:text-red-400 font-mono-code mb-2">
              Core Scholarly Focus
            </h2>
            <h3 className="font-serif-academic text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              Primary Research Pillars
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
              Investigating the intersection of emerging artificial intelligence, cognitive self-regulation, and computing education.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1 */}
            <div className="bg-white dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 rounded-sm p-6 hover:border-red-700 dark:hover:border-red-500 transition-all shadow-xs flex flex-col justify-between group">
              <div>
                <div className="w-10 h-10 rounded-sm bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-900/50 flex items-center justify-center text-red-800 dark:text-red-400 mb-4 group-hover:scale-105 transition-transform">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h4 className="font-serif-academic text-lg font-bold text-slate-900 dark:text-white mb-2">
                  AI-Enhanced Learning &amp; Scaffolding
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                  Designing adaptive AI conversational tutors that deliver calibrated instructional assistance, fostering sustained critical thinking without prematurely solving core cognitive hurdles.
                </p>
                <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
                  <li className="flex items-center space-x-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-red-700 dark:text-red-400 shrink-0" />
                    <span>LLM pedagogical tutoring architectures</span>
                  </li>
                  <li className="flex items-center space-x-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-red-700 dark:text-red-400 shrink-0" />
                    <span>Automated vs. human feedback impact</span>
                  </li>
                </ul>
              </div>
              <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                <span className="font-mono-code text-[11px] text-slate-600 dark:text-slate-400">AECT Award 2026</span>
                <button
                  onClick={() => onNavigate('research')}
                  className="text-red-800 dark:text-red-400 hover:underline inline-flex items-center space-x-1"
                >
                  <span>Read studies</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-white dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 rounded-sm p-6 hover:border-red-700 dark:hover:border-red-500 transition-all shadow-xs flex flex-col justify-between group">
              <div>
                <div className="w-10 h-10 rounded-sm bg-slate-100 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 flex items-center justify-center text-slate-800 dark:text-slate-200 mb-4 group-hover:scale-105 transition-transform">
                  <Brain className="w-5 h-5" />
                </div>
                <h4 className="font-serif-academic text-lg font-bold text-slate-900 dark:text-white mb-2">
                  Self-Regulated Learning &amp; Metacognition
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                  Examining how learners monitor their understanding, regulate cognitive effort, and formulate queries when working with intelligent learning environments and code editors.
                </p>
                <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
                  <li className="flex items-center space-x-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-red-700 dark:text-red-400 shrink-0" />
                    <span>Behavioral &amp; reflective log analysis</span>
                  </li>
                  <li className="flex items-center space-x-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-red-700 dark:text-red-400 shrink-0" />
                    <span>Design vs. debugging metacognitive paths</span>
                  </li>
                </ul>
              </div>
              <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                <span className="font-mono-code text-[11px] text-slate-600 dark:text-slate-400">SSRN / AECT 2026</span>
                <button
                  onClick={() => onNavigate('research')}
                  className="text-red-800 dark:text-red-400 hover:underline inline-flex items-center space-x-1"
                >
                  <span>Read studies</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-white dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 rounded-sm p-6 hover:border-red-700 dark:hover:border-red-500 transition-all shadow-xs flex flex-col justify-between group">
              <div>
                <div className="w-10 h-10 rounded-sm bg-slate-100 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 flex items-center justify-center text-slate-800 dark:text-slate-200 mb-4 group-hover:scale-105 transition-transform">
                  <Code2 className="w-5 h-5" />
                </div>
                <h4 className="font-serif-academic text-lg font-bold text-slate-900 dark:text-white mb-2">
                  Computational Thinking &amp; Programming
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                  Investigating troubleshooting habits, debugging behaviors, and performance predictors in block-based environments, accompanied by Open Educational Resource interventions.
                </p>
                <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
                  <li className="flex items-center space-x-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-red-700 dark:text-red-400 shrink-0" />
                    <span>Block-based debugging strategy empirical models</span>
                  </li>
                  <li className="flex items-center space-x-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-red-700 dark:text-red-400 shrink-0" />
                    <span>$2,000 OER Course Redesign Grant</span>
                  </li>
                </ul>
              </div>
              <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                <span className="font-mono-code text-[11px] text-slate-600 dark:text-slate-400">J. Applied Inst. Design</span>
                <button
                  onClick={() => onNavigate('research')}
                  className="text-red-800 dark:text-red-400 hover:underline inline-flex items-center space-x-1"
                >
                  <span>Read studies</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* FEATURED WORK HIGHLIGHT SECTION */}
        <div className="mt-14 pt-10 border-t border-slate-200 dark:border-slate-800">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-red-800 dark:text-red-400 font-mono-code">
                Selected Scholarly Highlights
              </span>
              <h3 className="font-serif-academic text-2xl font-bold text-slate-900 dark:text-white mt-1">
                Featured Research &amp; Instructional Design
              </h3>
            </div>
            <button
              onClick={() => onNavigate('publications')}
              className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 hover:text-red-800 dark:hover:text-red-400 inline-flex items-center space-x-1 mt-2 sm:mt-0"
            >
              <span>View all publications ({20}+)</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {RESEARCH_PROJECTS.slice(0, 2).map((project) => (
              <div
                key={project.id}
                className="bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 p-6 rounded-sm space-y-4 hover:shadow-xs transition-shadow"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono-code uppercase font-semibold text-red-800 dark:text-red-400 bg-red-50 dark:bg-red-950/50 px-2 py-0.5 rounded-xs border border-red-200 dark:border-red-900/50">
                    {project.statusBadge}
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                    {project.shortTag}
                  </span>
                </div>

                <h4 className="font-serif-academic text-lg font-bold text-slate-900 dark:text-white leading-snug">
                  {project.title}
                </h4>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {project.problem}
                </p>

                <div className="pt-2 border-t border-slate-100 dark:border-slate-700 text-xs flex items-center justify-between">
                  <span className="text-slate-500 dark:text-slate-400 italic">
                    {project.relatedPublication}
                  </span>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-red-800 dark:text-red-400 hover:underline inline-flex items-center space-x-1 font-semibold"
                    >
                      <span>Read</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
