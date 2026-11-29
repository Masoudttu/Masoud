import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Maximize2 } from 'lucide-react';
import {
  TEACHING_EXPERIENCE,
  INSTRUCTIONAL_ARTIFACTS,
  PROFESSIONAL_DEVELOPMENT,
} from '../data/academicData';
import { ImageLightbox, LightboxItem } from './ImageLightbox';

export const Teaching: React.FC = () => {
  const [expandedCourseId, setExpandedCourseId] = useState<string | null>(null);
  const [expandedArtifactId, setExpandedArtifactId] = useState<string | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const pdLightboxItems: LightboxItem[] = PROFESSIONAL_DEVELOPMENT.map((cert) => ({
    title: cert.title,
    subtitle: cert.organization,
    year: cert.date,
    description: cert.description,
    imageSrc: cert.imageSrc,
    imageAlt: cert.imageAlt,
  }));

  return (
    <section
      id="teaching"
      className="py-16 md:py-22 border-b border-slate-200 dark:border-slate-800 bg-[#F3F4F6] dark:bg-slate-900"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Section Header */}
        <div className="max-w-3xl">
          <div className="text-xs font-semibold tracking-wider text-[#CC0000] dark:text-red-400 font-mono-code mb-2">
            Pedagogy &amp; Course Architecture
          </div>
          <h2 className="font-serif-academic text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
            Teaching, Instructional Design &amp; Development
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Designing minimalist, scaffolded computing environments that cultivate self-efficacy, universal accessibility, and independent problem-solving across diverse learners.
          </p>
        </div>

        {/* Teaching Philosophy Statement */}
        <div className="bg-white dark:bg-slate-800/90 border border-slate-200/90 dark:border-slate-700 rounded-sm p-6 sm:p-8 space-y-4 shadow-xs">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
            <span className="font-semibold text-[#CC0000] dark:text-red-400">
              Instructional Philosophy
            </span>
            <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">·</span>
            <span className="text-slate-600 dark:text-slate-400">
              TEACH Fellow (2026–2027) &amp; Excellence in Graduate Teaching Nominee
            </span>
          </div>

          <h3 className="font-serif-academic text-2xl font-bold text-slate-900 dark:text-white leading-snug">
            Scaffolding &amp; Minimalist Design for Autonomous Problem Solvers
          </h3>

          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed max-w-4xl">
            Across more than a decade of teaching over 2,000 undergraduate and graduate learners, Masoud Askarnia’s pedagogy integrates a scaffolding and minimalist design perspective that preserves cognitive ownership for the student. Rather than positioning generative AI as a shortcut for finished code or overloading screens with extraneous elements, courses combine Open Educational Resources (OER), Universal Design for Learning (UDL), and calibrated scaffolding that guides students as they hypothesize, test, and systematically debug.
          </p>
        </div>

        {/* Courses & University Appointments */}
        <div className="space-y-6">
          <div>
            <h3 className="font-serif-academic text-2xl font-bold text-slate-900 dark:text-white">
              Courses &amp; Instructional Appointments
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
              Click any appointment to inspect specific pedagogical innovations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {TEACHING_EXPERIENCE.map((exp) => {
              const isOpen = expandedCourseId === exp.id;
              return (
                <div
                  key={exp.id}
                  className="bg-white dark:bg-slate-800/90 border border-slate-200/90 dark:border-slate-700 rounded-sm p-6 flex flex-col justify-between space-y-4 shadow-xs"
                >
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-[#CC0000] dark:text-red-400">
                        {exp.role}
                      </span>
                      <span className="font-mono-code text-slate-500 dark:text-slate-400 tabular-nums">
                        {exp.period}
                      </span>
                    </div>

                    <h4 className="font-serif-academic text-xl font-bold text-slate-900 dark:text-white leading-snug">
                      {exp.courseTitle}
                    </h4>

                    <p className="text-xs font-medium text-slate-700 dark:text-slate-300">
                      {exp.institution}
                    </p>

                    <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed">
                      {exp.description}
                    </p>

                    {isOpen && (
                      <div className="pt-3 border-t border-slate-200 dark:border-slate-700 space-y-2 text-xs text-slate-600 dark:text-slate-300">
                        <div>
                          <span className="font-semibold text-slate-800 dark:text-slate-200">Audience: </span>
                          {exp.audience}
                        </div>
                        <div>
                          <span className="font-semibold text-slate-800 dark:text-slate-200 block mb-1">
                            Instructional Innovations
                          </span>
                          <ul className="space-y-1 pl-3 border-l border-slate-200 dark:border-slate-700">
                            {exp.innovations.map((inno, i) => (
                              <li key={i}>{inno}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setExpandedCourseId(isOpen ? null : exp.id)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#CC0000] dark:text-red-400 hover:underline self-start cursor-pointer"
                  >
                    <span>{isOpen ? 'Hide Innovations' : 'View Innovations & Audience'}</span>
                    {isOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Instructional Design Artifacts */}
        <div className="space-y-6">
          <div>
            <h3 className="font-serif-academic text-2xl font-bold text-slate-900 dark:text-white">
              Instructional Design Artifacts
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
              Engineered multimedia prototypes, learning analytics hooks, and accessible curricula.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {INSTRUCTIONAL_ARTIFACTS.map((artifact) => {
              const isOpen = expandedArtifactId === artifact.id;
              return (
                <div
                  key={artifact.id}
                  className="bg-white dark:bg-slate-800/80 border border-slate-200/90 dark:border-slate-700 rounded-sm p-6 flex flex-col justify-between space-y-3 shadow-xs"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-slate-800 dark:text-slate-200">
                        {artifact.type}
                      </span>
                      <span className="font-mono-code text-[11px] text-slate-500 dark:text-slate-400">
                        {artifact.technologies.join(' · ')}
                      </span>
                    </div>

                    <h4 className="font-serif-academic text-lg font-bold text-slate-900 dark:text-white leading-snug">
                      {artifact.title}
                    </h4>

                    <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed">
                      {artifact.description}
                    </p>

                    {isOpen && (
                      <div className="pt-3 border-t border-slate-200 dark:border-slate-700 space-y-2 text-xs text-slate-600 dark:text-slate-300">
                        <div>
                          <span className="font-semibold text-slate-800 dark:text-slate-200">Pedagogical Focus: </span>
                          {artifact.pedagogicalFocus}
                        </div>
                        <div>
                          <span className="font-semibold text-slate-800 dark:text-slate-200">Implementation: </span>
                          {artifact.evidence}
                        </div>
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setExpandedArtifactId(isOpen ? null : artifact.id)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#CC0000] dark:text-red-400 hover:underline self-start cursor-pointer"
                  >
                    <span>{isOpen ? 'Hide Focus' : 'Pedagogical Focus & Evidence'}</span>
                    {isOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Professional Development & Workshop Certificates */}
        <div className="pt-10 border-t border-slate-300/70 dark:border-slate-800 space-y-6">
          <div>
            <span className="text-xs font-semibold text-[#CC0000] dark:text-red-400 font-mono-code">
              Workshops &amp; Training
            </span>
            <h3 className="font-serif-academic text-2xl font-bold text-slate-900 dark:text-white mt-1">
              Professional Development
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
              Completed institutional research, STEM literacy, and responsible AI training certifications. Click to enlarge.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {PROFESSIONAL_DEVELOPMENT.map((cert, idx) => (
              <button
                key={cert.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group text-left bg-white dark:bg-slate-800/90 border border-slate-200/90 dark:border-slate-700 rounded-sm overflow-hidden hover:border-slate-400 dark:hover:border-slate-500 transition-colors flex flex-col cursor-pointer shadow-xs"
              >
                <div className="relative aspect-4/3 w-full bg-slate-100 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700 overflow-hidden">
                  <img
                    src={cert.imageSrc}
                    alt={cert.imageAlt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain p-2 transition-transform duration-200 group-hover:scale-[1.03]"
                  />
                  <span className="absolute bottom-2 right-2 p-1.5 bg-slate-900/75 text-white rounded-xs opacity-80 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-3 h-3" />
                  </span>
                </div>

                <div className="p-4 space-y-1">
                  <div className="text-[11px] font-mono-code text-slate-500 dark:text-slate-400">
                    {cert.date}
                  </div>
                  <h4 className="font-serif-academic text-base font-bold text-slate-900 dark:text-white leading-snug">
                    {cert.title}
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    {cert.organization}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      <ImageLightbox
        items={pdLightboxItems}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(idx) => setLightboxIndex(idx)}
      />
    </section>
  );
};
