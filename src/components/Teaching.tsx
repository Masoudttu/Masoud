import React from 'react';
import { 
  BookOpen, 
  Layers, 
  Laptop, 
  CheckCircle2, 
  Sparkles, 
  Code2, 
  Award,
  Users,
  Compass,
  FileCode,
  Lightbulb
} from 'lucide-react';
import { TEACHING_EXPERIENCE, INSTRUCTIONAL_ARTIFACTS } from '../data/academicData';

export const Teaching: React.FC = () => {
  return (
    <section id="teaching" className="py-16 md:py-24 border-b border-slate-200/80 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="text-xs font-bold uppercase tracking-widest text-red-800 dark:text-red-400 font-mono-code mb-2">
            Pedagogical Praxis &amp; Course Architecture
          </div>
          <h2 className="font-serif-academic text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
            Teaching &amp; Instructional Design
          </h2>
          <p className="mt-3 text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            Presenting teaching as an integral dimension of scholarly inquiry: designing active, scaffolded computing environments that empower diverse learners to develop critical thinking and problem-solving self-efficacy.
          </p>
        </div>

        {/* Teaching Philosophy Callout Box */}
        <div className="bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 rounded-sm p-7 sm:p-8 shadow-xs mb-16 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1.5 h-full bg-red-800 dark:bg-red-600"></div>
          <div className="max-w-4xl space-y-4">
            <div className="flex items-center space-x-2">
              <span className="text-xs font-mono-code uppercase font-bold text-red-800 dark:text-red-400">
                Instructional Philosophy Statement
              </span>
              <span className="text-slate-300 dark:text-slate-600">|</span>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                TEACH Fellow (2026–2027) &amp; Excellence in Teaching Nominee
              </span>
            </div>

            <h3 className="font-serif-academic text-2xl font-bold text-slate-900 dark:text-white leading-snug">
              "Scaffolding Autonomous Problem Solvers in Technology-Rich Environments"
            </h3>

            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              My instructional philosophy centers on the conviction that learning computing and emerging technologies should be transformative rather than intimidating. Teaching over 2,000 diverse students across the past decade—including pre-service teachers, non-technical undergraduates, and students requiring specialized accommodations—has reinforced that genuine mastery emerges when learners feel supported to hypothesize, test, fail safely, and systematically debug.
            </p>

            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              In an era where generative AI models can effortlessly produce working code snippets, my pedagogical role shifts from disseminating answers to cultivating metacognitive oversight. I structure courses around low-floor, high-ceiling challenges, open educational resources (OER), and graduated AI prompt scaffolding that guides student discovery while keeping cognitive ownership squarely in the hands of the learner.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 border-t border-slate-200 dark:border-slate-700/80">
              <div className="space-y-1">
                <span className="text-xs font-bold text-slate-900 dark:text-white flex items-center space-x-1.5">
                  <CheckCircle2 className="w-4 h-4 text-red-700 dark:text-red-400" />
                  <span>Cognitive Scaffolding</span>
                </span>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Stepwise support fading as learner confidence and independence expand.
                </p>
              </div>

              <div className="space-y-1">
                <span className="text-xs font-bold text-slate-900 dark:text-white flex items-center space-x-1.5">
                  <CheckCircle2 className="w-4 h-4 text-red-700 dark:text-red-400" />
                  <span>Inclusive Universal Design</span>
                </span>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Multimodal delivery, screen-reader parity, and zero-cost OER course materials.
                </p>
              </div>

              <div className="space-y-1">
                <span className="text-xs font-bold text-slate-900 dark:text-white flex items-center space-x-1.5">
                  <CheckCircle2 className="w-4 h-4 text-red-700 dark:text-red-400" />
                  <span>Evidence-Based Reflection</span>
                </span>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Iterative pedagogical improvement grounded in student feedback and interaction analytics.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Selected Courses Taught & Instructional Roles */}
        <div className="space-y-6 mb-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-red-800 dark:text-red-400 font-mono-code">
                Classroom Experience
              </span>
              <h3 className="font-serif-academic text-2xl font-bold text-slate-900 dark:text-white mt-1">
                Selected Courses &amp; University Appointments
              </h3>
            </div>
            <span className="text-xs font-mono-code text-slate-500 dark:text-slate-400 mt-1 sm:mt-0">
              10+ Years Instructional Record
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TEACHING_EXPERIENCE.map((exp) => (
              <div
                key={exp.id}
                className="bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-sm p-6 shadow-xs flex flex-col justify-between space-y-4 hover:border-slate-400 dark:hover:border-slate-500 transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono-code font-bold text-red-800 dark:text-red-400 bg-red-50 dark:bg-red-950/60 px-2 py-0.5 rounded-xs border border-red-200 dark:border-red-900/50">
                      {exp.period}
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                      {exp.institution.split(',')[0]}
                    </span>
                  </div>

                  <h4 className="font-serif-academic text-lg font-bold text-slate-900 dark:text-white leading-tight">
                    {exp.courseTitle}
                  </h4>

                  <div className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                    Role: {exp.role}
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    <strong className="text-slate-700 dark:text-slate-300">Audience: </strong>
                    {exp.audience}
                  </p>

                  <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                    {exp.description}
                  </p>

                  <div className="pt-2 border-t border-slate-100 dark:border-slate-700/80">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 font-mono-code block mb-1.5">
                      Instructional &amp; Design Innovations
                    </span>
                    <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                      {exp.innovations.map((inno, i) => (
                        <li key={i} className="flex items-start space-x-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-red-700 dark:text-red-400 shrink-0 mt-0.5" />
                          <span>{inno}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* INSTRUCTIONAL DESIGN ARTIFACTS / VISUAL PROJECT CARDS */}
        <div className="space-y-6">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-widest text-red-800 dark:text-red-400 font-mono-code">
              Design Portfolio
            </span>
            <h3 className="font-serif-academic text-2xl font-bold text-slate-900 dark:text-white mt-1">
              Instructional Design &amp; Technology Artifacts
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              Engineered multimedia prototypes, custom tracking architectures, and specialized curricula demonstrating research-grounded instructional design.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {INSTRUCTIONAL_ARTIFACTS.map((artifact) => (
              <div
                key={artifact.id}
                className="bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-sm overflow-hidden shadow-xs hover:border-slate-400 dark:hover:border-slate-500 transition-colors flex flex-col justify-between"
              >
                {/* Visual Artifact Schematic / Diagram Placeholder with elegant architectural styling */}
                <div className="h-44 bg-linear-to-br from-slate-100 via-slate-50 to-slate-200 dark:from-slate-800 dark:via-slate-900 dark:to-slate-800 border-b border-slate-200 dark:border-slate-700 p-5 flex flex-col justify-between relative group">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono-code uppercase font-bold tracking-wider px-2 py-0.5 bg-white/90 dark:bg-slate-800/90 rounded-xs border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300">
                      {artifact.type}
                    </span>
                    <span className="text-[10px] font-mono-code text-slate-500 dark:text-slate-400">
                      Instructional Architecture
                    </span>
                  </div>

                  {/* Clean schematic diagram visual representation */}
                  <div className="text-center space-y-1">
                    <div className="w-10 h-10 mx-auto rounded-sm bg-slate-900 dark:bg-slate-700 text-red-600 dark:text-red-400 flex items-center justify-center font-bold text-lg border border-slate-700">
                      <FileCode className="w-5 h-5 text-white" />
                    </div>
                    <div className="font-serif-academic text-sm font-bold text-slate-900 dark:text-slate-100">
                      {artifact.title}
                    </div>
                    <div className="text-[11px] text-slate-500 font-mono-code">
                      Interactive Prototype / Design Artifact
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-1">
                    {artifact.technologies.slice(0, 3).map((tech, idx) => (
                      <span key={idx} className="text-[10px] font-mono-code px-1.5 py-0.2 bg-white/80 dark:bg-slate-700/80 text-slate-600 dark:text-slate-300 rounded-xs">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Content body */}
                <div className="p-6 space-y-4">
                  <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                    {artifact.description}
                  </p>

                  <div className="space-y-1 text-xs">
                    <span className="font-bold uppercase tracking-wider text-[10px] text-slate-500 dark:text-slate-400 font-mono-code block">
                      Pedagogical Focus
                    </span>
                    <p className="text-slate-700 dark:text-slate-300">
                      {artifact.pedagogicalFocus}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 dark:border-slate-700/80 text-xs">
                    <span className="font-bold uppercase tracking-wider text-[10px] text-red-800 dark:text-red-400 font-mono-code block mb-0.5">
                      Empirical Implementation
                    </span>
                    <p className="text-slate-600 dark:text-slate-400 italic">
                      {artifact.evidence}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
