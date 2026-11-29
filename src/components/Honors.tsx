import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Maximize2 } from 'lucide-react';
import { FEATURED_AWARDS, ADDITIONAL_HONORS, AwardCategory } from '../data/academicData';
import { ImageLightbox, LightboxItem } from './ImageLightbox';

type FilterTab = 'all' | 'individual_award' | 'team_achievement' | 'academic_distinction' | 'grant_scholarship';

export const Honors: React.FC = () => {
  const [activeTab, setActiveTab] = useState<FilterTab>('all');
  const [showAdditional, setShowAdditional] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const tabs: { id: FilterTab; label: string }[] = [
    { id: 'all', label: 'All Featured (6)' },
    { id: 'individual_award', label: 'Individual Awards' },
    { id: 'team_achievement', label: 'Team Achievements' },
    { id: 'academic_distinction', label: 'Academic Distinctions' },
    { id: 'grant_scholarship', label: 'Grants & Scholarships' },
  ];

  const filteredFeatured =
    activeTab === 'all'
      ? FEATURED_AWARDS
      : FEATURED_AWARDS.filter((item) => item.category === activeTab);

  const lightboxItems: LightboxItem[] = filteredFeatured
    .filter((item) => item.imageSrc)
    .map((item) => ({
      title: item.title,
      subtitle: item.organization,
      year: item.year,
      description: item.description,
      imageSrc: item.imageSrc as string,
      imageAlt: item.imageAlt || item.title,
    }));

  const getCategoryAccent = (category: AwardCategory) => {
    switch (category) {
      case 'individual_award':
        return 'text-[#CC0000] dark:text-red-400';
      case 'team_achievement':
        return 'text-slate-800 dark:text-slate-200';
      case 'academic_distinction':
        return 'text-amber-800 dark:text-amber-300';
      case 'grant_scholarship':
        return 'text-teal-800 dark:text-teal-300';
      case 'fellowship':
        return 'text-indigo-800 dark:text-indigo-300';
      case 'nomination':
        return 'text-slate-700 dark:text-slate-300';
    }
  };

  return (
    <section
      id="honors"
      className="py-16 md:py-22 border-b border-slate-200 dark:border-slate-800 bg-[#F3F4F6] dark:bg-slate-900"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-10">
          <div className="text-xs font-semibold tracking-wider text-[#CC0000] dark:text-red-400 font-mono-code mb-2">
            Scholarly Distinctions
          </div>
          <h2 className="font-serif-academic text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
            Honors &amp; Recognition
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Competitive national research and design awards, honor society elections, institutional research support grants, and merit scholarships. Select any award photograph to view an enlarged certificate.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-white dark:bg-slate-800/80 rounded-sm w-fit mb-10 border border-slate-200 dark:border-slate-700 shadow-2xs">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#CC0000] text-white'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Featured 6 Achievements with Original Award Photographs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredFeatured.map((item, idx) => (
            <article
              key={item.id}
              className="bg-white dark:bg-slate-800/90 border border-slate-200/90 dark:border-slate-700 rounded-sm overflow-hidden flex flex-col justify-between transition-colors hover:border-slate-400 dark:hover:border-slate-500 shadow-xs"
            >
              <div>
                {/* Clickable Award Photograph */}
                {item.imageSrc && (
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={`View enlarged photograph for ${item.title}`}
                    className="group relative block w-full aspect-4/3 bg-slate-100 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700 overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-[#CC0000]"
                  >
                    <img
                      src={item.imageSrc}
                      alt={item.imageAlt || item.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain p-2 transition-transform duration-200 group-hover:scale-[1.02]"
                    />
                    <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium text-white bg-slate-900/80 dark:bg-slate-950/85 rounded-xs opacity-90 group-hover:opacity-100 transition-opacity">
                      <Maximize2 className="w-3 h-3" />
                      <span>Enlarge</span>
                    </span>
                  </button>
                )}

                {/* Card Content */}
                <div className="p-5 sm:p-6 space-y-2.5">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
                    <span className={`font-semibold ${getCategoryAccent(item.category)}`}>
                      {item.categoryLabel}
                    </span>
                    <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">·</span>
                    <span className="font-mono-code text-slate-500 dark:text-slate-400 tabular-nums">
                      {item.year}
                    </span>
                  </div>

                  <h3 className="font-serif-academic text-xl font-bold text-slate-900 dark:text-white leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 leading-snug">
                    {item.organization}
                  </p>

                  {item.teamMembers && (
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-snug">
                      {item.teamMembers}
                    </p>
                  )}

                  <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed pt-1">
                    {item.description}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Expandable Additional Fellowships, Distinctions & Nominations */}
        <div className="mt-10 pt-8 border-t border-slate-300/70 dark:border-slate-800">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-serif-academic text-xl font-bold text-slate-900 dark:text-white">
                Additional Fellowships, Institutional Grants &amp; Nominations
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                Competitive leadership internships, teaching fellowships, and university nominations ({ADDITIONAL_HONORS.length} items).
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowAdditional(!showAdditional)}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-slate-800 dark:text-slate-200 bg-white hover:bg-slate-50 dark:bg-slate-800 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 rounded-sm transition-colors self-start sm:self-auto cursor-pointer whitespace-nowrap shrink-0 shadow-2xs"
            >
              <span>{showAdditional ? 'Hide Additional Honors' : 'View Additional Honors'}</span>
              {showAdditional ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
          </div>

          {showAdditional && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
              {ADDITIONAL_HONORS.map((item) => (
                <div
                  key={item.id}
                  className="bg-white dark:bg-slate-800/80 border border-slate-200/90 dark:border-slate-700 rounded-sm p-5 space-y-1.5 shadow-xs"
                >
                  <div className="flex items-center gap-2 text-xs">
                    <span className={`font-semibold ${getCategoryAccent(item.category)}`}>
                      {item.categoryLabel}
                    </span>
                    <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">·</span>
                    <span className="font-mono-code text-slate-500 dark:text-slate-400 tabular-nums">
                      {item.year}
                    </span>
                  </div>
                  <h4 className="font-serif-academic text-lg font-bold text-slate-900 dark:text-white leading-snug">
                    {item.title}
                  </h4>
                  <p className="text-xs font-medium text-slate-700 dark:text-slate-300">
                    {item.organization}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed pt-0.5">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Fullscreen Lightbox for Award Photographs */}
      <ImageLightbox
        items={lightboxItems}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(idx) => setLightboxIndex(idx)}
      />
    </section>
  );
};
