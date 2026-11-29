import React, { useState } from 'react';
import { ChevronDown, ChevronUp, GraduationCap } from 'lucide-react';
import { EDUCATION_HISTORY } from '../data/academicData';

export const About: React.FC = () => {
  const [expandedDegreeIdx, setExpandedDegreeIdx] = useState<number | null>(null);

  return (
    <section
      id="about"
      className="py-16 md:py-22 border-b border-slate-200 dark:border-slate-800 bg-[#FAFAFB] dark:bg-slate-900/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-10">
          <div className="text-xs font-semibold tracking-wider text-[#CC0000] dark:text-red-400 font-mono-code mb-2">
            Academic Biography
          </div>
          <h2 className="font-serif-academic text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
            About &amp; Scholarly Trajectory
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Full Third-Person Biography Upfront (Teaching & Design Elevated) */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 rounded-sm p-6 sm:p-8 space-y-5 shadow-xs">
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed">
              Masoud Askarnia is a Doctoral Candidate and Graduate Part-Time Instructor (GPTI) in Instructional Technology within the College of Education at Texas Tech University. Bringing together a B.Sc. in Information Technology Engineering, an M.Sc. in Information Technology Management, and doctoral training in educational technology, his work bridges technical systems engineering with empirical classroom pedagogy.
            </p>

            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed">
              Across more than a decade of higher education teaching and instructional design experience in computing, management information systems, and operations research, he has mentored over 2,000 undergraduate and graduate learners—including pre-service teachers, non-computer-science majors, and students requiring specialized learning accommodations. At Texas Tech University, he serves as an Instructional Designer with the Center for Research in Education and Advanced Technologies (CREAT) and previously with the Center for Innovation in E-Learning (CIEL), developing accessible multimedia courseware, Open Educational Resources (OER), and custom JavaScript learning analytics pipelines.
            </p>

            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed">
              Grounded in a <strong className="font-semibold text-slate-900 dark:text-white">scaffolding and minimalist instructional design perspective</strong>, his research examines how generative AI learning companions can be deliberately constrained to support metacognition, self-regulated learning, and systematic debugging rather than replacing productive cognitive struggle. By reducing extraneous interface clutter and offering calibrated, step-by-step prompts, his designs keep active problem-solving and epistemic agency with the learner.
            </p>
          </div>

          {/* Right Column: Formal Education (No GPAs, expandable coursework) */}
          <div className="lg:col-span-5 bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 rounded-sm p-6 sm:p-7 space-y-5 shadow-xs">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-700">
              <div className="flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-[#CC0000] dark:text-red-400" />
                <h3 className="font-serif-academic text-xl font-bold text-slate-900 dark:text-white">
                  Education
                </h3>
              </div>
              <span className="text-xs font-mono-code text-slate-500 dark:text-slate-400">
                Academic Degrees
              </span>
            </div>

            <div className="divide-y divide-slate-200/80 dark:divide-slate-700/80">
              {EDUCATION_HISTORY.map((edu, idx) => {
                const isOpen = expandedDegreeIdx === idx;
                return (
                  <div key={idx} className="py-4 first:pt-0 last:pb-0 space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-xs font-mono-code">
                      <span className="font-semibold text-[#CC0000] dark:text-red-400">{edu.period}</span>
                      {edu.status && (
                        <span className="text-slate-600 dark:text-slate-300">{edu.status}</span>
                      )}
                    </div>

                    <h4 className="font-serif-academic text-base font-bold text-slate-900 dark:text-white leading-snug">
                      {edu.degree}
                    </h4>

                    {edu.subfield && (
                      <p className="text-xs font-medium text-slate-700 dark:text-slate-300">
                        {edu.subfield}
                      </p>
                    )}

                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      {edu.institution} · {edu.location}
                    </p>

                    {edu.notes && (
                      <p className="text-xs text-slate-600 dark:text-slate-300 italic">
                        {edu.notes}
                      </p>
                    )}

                    {edu.coursework && edu.coursework.length > 0 && (
                      <div className="pt-1">
                        <button
                          type="button"
                          onClick={() => setExpandedDegreeIdx(isOpen ? null : idx)}
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-600 hover:text-[#CC0000] dark:text-slate-400 dark:hover:text-red-400 cursor-pointer"
                        >
                          <span>{isOpen ? 'Hide coursework' : 'View selected coursework'}</span>
                          {isOpen ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                        </button>
                        {isOpen && (
                          <ul className="mt-2 space-y-1 text-xs text-slate-600 dark:text-slate-300 pl-3 border-l border-slate-200 dark:border-slate-700">
                            {edu.coursework.map((course, cIdx) => (
                              <li key={cIdx}>{course}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
