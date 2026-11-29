import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Maximize2 } from 'lucide-react';
import {
  LEADERSHIP_ROLES,
  LEADERSHIP_CERTIFICATES,
  LeadershipRole,
} from '../data/academicData';
import { ImageLightbox, LightboxItem } from './ImageLightbox';

type CategoryFilter = 'all' | 'association' | 'editorial' | 'university' | 'community';

export const Leadership: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');
  const [showAllRoles, setShowAllRoles] = useState(false);
  const [showCertificates, setShowCertificates] = useState(true);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories: { id: CategoryFilter; label: string }[] = [
    { id: 'all', label: 'All Leadership' },
    { id: 'association', label: 'Associations (AERA, AECT, SERA)' },
    { id: 'editorial', label: 'Editorial & Peer Review' },
    { id: 'university', label: 'University Governance' },
    { id: 'community', label: 'Community & STEM' },
  ];

  const categoryFiltered =
    activeCategory === 'all'
      ? LEADERSHIP_ROLES
      : LEADERSHIP_ROLES.filter((r) => r.category === activeCategory);

  const displayedRoles =
    showAllRoles || activeCategory !== 'all'
      ? categoryFiltered
      : categoryFiltered.filter((r) => r.featured);

  const getCategoryStyle = (cat: LeadershipRole['category']) => {
    switch (cat) {
      case 'association':
        return {
          label: 'Association Leadership',
          textClass: 'text-[#CC0000] dark:text-red-400',
          borderTopClass: 'border-t-2 border-t-[#CC0000] dark:border-t-red-500',
        };
      case 'editorial':
        return {
          label: 'Editorial & Conference Service',
          textClass: 'text-sky-800 dark:text-sky-300',
          borderTopClass: 'border-t-2 border-t-sky-700 dark:border-t-sky-500',
        };
      case 'university':
        return {
          label: 'University Governance',
          textClass: 'text-indigo-800 dark:text-indigo-300',
          borderTopClass: 'border-t-2 border-t-indigo-800 dark:border-t-indigo-400',
        };
      case 'community':
        return {
          label: 'Community & STEM Outreach',
          textClass: 'text-teal-800 dark:text-teal-300',
          borderTopClass: 'border-t-2 border-t-teal-700 dark:border-t-teal-400',
        };
    }
  };

  const lightboxItems: LightboxItem[] = LEADERSHIP_CERTIFICATES.map((c) => ({
    title: c.title,
    subtitle: `${c.organization} · ${c.sectionLabel}`,
    year: c.date,
    description: c.description,
    imageSrc: c.imageSrc,
    imageAlt: c.imageAlt,
  }));

  return (
    <section
      id="leadership"
      className="py-16 md:py-22 border-b border-slate-200 dark:border-slate-800 bg-[#FAFAFB] dark:bg-slate-900/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-10">
          <div className="text-xs font-semibold tracking-wider text-[#CC0000] dark:text-red-400 font-mono-code mb-2">
            Governance &amp; Disciplinary Stewardship
          </div>
          <h2 className="font-serif-academic text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
            Academic Leadership &amp; Service
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Elected national and institutional leadership across AERA, AECT, SERA, and Texas Tech University governance, alongside editorial peer review and STEM outreach.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-white dark:bg-slate-800/80 rounded-sm w-fit mb-8 border border-slate-200 dark:border-slate-700 shadow-2xs">
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setActiveCategory(c.id)}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeCategory === c.id
                  ? 'bg-[#CC0000] text-white'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* Leadership Roles Grid with Restrained Category Color Coding */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {displayedRoles.map((role) => {
            const style = getCategoryStyle(role.category);
            return (
              <div
                key={role.id}
                className={`bg-white dark:bg-slate-800/90 border border-slate-200/90 dark:border-slate-700 ${style.borderTopClass} rounded-sm p-6 flex flex-col justify-between space-y-3 hover:border-slate-300 dark:hover:border-slate-600 transition-colors shadow-xs`}
              >
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2">
                      <span className={`font-semibold ${style.textClass}`}>
                        {style.label}
                      </span>
                      {role.elected && (
                        <>
                          <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">·</span>
                          <span className="text-slate-600 dark:text-slate-300 font-medium">Elected</span>
                        </>
                      )}
                    </div>
                    <span className="font-mono-code text-slate-500 dark:text-slate-400 tabular-nums">
                      {role.period}
                    </span>
                  </div>

                  <h3 className="font-serif-academic text-xl font-bold text-slate-900 dark:text-white leading-snug">
                    {role.title}
                  </h3>

                  <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    {role.organization}
                  </p>

                  <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed">
                    {role.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Toggle for All Roles */}
        {(activeCategory === 'all' && LEADERSHIP_ROLES.length > displayedRoles.length) ||
        (activeCategory === 'all' && showAllRoles) ? (
          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAllRoles(!showAllRoles)}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 rounded-sm transition-colors cursor-pointer shadow-2xs"
            >
              <span>
                {showAllRoles
                  ? 'Show Priority Leadership Roles Only'
                  : `View All Leadership & Service Roles (${LEADERSHIP_ROLES.length})`}
              </span>
              {showAllRoles ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
          </div>
        ) : null}

        {/* Leadership, Editorial & Service Certificates Gallery */}
        <div className="mt-14 pt-10 border-t border-slate-200 dark:border-slate-800">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <span className="text-xs font-semibold text-[#CC0000] dark:text-red-400 font-mono-code">
                Editorial, Conference &amp; Governance Documentation
              </span>
              <h3 className="font-serif-academic text-2xl font-bold text-slate-900 dark:text-white mt-1">
                Leadership &amp; Service Certificates
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
                Official reviewer recognitions, task force service, university governance rosters, and invited panel appearances. Click any document to enlarge.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowCertificates(!showCertificates)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-sm hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors self-start sm:self-auto cursor-pointer whitespace-nowrap shrink-0 shadow-2xs"
            >
              <span>{showCertificates ? 'Collapse Certificates' : `Show Certificates (${LEADERSHIP_CERTIFICATES.length})`}</span>
              {showCertificates ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
          </div>

          {showCertificates && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {LEADERSHIP_CERTIFICATES.map((cert, idx) => (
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
                      className="w-full h-full object-contain p-1.5 transition-transform duration-200 group-hover:scale-[1.03]"
                    />
                    <span className="absolute bottom-2 right-2 p-1.5 bg-slate-900/75 text-white rounded-xs opacity-80 group-hover:opacity-100 transition-opacity">
                      <Maximize2 className="w-3 h-3" />
                    </span>
                  </div>

                  <div className="p-4 space-y-1 flex-1 flex flex-col justify-between">
                    <div className="space-y-1">
                      <div className="text-[11px] font-medium text-sky-900 dark:text-sky-300">
                        {cert.sectionLabel} · <span className="font-mono-code text-slate-500 dark:text-slate-400">{cert.date}</span>
                      </div>
                      <h4 className="font-serif-academic text-base font-bold text-slate-900 dark:text-white leading-snug">
                        {cert.title}
                      </h4>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 pt-1">
                      {cert.organization}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <ImageLightbox
        items={lightboxItems}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(idx) => setLightboxIndex(idx)}
      />
    </section>
  );
};
