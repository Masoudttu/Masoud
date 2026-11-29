import React, { useState } from 'react';
import { FileText, Printer, Mail, X } from 'lucide-react';
import {
  PROFILE,
  EDUCATION_HISTORY,
  PUBLICATIONS,
  FEATURED_AWARDS,
  ADDITIONAL_HONORS,
  LEADERSHIP_ROLES,
  TEACHING_EXPERIENCE,
  Publication,
} from '../data/academicData';

interface CVSectionProps {
  onRequestFullCV?: () => void;
}

const formatCVStatus = (status: Publication['status']): string => {
  switch (status) {
    case 'published':
      return 'Published';
    case 'presented':
      return 'Presented';
    case 'accepted':
      return 'Accepted';
    case 'proposal_accepted':
      return 'Proposal Accepted';
    case 'proposal_approved':
      return 'Proposal Approved';
    case 'under_review':
      return 'Under Review';
    case 'in_progress':
      return 'In Progress';
  }
};

export const CVSection: React.FC<CVSectionProps> = ({ onRequestFullCV }) => {
  const [showTwoPageCV, setShowTwoPageCV] = useState(false);

  const publishedWorks = PUBLICATIONS.filter((p) => p.status === 'published');
  const acceptedAndAwardedWorks = PUBLICATIONS.filter(
    (p) =>
      p.id === 'pub-sera-2026-nmf' ||
      p.status === 'proposal_accepted' ||
      p.status === 'proposal_approved'
  );
  const workingAndReviewWorks = PUBLICATIONS.filter(
    (p) => p.status === 'in_progress' || p.status === 'under_review'
  ).slice(0, 4);

  const keyLeadership = LEADERSHIP_ROLES.filter((r) => r.featured).slice(0, 6);

  return (
    <section
      id="cv"
      className="py-16 md:py-20 border-b border-slate-200 dark:border-slate-800 bg-[#FAFAFB] dark:bg-slate-900/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white dark:bg-slate-800/90 border border-slate-200/90 dark:border-slate-700 rounded-sm p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8 shadow-xs">
          <div className="max-w-2xl space-y-2.5">
            <div className="text-xs font-semibold tracking-wider text-[#CC0000] dark:text-red-400 font-mono-code">
              Curriculum Vitae
            </div>
            <h2 className="font-serif-academic text-3xl font-bold text-slate-900 dark:text-white">
              Two-Page Academic Summary CV
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Generate a concise, print-ready two-page CV compiled directly from the scholarship, teaching, leadership, and honors featured on this site—or send a direct inquiry to request a complete curriculum vitae.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setShowTwoPageCV(true)}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#CC0000] hover:bg-[#A60000] rounded-sm transition-colors cursor-pointer shadow-xs"
            >
              <FileText className="w-4 h-4" />
              <span>Preview 2-Page CV</span>
            </button>

            <button
              type="button"
              onClick={onRequestFullCV}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-800 dark:text-slate-200 bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 border border-slate-200 dark:border-slate-600 rounded-sm transition-colors cursor-pointer"
            >
              <Mail className="w-4 h-4" />
              <span>Request Full CV</span>
            </button>
          </div>
        </div>
      </div>

      {/* Interactive 2-Page Printable CV Modal */}
      {showTwoPageCV && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Two-Page Academic Curriculum Vitae"
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-xs overflow-y-auto p-4 sm:p-8"
          onClick={() => setShowTwoPageCV(false)}
        >
          <div
            className="max-w-4xl mx-auto bg-white text-slate-900 rounded-sm shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Controls (Hidden on Print) */}
            <div className="flex items-center justify-between gap-4 px-6 py-4 bg-slate-100 border-b border-slate-200 no-print">
              <div className="text-xs font-semibold text-slate-700">
                2-Page Academic Summary CV · Optimized for Letter / A4 Print &amp; Save as PDF
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold text-white bg-[#CC0000] hover:bg-[#A60000] rounded-sm transition-colors cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print / Save as PDF</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowTwoPageCV(false)}
                  aria-label="Close CV preview"
                  className="p-1.5 text-slate-600 hover:text-slate-900 hover:bg-slate-200 rounded-sm cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Printable 2-Page Sheet */}
            <div id="printable-cv-sheet" className="p-8 sm:p-12 space-y-5 text-[12px] leading-relaxed text-slate-800">
              {/* Header */}
              <div className="border-b-2 border-slate-900 pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                <div>
                  <h1 className="font-serif-academic text-3xl font-bold text-slate-900">
                    Masoud Askarnia
                  </h1>
                  <p className="text-sm font-semibold text-[#CC0000] mt-0.5">
                    Doctoral Candidate in Instructional Technology · Graduate Part-Time Instructor (GPTI)
                  </p>
                  <p className="text-xs text-slate-600">
                    Department of Curriculum &amp; Instruction · College of Education · Texas Tech University
                  </p>
                </div>
                <div className="text-xs font-mono-code text-slate-600 sm:text-right">
                  <div className="font-semibold text-slate-900">{PROFILE.websiteDomain}</div>
                  <div>{PROFILE.location}</div>
                </div>
              </div>

              {/* Research Focus */}
              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#CC0000] border-b border-slate-200 pb-1 mb-2">
                  Research Interests &amp; Design Perspective
                </h2>
                <p className="text-slate-700">
                  AI-Enhanced Learning &amp; Minimalist Scaffolding · Self-Regulated Learning &amp; Metacognition · Computational Thinking &amp; Programming Education · Learning Analytics &amp; Topic Modeling (LDA &amp; NMF)
                </p>
              </div>

              {/* Education */}
              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#CC0000] border-b border-slate-200 pb-1 mb-2">
                  Education
                </h2>
                <div className="space-y-1.5">
                  {EDUCATION_HISTORY.map((edu, i) => (
                    <div key={i} className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <span className="font-semibold text-slate-900">{edu.degree}</span>
                        {edu.status && <span className="text-slate-600"> ({edu.status})</span>}
                        <span className="text-slate-600"> — {edu.institution}</span>
                      </div>
                      <span className="font-mono-code text-[11px] text-slate-500">{edu.period}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Teaching & Instructional Design */}
              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#CC0000] border-b border-slate-200 pb-1 mb-2">
                  Academic &amp; Instructional Appointments
                </h2>
                <div className="space-y-1.5">
                  {TEACHING_EXPERIENCE.map((t) => (
                    <div key={t.id} className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <span className="font-semibold text-slate-900">{t.role}</span>
                        <span className="text-slate-600"> — {t.courseTitle} ({t.institution.split(',')[0]})</span>
                      </div>
                      <span className="font-mono-code text-[11px] text-slate-500">{t.period}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Published Journal Articles & Proceedings */}
              <div style={{ breakInside: 'avoid' }}>
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#CC0000] border-b border-slate-200 pb-1 mb-2">
                  Peer-Reviewed Published Articles &amp; Proceedings
                </h2>
                <ul className="space-y-1.5">
                  {publishedWorks.map((pub) => (
                    <li key={pub.id}>
                      <span className="font-semibold text-slate-900">{pub.authors.join(', ')} ({pub.year}).</span>{' '}
                      {pub.title}. <span className="italic">{pub.venue}</span>.
                      {pub.award && <span className="font-semibold text-[#CC0000]"> [{pub.award}]</span>}
                      {pub.doi && <span className="font-mono-code text-[11px] text-slate-600"> https://doi.org/{pub.doi}</span>}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Accepted Proposals & Award-Winning Conference Scholarship */}
              <div style={{ breakInside: 'avoid' }}>
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#CC0000] border-b border-slate-200 pb-1 mb-2">
                  Selected Accepted Proposals &amp; Award-Winning Presentations
                </h2>
                <ul className="space-y-1.5">
                  {acceptedAndAwardedWorks.map((pub) => (
                    <li key={pub.id}>
                      <span className="font-semibold text-slate-900">{pub.authors.join(', ')} ({pub.year}).</span>{' '}
                      {pub.title}. <span className="italic">{pub.venue}</span>.{' '}
                      <span className="font-semibold text-slate-700">[{formatCVStatus(pub.status)}]</span>
                      {pub.award && <span className="font-semibold text-[#CC0000]"> · {pub.award}</span>}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Working Manuscripts & Proposals Under Review */}
              <div style={{ breakInside: 'avoid' }}>
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#CC0000] border-b border-slate-200 pb-1 mb-2">
                  Selected Working Papers &amp; Manuscripts in Progress / Under Review
                </h2>
                <ul className="space-y-1.5">
                  {workingAndReviewWorks.map((pub) => (
                    <li key={pub.id}>
                      <span className="font-semibold text-slate-900">{pub.authors.join(', ')} ({pub.year}).</span>{' '}
                      {pub.title}. <span className="italic">{pub.venue}</span>.{' '}
                      <span className="font-semibold text-amber-800">[{formatCVStatus(pub.status)}]</span>
                      {pub.doi && <span className="font-mono-code text-[11px] text-slate-600"> https://doi.org/{pub.doi}</span>}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Honors & Recognition */}
              <div style={{ breakInside: 'avoid' }}>
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#CC0000] border-b border-slate-200 pb-1 mb-2">
                  Honors, Awards, Fellowships &amp; Grants
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1">
                  {[...FEATURED_AWARDS, ...ADDITIONAL_HONORS.slice(0, 4)].map((a) => (
                    <div key={a.id} className="flex items-baseline justify-between gap-2">
                      <span className="text-slate-800">
                        <strong className="font-semibold text-slate-900">{a.title}</strong> — {a.organization.split(',')[0]}
                      </span>
                      <span className="font-mono-code text-[11px] text-slate-500 shrink-0">{a.year}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Leadership & Service */}
              <div style={{ breakInside: 'avoid' }}>
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#CC0000] border-b border-slate-200 pb-1 mb-2">
                  Selected Leadership &amp; Disciplinary Service
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1">
                  {keyLeadership.map((l) => (
                    <div key={l.id} className="flex items-baseline justify-between gap-2">
                      <span className="text-slate-800">
                        <strong className="font-semibold text-slate-900">{l.title}</strong>, {l.organization.split('(')[0].trim()}
                      </span>
                      <span className="font-mono-code text-[11px] text-slate-500 shrink-0">{l.period}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
