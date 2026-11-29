import React, { useState } from 'react';
import {
  ExternalLink,
  Search,
  ChevronDown,
  ChevronUp,
  Maximize2,
} from 'lucide-react';
import {
  RESEARCH_THEMES,
  RESEARCH_PROJECTS,
  PUBLICATIONS,
  Publication,
  PROFILE,
} from '../data/academicData';
import { ImageLightbox, LightboxItem } from './ImageLightbox';

type PubCategoryFilter =
  | 'all'
  | 'journal'
  | 'conference_proceeding'
  | 'book_chapter'
  | 'manuscript'
  | 'conference_presentation';

export const Research: React.FC = () => {
  const [activeThemeId, setActiveThemeId] = useState<string>('all');
  const [expandedProjectIds, setExpandedProjectIds] = useState<Record<string, boolean>>({});
  const [pubFilter, setPubFilter] = useState<PubCategoryFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedPubId, setExpandedPubId] = useState<string | null>(null);
  const [lightboxItem, setLightboxItem] = useState<LightboxItem | null>(null);

  const toggleProject = (id: string) => {
    setExpandedProjectIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredProjects =
    activeThemeId === 'all'
      ? RESEARCH_PROJECTS
      : RESEARCH_PROJECTS.filter((p) => p.theme === activeThemeId);

  const filteredPublications = PUBLICATIONS.filter((pub) => {
    const matchesCategory = pubFilter === 'all' || pub.category === pubFilter;
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      !q ||
      pub.title.toLowerCase().includes(q) ||
      pub.venue.toLowerCase().includes(q) ||
      pub.authors.some((a) => a.toLowerCase().includes(q)) ||
      pub.keywords?.some((k) => k.toLowerCase().includes(q));
    return matchesCategory && matchesSearch;
  });

  const getCategoryLabel = (cat: string) => {
    switch (cat) {
      case 'journal':
        return 'Journal Article';
      case 'conference_proceeding':
        return 'Conference Proceeding';
      case 'conference_presentation':
        return 'Conference Presentation';
      case 'book_chapter':
        return 'Book Chapter';
      case 'manuscript':
        return 'Working Paper / Manuscript';
      default:
        return 'All Works';
    }
  };

  const getFilterTabLabel = (cat: PubCategoryFilter) => {
    switch (cat) {
      case 'all':
        return `All (${PUBLICATIONS.length})`;
      case 'journal':
        return 'Journal Articles';
      case 'conference_proceeding':
        return 'Proceedings';
      case 'book_chapter':
        return 'Book Chapters';
      case 'manuscript':
        return 'Working Manuscripts';
      case 'conference_presentation':
        return 'Presentations & Proposals';
    }
  };

  const getStatusText = (status: Publication['status']) => {
    switch (status) {
      case 'published':
        return (
          <span className="font-semibold text-teal-800 dark:text-teal-300">
            Published
          </span>
        );
      case 'presented':
        return (
          <span className="font-semibold text-slate-700 dark:text-slate-300">
            Presented
          </span>
        );
      case 'accepted':
        return (
          <span className="font-semibold text-sky-800 dark:text-sky-300">
            Accepted
          </span>
        );
      case 'proposal_accepted':
        return (
          <span className="font-semibold text-sky-800 dark:text-sky-300">
            Proposal Accepted
          </span>
        );
      case 'proposal_approved':
        return (
          <span className="font-semibold text-indigo-800 dark:text-indigo-300">
            Proposal Approved
          </span>
        );
      case 'under_review':
        return (
          <span className="font-semibold text-amber-800 dark:text-amber-300">
            Under Review
          </span>
        );
      case 'in_progress':
        return (
          <span className="font-semibold text-amber-800 dark:text-amber-300">
            In Progress
          </span>
        );
    }
  };

  return (
    <div>
      {/* SECTION 1: RESEARCH THEMES & STUDIES */}
      <section
        id="research"
        className="py-16 md:py-22 border-b border-slate-200 dark:border-slate-800 bg-[#F3F4F6] dark:bg-slate-900"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-semibold tracking-wider text-[#CC0000] dark:text-red-400 font-mono-code mb-2">
              Thematic Research Agenda
            </div>
            <h2 className="font-serif-academic text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
              Research Themes &amp; Active Inquiries
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Four intersecting inquiry areas grounded in a scaffolding and minimalist design perspective—examining how artificial intelligence, metacognitive support, and topic modeling clarify independent learning. Select a theme to filter featured studies.
            </p>
          </div>

          {/* 4 Theme Filter Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            {RESEARCH_THEMES.map((theme, idx) => {
              const isSelected = activeThemeId === theme.id;
              return (
                <button
                  key={theme.id}
                  type="button"
                  onClick={() => setActiveThemeId(isSelected ? 'all' : theme.id)}
                  className={`text-left p-5 rounded-sm border transition-colors cursor-pointer flex flex-col justify-between shadow-xs ${
                    isSelected
                      ? 'bg-red-50/80 dark:bg-red-950/30 border-[#CC0000] dark:border-red-500'
                      : 'bg-white dark:bg-slate-800/80 border-slate-200/90 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-500'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="text-xs font-mono-code font-semibold text-[#CC0000] dark:text-red-400 tabular-nums">
                      0{idx + 1}
                    </div>
                    <h3 className="font-serif-academic text-lg font-bold text-slate-900 dark:text-white leading-snug">
                      {theme.title}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {theme.shortDesc}
                    </p>
                  </div>
                  <div className="text-xs font-semibold text-[#CC0000] dark:text-red-400 pt-3 mt-3 border-t border-slate-200/80 dark:border-slate-700/80">
                    {isSelected ? 'Filtered · Click to reset' : 'Filter studies'}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Featured Studies (Clean summary + expandable details on click) */}
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-serif-academic text-2xl font-bold text-slate-900 dark:text-white">
                Featured Empirical Studies
              </h3>
              {activeThemeId !== 'all' && (
                <button
                  type="button"
                  onClick={() => setActiveThemeId('all')}
                  className="text-xs font-semibold text-[#CC0000] dark:text-red-400 hover:underline cursor-pointer"
                >
                  Show all studies
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredProjects.map((project) => {
                const isExpanded = !!expandedProjectIds[project.id];
                return (
                  <article
                    key={project.id}
                    className="bg-white dark:bg-slate-800/90 border border-slate-200/90 dark:border-slate-700 rounded-sm p-6 flex flex-col justify-between space-y-4 shadow-xs hover:border-slate-300 dark:hover:border-slate-600 transition-colors"
                  >
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
                        <span className="font-semibold text-[#CC0000] dark:text-red-400">
                          {project.statusLabel}
                        </span>
                        <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">·</span>
                        <span className="text-slate-600 dark:text-slate-400">
                          {project.shortTag}
                        </span>
                      </div>

                      <h4 className="font-serif-academic text-xl font-bold text-slate-900 dark:text-white leading-snug">
                        {project.title}
                      </h4>

                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {project.contribution}
                      </p>

                      {isExpanded && (
                        <div className="pt-3 mt-3 border-t border-slate-200 dark:border-slate-700 space-y-3 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                          <div>
                            <span className="font-semibold text-slate-900 dark:text-white block mb-0.5">
                              Research Problem
                            </span>
                            {project.problem}
                          </div>
                          <div>
                            <span className="font-semibold text-slate-900 dark:text-white block mb-0.5">
                              Methodological Approach
                            </span>
                            {project.methodology}
                          </div>
                          <div>
                            <span className="font-semibold text-slate-900 dark:text-white block mb-1">
                              Key Insights
                            </span>
                            <ul className="space-y-1 pl-3 border-l border-slate-200 dark:border-slate-700">
                              {project.keyInsights.map((insight, i) => (
                                <li key={i}>{insight}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="pt-3 border-t border-slate-200/80 dark:border-slate-700 flex flex-wrap items-center justify-between gap-3 text-xs">
                      <button
                        type="button"
                        onClick={() => toggleProject(project.id)}
                        className="inline-flex items-center gap-1 font-semibold text-slate-700 dark:text-slate-200 hover:text-[#CC0000] dark:hover:text-red-400 cursor-pointer"
                      >
                        <span>{isExpanded ? 'Hide Details' : 'Study Details & Methodology'}</span>
                        {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                      </button>

                      {project.link && (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-semibold text-[#CC0000] dark:text-red-400 hover:underline"
                        >
                          <span>Original Paper</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: PUBLICATIONS & PROCEEDINGS */}
      <section
        id="publications"
        className="py-16 md:py-22 border-b border-slate-200 dark:border-slate-800 bg-[#FAFAFB] dark:bg-slate-900/60"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div className="max-w-2xl">
              <div className="text-xs font-semibold tracking-wider text-[#CC0000] dark:text-red-400 font-mono-code mb-2">
                Scholarly Record
              </div>
              <h2 className="font-serif-academic text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
                Publications, Manuscripts &amp; Presentations
              </h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                Direct links connect to original publisher pages and DOI records. Select any entry to inspect its abstract, keywords, and status details.
              </p>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <a
                href={PROFILE.links.googleScholar}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-sm hover:border-[#CC0000] transition-colors shadow-2xs"
              >
                <span>Google Scholar</span>
                <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
              </a>
              <a
                href={PROFILE.links.orcid}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-sm hover:border-teal-700 transition-colors shadow-2xs"
              >
                <span>ORCID</span>
                <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
              </a>
            </div>
          </div>

          {/* Filter & Search Bar */}
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 mb-6">
            <div className="flex flex-wrap items-center gap-1 p-1 bg-white dark:bg-slate-800 rounded-sm border border-slate-200 dark:border-slate-700 shadow-2xs">
              {(
                [
                  'all',
                  'journal',
                  'conference_proceeding',
                  'book_chapter',
                  'manuscript',
                  'conference_presentation',
                ] as const
              ).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setPubFilter(cat)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    pubFilter === cat
                      ? 'bg-[#CC0000] text-white'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {getFilterTabLabel(cat)}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search title, venue, keyword..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search publications"
                className="w-full pl-9 pr-3 py-2 text-xs bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-sm focus:outline-2 focus:outline-[#CC0000] text-slate-900 dark:text-slate-100 shadow-2xs"
              />
            </div>
          </div>

          {/* Compact Publication Rows (Abstract & Details hidden until clicked) */}
          <div className="divide-y divide-slate-200 dark:divide-slate-800 bg-white dark:bg-slate-800/90 border border-slate-200/90 dark:border-slate-700 rounded-sm shadow-xs">
            {filteredPublications.length === 0 ? (
              <div className="text-center py-12 px-4">
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  No scholarly works matched your current filter criteria.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setPubFilter('all');
                    setSearchQuery('');
                  }}
                  className="mt-2 text-xs font-semibold text-[#CC0000] dark:text-red-400 hover:underline cursor-pointer"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              filteredPublications.map((pub) => {
                const isOpen = expandedPubId === pub.id;
                const paperUrl = pub.url || (pub.doi ? `https://doi.org/${pub.doi}` : undefined);

                return (
                  <div key={pub.id} className="p-5 sm:p-6 transition-colors hover:bg-slate-50/80 dark:hover:bg-slate-800">
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                      <div className="space-y-1.5 min-w-0">
                        {/* Unboxed Metadata Line */}
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
                          <span className="font-mono-code font-semibold text-slate-700 dark:text-slate-300 tabular-nums">
                            {pub.year}
                          </span>
                          <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">·</span>
                          <span className="text-slate-600 dark:text-slate-400 font-medium">
                            {getCategoryLabel(pub.category)}
                          </span>
                          <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">·</span>
                          {getStatusText(pub.status)}
                          {pub.award && (
                            <>
                              <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">·</span>
                              <span className="font-semibold text-[#CC0000] dark:text-red-400">
                                {pub.award}
                              </span>
                            </>
                          )}
                        </div>

                        <h3 className="font-serif-academic text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-snug">
                          {pub.title}
                        </h3>

                        <div className="text-xs text-slate-600 dark:text-slate-300">
                          <span className="font-medium text-slate-800 dark:text-slate-200">
                            {pub.authors.join(', ')}
                          </span>
                          <span className="mx-1.5 text-slate-400" aria-hidden="true">·</span>
                          <span className="italic">{pub.venue}</span>
                        </div>
                      </div>

                      {/* Direct Link + Details Toggle */}
                      <div className="flex flex-wrap items-center gap-3 shrink-0 pt-1 md:pt-0">
                        {paperUrl && (
                          <a
                            href={paperUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#CC0000] hover:bg-[#A60000] rounded-sm transition-colors whitespace-nowrap shrink-0"
                          >
                            <span>View Paper</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}

                        <button
                          type="button"
                          onClick={() => setExpandedPubId(isOpen ? null : pub.id)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 hover:bg-slate-200 dark:bg-slate-700/70 dark:hover:bg-slate-700 rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <span>{isOpen ? 'Hide Info' : 'Details'}</span>
                          {isOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                    </div>

                    {/* Expanded Abstract, Keywords & Optional Conference Certificate */}
                    {isOpen && (
                      <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-700 space-y-3 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        {pub.abstract && <p>{pub.abstract}</p>}

                        <div className="flex flex-wrap items-center justify-between gap-3">
                          {pub.keywords && (
                            <div className="text-[11px] text-slate-500 dark:text-slate-400">
                              <span className="font-semibold text-slate-700 dark:text-slate-300">Keywords: </span>
                              {pub.keywords.join(' · ')}
                            </div>
                          )}

                          {pub.doi && (
                            <a
                              href={`https://doi.org/${pub.doi}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-mono-code text-[11px] text-[#CC0000] dark:text-red-400 hover:underline inline-flex items-center gap-1"
                            >
                              <span>DOI: {pub.doi}</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                        </div>

                        {pub.certificateImage && (
                          <div className="pt-2">
                            <button
                              type="button"
                              onClick={() =>
                                setLightboxItem({
                                  title: pub.title,
                                  subtitle: pub.venue,
                                  year: String(pub.year),
                                  description: pub.abstract,
                                  imageSrc: pub.certificateImage as string,
                                  imageAlt: pub.certificateAlt || pub.title,
                                })
                              }
                              className="inline-flex items-center gap-3 p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-sm hover:border-slate-400 transition-colors cursor-pointer"
                            >
                              <img
                                src={pub.certificateImage}
                                alt={pub.certificateAlt || pub.title}
                                className="w-16 h-12 object-cover rounded-xs border border-slate-200 dark:border-slate-700"
                              />
                              <div className="text-left">
                                <div className="font-semibold text-slate-900 dark:text-white flex items-center gap-1.5">
                                  <span>Certificate of Presentation</span>
                                  <Maximize2 className="w-3 h-3 text-[#CC0000] dark:text-red-400" />
                                </div>
                                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                                  Click to view enlarged conference certificate
                                </div>
                              </div>
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      </section>

      <ImageLightbox
        items={lightboxItem ? [lightboxItem] : []}
        currentIndex={lightboxItem ? 0 : null}
        onClose={() => setLightboxItem(null)}
        onNavigate={() => {}}
      />
    </div>
  );
};
