import React, { useState } from 'react';
import { 
  Sparkles, 
  Brain, 
  Code2, 
  Layers, 
  BookOpen, 
  ExternalLink, 
  Filter, 
  Search, 
  FileText, 
  Award,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { 
  RESEARCH_THEMES, 
  RESEARCH_PROJECTS, 
  PUBLICATIONS, 
  Publication, 
  ResearchProject,
  PROFILE 
} from '../data/academicData';

export const Research: React.FC = () => {
  const [activeThemeId, setActiveThemeId] = useState<string>('all');
  const [pubFilter, setPubFilter] = useState<'all' | 'journal' | 'conference_proceeding' | 'conference_presentation' | 'book_chapter'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedAbstract, setExpandedAbstract] = useState<string | null>(null);

  // Filter projects by theme
  const filteredProjects = activeThemeId === 'all'
    ? RESEARCH_PROJECTS
    : RESEARCH_PROJECTS.filter(p => p.theme === activeThemeId);

  // Filter publications by category and search
  const filteredPublications = PUBLICATIONS.filter(pub => {
    const matchesCategory = pubFilter === 'all' || pub.category === pubFilter;
    const matchesSearch = 
      pub.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pub.venue.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pub.keywords?.some(k => k.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const getCategoryLabel = (cat: string) => {
    switch (cat) {
      case 'journal': return 'Journal Articles';
      case 'conference_proceeding': return 'Conference Proceedings';
      case 'conference_presentation': return 'Conference Presentations';
      case 'book_chapter': return 'Book Chapters';
      default: return 'All Works';
    }
  };

  const getStatusBadge = (status: Publication['status']) => {
    switch (status) {
      case 'published':
        return <span className="inline-block px-2 py-0.5 text-[10px] uppercase font-mono-code font-bold tracking-wider rounded-xs bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">Published</span>;
      case 'accepted':
        return <span className="inline-block px-2 py-0.5 text-[10px] uppercase font-mono-code font-bold tracking-wider rounded-xs bg-blue-50 dark:bg-blue-950/60 text-blue-800 dark:text-blue-300 border border-blue-200 dark:border-blue-800">Accepted / In Press</span>;
      case 'under_review':
        return <span className="inline-block px-2 py-0.5 text-[10px] uppercase font-mono-code font-bold tracking-wider rounded-xs bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800">Under Review</span>;
    }
  };

  return (
    <div className="space-y-24">
      {/* -------------------------------------------------- */}
      {/* SECTION 1: RESEARCH THEMES & FEATURED PROJECTS */}
      {/* -------------------------------------------------- */}
      <section id="research" className="py-16 md:py-24 border-b border-slate-200/80 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mb-12">
            <div className="text-xs font-bold uppercase tracking-widest text-red-800 dark:text-red-400 font-mono-code mb-2">
              Thematic Research Agenda
            </div>
            <h2 className="font-serif-academic text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
              Research Themes &amp; Active Inquiries
            </h2>
            <p className="mt-3 text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              My scholarship is organized around four interdisciplinary themes exploring how generative AI, cognitive architecture, and systematic instructional design intersect to elevate learner thinking.
            </p>
          </div>

          {/* Research Themes Tabs */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            {RESEARCH_THEMES.map((theme) => {
              const isSelected = activeThemeId === theme.id;
              return (
                <button
                  key={theme.id}
                  onClick={() => setActiveThemeId(isSelected ? 'all' : theme.id)}
                  className={`text-left p-5 rounded-sm border transition-all cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? 'bg-red-50/80 dark:bg-red-950/40 border-red-700 dark:border-red-500 shadow-xs'
                      : 'bg-white dark:bg-slate-800/80 border-slate-200 dark:border-slate-700/80 hover:border-slate-400 dark:hover:border-slate-600'
                  }`}
                >
                  <div>
                    <div className="text-xs font-mono-code uppercase font-semibold text-red-800 dark:text-red-400 mb-2">
                      Theme {theme.id === 'ai_scaffolding' ? '01' : theme.id === 'self_regulated_learning' ? '02' : theme.id === 'programming_education' ? '03' : '04'}
                    </div>
                    <h3 className="font-serif-academic text-base font-bold text-slate-900 dark:text-white mb-2 leading-snug">
                      {theme.title}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                      {theme.shortDesc}
                    </p>
                  </div>
                  <div className="text-[11px] font-semibold text-red-900 dark:text-red-400 flex items-center space-x-1 pt-2 border-t border-slate-200/60 dark:border-slate-700/60">
                    <span>{isSelected ? 'Showing matching projects' : 'Filter projects by theme'}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Filter Status Reset */}
          {activeThemeId !== 'all' && (
            <div className="flex items-center justify-between bg-slate-100 dark:bg-slate-800 px-4 py-2 rounded-xs mb-8 text-xs">
              <span className="text-slate-700 dark:text-slate-300">
                Filtering by theme: <strong className="text-slate-900 dark:text-white">{RESEARCH_THEMES.find(t => t.id === activeThemeId)?.title}</strong>
              </span>
              <button
                onClick={() => setActiveThemeId('all')}
                className="text-red-800 dark:text-red-400 font-semibold hover:underline"
              >
                Clear Theme Filter (Show All)
              </button>
            </div>
          )}

          {/* Featured Projects Deep Dive Cards */}
          <div className="space-y-8">
            <h3 className="font-serif-academic text-2xl font-bold text-slate-900 dark:text-white">
              Featured Research Projects &amp; Empirical Studies
            </h3>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  className="bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 rounded-sm p-7 shadow-xs space-y-5 hover:border-slate-400 dark:hover:border-slate-500 transition-colors flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[11px] font-mono-code uppercase font-bold tracking-wider px-2 py-0.5 rounded-xs bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-600">
                        {project.shortTag}
                      </span>
                      <span className="text-xs font-mono-code font-bold text-red-800 dark:text-red-400 bg-red-50 dark:bg-red-950/60 px-2.5 py-0.5 rounded-xs border border-red-200 dark:border-red-900/50">
                        {project.statusBadge}
                      </span>
                    </div>

                    <h4 className="font-serif-academic text-xl font-bold text-slate-900 dark:text-white leading-tight">
                      {project.title}
                    </h4>

                    {/* Research Problem */}
                    <div>
                      <h5 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 font-mono-code mb-1">
                        Research Problem
                      </h5>
                      <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                        {project.problem}
                      </p>
                    </div>

                    {/* Approach & Methodology */}
                    <div>
                      <h5 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 font-mono-code mb-1">
                        Methodological Approach
                      </h5>
                      <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                        {project.methodology}
                      </p>
                    </div>

                    {/* Main Contribution */}
                    <div>
                      <h5 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 font-mono-code mb-1">
                        Main Contribution &amp; Objective
                      </h5>
                      <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                        {project.contribution}
                      </p>
                    </div>

                    {/* Key Empirical Insights */}
                    <div className="bg-slate-50 dark:bg-slate-900/60 p-3.5 rounded-xs border border-slate-200/80 dark:border-slate-700/80">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 font-mono-code block mb-1.5">
                        Key Empirical Findings
                      </span>
                      <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                        {project.keyInsights.map((insight, idx) => (
                          <li key={idx} className="flex items-start space-x-1.5">
                            <span className="text-red-700 dark:text-red-400 font-bold shrink-0">•</span>
                            <span>{insight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Footer Citation & Verification Link */}
                  <div className="pt-4 border-t border-slate-200 dark:border-slate-700 flex flex-wrap items-center justify-between gap-3 text-xs">
                    {project.relatedPublication && (
                      <div className="text-slate-600 dark:text-slate-400 font-serif-academic italic">
                        {project.relatedPublication}
                      </div>
                    )}
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center space-x-1.5 px-3 py-1.5 font-semibold text-white bg-slate-900 hover:bg-red-900 dark:bg-red-800 dark:hover:bg-red-700 rounded-xs transition-colors"
                      >
                        <span>View Publication / SSRN</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* -------------------------------------------------- */}
      {/* SECTION 2: SELECTED PUBLICATIONS & CITATIONS */}
      {/* -------------------------------------------------- */}
      <section id="publications" className="py-16 md:py-24 border-b border-slate-200/80 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <div className="text-xs font-bold uppercase tracking-widest text-red-800 dark:text-red-400 font-mono-code mb-2">
                Scholarly Record
              </div>
              <h2 className="font-serif-academic text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
                Selected Publications &amp; Proceedings
              </h2>
              <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
                Peer-reviewed journal articles, international conference proceedings, and accepted presentations adhering to strict academic verification from CV records.
              </p>
            </div>

            {/* Scholarly Profiles (Google Scholar, ORCID) */}
            <div className="flex items-center space-x-3 shrink-0">
              <a
                href={PROFILE.links.googleScholar}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xs hover:border-red-700 transition-colors"
              >
                <span>Google Scholar</span>
                <ExternalLink className="w-3 h-3 text-slate-400" />
              </a>
              <a
                href={PROFILE.links.orcid}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xs hover:border-emerald-600 transition-colors"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                <span>ORCID</span>
                <ExternalLink className="w-3 h-3 text-slate-400" />
              </a>
            </div>
          </div>

          {/* Filter Bar & Search */}
          <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-4 rounded-sm shadow-xs mb-8 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
            
            {/* Category Filter Buttons */}
            <div className="flex flex-wrap items-center gap-1.5">
              {(['all', 'journal', 'conference_proceeding', 'conference_presentation', 'book_chapter'] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setPubFilter(cat)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-xs transition-colors cursor-pointer ${
                    pubFilter === cat
                      ? 'bg-slate-900 text-white dark:bg-red-800 dark:text-white'
                      : 'bg-slate-100 dark:bg-slate-700/60 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {cat === 'all' ? 'All Publications' : getCategoryLabel(cat)}
                </button>
              ))}
            </div>

            {/* Keyword Search */}
            <div className="relative w-full md:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search topic or venue..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xs focus:outline-hidden focus:ring-1 focus:ring-red-700 text-slate-900 dark:text-slate-100"
              />
            </div>
          </div>

          {/* Publications List */}
          <div className="space-y-4">
            {filteredPublications.length === 0 ? (
              <div className="text-center py-12 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-sm">
                <p className="text-sm text-slate-500">No publications matched your current filter criteria.</p>
                <button
                  onClick={() => { setPubFilter('all'); setSearchQuery(''); }}
                  className="mt-2 text-xs font-semibold text-red-800 dark:text-red-400 underline"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              filteredPublications.map((pub, index) => {
                const isAbstractExpanded = expandedAbstract === pub.id;
                return (
                  <div
                    key={pub.id}
                    className="bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700/80 p-5 sm:p-6 rounded-sm shadow-xs hover:border-slate-400 dark:hover:border-slate-500 transition-all space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center space-x-2">
                        <span className="text-xs font-mono-code font-bold text-slate-500 dark:text-slate-400">
                          [{pub.year}]
                        </span>
                        <span className="text-[11px] font-mono-code uppercase text-slate-600 dark:text-slate-400 font-semibold px-2 py-0.5 rounded-xs bg-slate-100 dark:bg-slate-700">
                          {getCategoryLabel(pub.category)}
                        </span>
                        {getStatusBadge(pub.status)}
                      </div>

                      {pub.award && (
                        <div className="inline-flex items-center space-x-1 px-2.5 py-0.5 text-[11px] font-mono-code font-bold text-amber-900 dark:text-amber-200 bg-amber-50 dark:bg-amber-950/60 border border-amber-300 dark:border-amber-800/80 rounded-xs">
                          <Award className="w-3 h-3 text-amber-600" />
                          <span>{pub.award}</span>
                        </div>
                      )}
                    </div>

                    {/* Title */}
                    <h3 className="font-serif-academic text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug">
                      {pub.title}
                    </h3>

                    {/* Authors & Citation */}
                    <div className="text-xs text-slate-700 dark:text-slate-300">
                      <span className="font-semibold text-slate-900 dark:text-white">
                        {pub.authors.join(', ')}
                      </span>
                      <span className="mx-1 text-slate-400">•</span>
                      <span className="italic font-serif-academic text-slate-800 dark:text-slate-200">
                        {pub.venue}
                      </span>
                    </div>

                    {/* Abstract Toggle */}
                    {pub.abstract && (
                      <div className="pt-1">
                        <button
                          onClick={() => setExpandedAbstract(isAbstractExpanded ? null : pub.id)}
                          className="text-xs text-red-800 dark:text-red-400 font-semibold hover:underline inline-flex items-center space-x-1"
                        >
                          <span>{isAbstractExpanded ? 'Hide Abstract' : 'View Abstract & Key Takeaways'}</span>
                          {isAbstractExpanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                        </button>

                        {isAbstractExpanded && (
                          <div className="mt-3 p-4 bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 rounded-xs text-xs text-slate-700 dark:text-slate-300 leading-relaxed space-y-2">
                            <p>{pub.abstract}</p>
                            {pub.keywords && (
                              <div className="pt-2 flex flex-wrap items-center gap-1.5 border-t border-slate-200 dark:border-slate-800">
                                <span className="text-[10px] font-mono-code uppercase font-semibold text-slate-500">Keywords:</span>
                                {pub.keywords.map((kw, i) => (
                                  <span key={i} className="text-[10px] bg-white dark:bg-slate-800 px-2 py-0.5 rounded-xs border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300">
                                    {kw}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    )}

                    {/* Links: DOI / Paper URL */}
                    <div className="pt-2 border-t border-slate-100 dark:border-slate-700/60 flex flex-wrap items-center gap-3 text-xs">
                      {pub.doi && (
                        <a
                          href={`https://doi.org/${pub.doi}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center space-x-1 text-slate-600 dark:text-slate-400 hover:text-red-800 dark:hover:text-red-400 font-mono-code text-[11px]"
                        >
                          <span>DOI: {pub.doi}</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                      {pub.url && !pub.doi && (
                        <a
                          href={pub.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center space-x-1 text-red-800 dark:text-red-400 hover:underline font-semibold"
                        >
                          <span>Open Resource</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>

          <div className="mt-8 text-center text-xs text-slate-500 dark:text-slate-400">
            Scholarly citations formatted in accordance with APA 7 guidelines. Complete archive available in downloaded CV.
          </div>

        </div>
      </section>
    </div>
  );
};
