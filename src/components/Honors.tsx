import React, { useState } from 'react';
import { 
  Award, 
  Trophy, 
  DollarSign, 
  Sparkles, 
  CheckCircle2, 
  ChevronRight,
  TrendingUp,
  FileCheck
} from 'lucide-react';
import { HONORS_AWARDS, Award as AwardType } from '../data/academicData';

export const Honors: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'honor' | 'grant' | 'fellowship'>('all');

  const filteredAwards = activeTab === 'all'
    ? HONORS_AWARDS
    : HONORS_AWARDS.filter(a => a.category === activeTab);

  const getCategoryBadge = (cat: AwardType['category']) => {
    switch (cat) {
      case 'honor':
        return <span className="text-[10px] uppercase font-mono-code font-bold px-2 py-0.5 rounded-xs bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-900">Academic Honor</span>;
      case 'grant':
        return <span className="text-[10px] uppercase font-mono-code font-bold px-2 py-0.5 rounded-xs bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-900">Research Grant</span>;
      case 'fellowship':
        return <span className="text-[10px] uppercase font-mono-code font-bold px-2 py-0.5 rounded-xs bg-red-50 dark:bg-red-950/60 text-red-800 dark:text-red-300 border border-red-200 dark:border-red-900">Fellowship &amp; Endowment</span>;
    }
  };

  return (
    <section id="honors" className="py-16 md:py-24 border-b border-slate-200/80 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="text-xs font-bold uppercase tracking-widest text-red-800 dark:text-red-400 font-mono-code mb-2">
            Merit, Funding &amp; Scholarly Recognition
          </div>
          <h2 className="font-serif-academic text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
            Honors &amp; Recognition
          </h2>
          <p className="mt-3 text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            Selected competitive academic distinctions, research and course redesign grants, and national leadership fellowships. (Distinguished from general travel subsidies; need-based aid excluded).
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-10 pb-4 border-b border-slate-200 dark:border-slate-700">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-xs transition-colors cursor-pointer ${
              activeTab === 'all'
                ? 'bg-slate-900 text-white dark:bg-red-800 dark:text-white shadow-xs'
                : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700'
            }`}
          >
            All Recognitions
          </button>
          <button
            onClick={() => setActiveTab('honor')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-xs transition-colors cursor-pointer ${
              activeTab === 'honor'
                ? 'bg-slate-900 text-white dark:bg-red-800 dark:text-white shadow-xs'
                : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700'
            }`}
          >
            Academic Honors &amp; Awards
          </button>
          <button
            onClick={() => setActiveTab('grant')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-xs transition-colors cursor-pointer ${
              activeTab === 'grant'
                ? 'bg-slate-900 text-white dark:bg-red-800 dark:text-white shadow-xs'
                : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700'
            }`}
          >
            Competitive Research Grants
          </button>
          <button
            onClick={() => setActiveTab('fellowship')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-xs transition-colors cursor-pointer ${
              activeTab === 'fellowship'
                ? 'bg-slate-900 text-white dark:bg-red-800 dark:text-white shadow-xs'
                : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700'
            }`}
          >
            Endowments &amp; Fellowships
          </button>
        </div>

        {/* Elegant Timeline / Card Layout */}
        <div className="space-y-4">
          {filteredAwards.map((item) => (
            <div
              key={item.id}
              className={`bg-white dark:bg-slate-800/90 border rounded-sm p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6 hover:border-slate-400 dark:hover:border-slate-500 transition-colors ${
                item.highlight
                  ? 'border-red-200 dark:border-red-900/60 bg-linear-to-r from-white via-white to-red-50/20 dark:from-slate-800/90 dark:to-red-950/20'
                  : 'border-slate-200 dark:border-slate-700'
              }`}
            >
              <div className="space-y-2 max-w-3xl">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-mono-code font-bold text-slate-600 dark:text-slate-400">
                    {item.year}
                  </span>
                  {getCategoryBadge(item.category)}
                  {item.amount && (
                    <span className="text-[11px] font-mono-code font-bold text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/50 px-2 py-0.5 rounded-xs border border-emerald-200 dark:border-emerald-900">
                      {item.amount}
                    </span>
                  )}
                </div>

                <h3 className="font-serif-academic text-lg font-bold text-slate-900 dark:text-white leading-snug">
                  {item.title}
                </h3>

                <p className="text-xs font-semibold text-red-900 dark:text-red-400">
                  {item.organization}
                </p>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.description}
                </p>
              </div>

              {item.highlight && (
                <div className="shrink-0 flex items-center space-x-2 text-xs font-mono-code font-semibold text-red-800 dark:text-red-400 self-start md:self-center">
                  <Award className="w-5 h-5 text-red-700 dark:text-red-400" />
                  <span className="uppercase tracking-wider text-[11px]">Distinction</span>
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
