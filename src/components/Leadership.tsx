import React, { useState } from 'react';
import { 
  Users, 
  FileCheck2, 
  Landmark, 
  HeartHandshake, 
  Award, 
  ShieldCheck, 
  CheckCircle, 
  ChevronRight
} from 'lucide-react';
import { LEADERSHIP_ROLES, LeadershipRole } from '../data/academicData';

export const Leadership: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'association' | 'editorial' | 'university' | 'community'>('all');

  const categories = [
    { id: 'all', label: 'All Leadership & Service' },
    { id: 'association', label: 'Professional Associations (AERA, AECT, SERA)' },
    { id: 'editorial', label: 'Peer Review & Conference Service' },
    { id: 'university', label: 'University Governance (EGSO, SGA)' },
    { id: 'community', label: 'Community & STEM Outreach' },
  ];

  const filteredRoles = activeCategory === 'all'
    ? LEADERSHIP_ROLES
    : LEADERSHIP_ROLES.filter(r => r.category === activeCategory);

  const getCategoryBadge = (cat: LeadershipRole['category']) => {
    switch (cat) {
      case 'association':
        return <span className="text-[10px] uppercase font-mono-code font-bold px-2 py-0.5 rounded-xs bg-red-50 dark:bg-red-950/50 text-red-800 dark:text-red-300 border border-red-200 dark:border-red-900">National Association</span>;
      case 'editorial':
        return <span className="text-[10px] uppercase font-mono-code font-bold px-2 py-0.5 rounded-xs bg-blue-50 dark:bg-blue-950/50 text-blue-800 dark:text-blue-300 border border-blue-200 dark:border-blue-900">Peer Review</span>;
      case 'university':
        return <span className="text-[10px] uppercase font-mono-code font-bold px-2 py-0.5 rounded-xs bg-purple-50 dark:bg-purple-950/50 text-purple-800 dark:text-purple-300 border border-purple-200 dark:border-purple-900">University Governance</span>;
      case 'community':
        return <span className="text-[10px] uppercase font-mono-code font-bold px-2 py-0.5 rounded-xs bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-900">Community Outreach</span>;
    }
  };

  return (
    <section id="leadership" className="py-16 md:py-24 border-b border-slate-200/80 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="text-xs font-bold uppercase tracking-widest text-red-800 dark:text-red-400 font-mono-code mb-2">
            Governance, Editorial &amp; Disciplinary Stewardship
          </div>
          <h2 className="font-serif-academic text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
            Academic Leadership &amp; Service
          </h2>
          <p className="mt-3 text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            Active national leadership across primary professional societies in educational research and technology (AERA, AECT, SERA), peer review for major venues, and university-level student governance.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-10 pb-4 border-b border-slate-200 dark:border-slate-700">
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setActiveCategory(c.id as any)}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-xs transition-colors cursor-pointer ${
                activeCategory === c.id
                  ? 'bg-slate-900 text-white dark:bg-red-800 dark:text-white shadow-xs'
                  : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700/80 border border-slate-200 dark:border-slate-700'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* Roles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredRoles.map((role) => (
            <div
              key={role.id}
              className={`bg-white dark:bg-slate-800/90 border rounded-sm p-6 shadow-xs flex flex-col justify-between space-y-4 hover:border-slate-400 dark:hover:border-slate-500 transition-colors ${
                role.featured
                  ? 'border-slate-300 dark:border-slate-700 ring-1 ring-red-900/10 dark:ring-red-400/10'
                  : 'border-slate-200 dark:border-slate-700/80'
              }`}
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center space-x-2">
                    {getCategoryBadge(role.category)}
                    {role.elected && (
                      <span className="text-[10px] uppercase font-mono-code font-bold px-1.5 py-0.5 rounded-xs bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-200">
                        Elected
                      </span>
                    )}
                  </div>
                  <span className="text-xs font-mono-code font-bold text-red-800 dark:text-red-400">
                    {role.period}
                  </span>
                </div>

                <h3 className="font-serif-academic text-lg font-bold text-slate-900 dark:text-white leading-tight">
                  {role.title}
                </h3>

                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {role.organization}
                </p>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {role.description}
                </p>
              </div>

              {role.category === 'editorial' && (
                <div className="pt-3 border-t border-slate-100 dark:border-slate-700/80 text-[11px] text-slate-500 dark:text-slate-400 font-mono-code flex items-center space-x-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-red-700 dark:text-red-400" />
                  <span>Peer-Review &amp; Scholarly Quality Assurance</span>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Selected Leadership Highlight Box */}
        <div className="mt-12 p-6 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-sm">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-red-800 dark:text-red-400 font-mono-code">
                Institutional &amp; Disciplinary Leadership Focus
              </span>
              <h4 className="font-serif-academic text-lg font-bold text-slate-900 dark:text-white mt-0.5">
                Connecting Graduate Scholars to National Governance
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 max-w-3xl">
                Concurrent leadership service as AERA Campus Liaison, AECT GSA Mentoring Coordinator, SERA Texas Tech Representative, and EGSO President allows me to advocate for graduate student research resources, design nationwide mentoring webinars, and coordinate robust double-blind review pipelines.
              </p>
            </div>
            <div className="shrink-0 flex items-center space-x-2 text-xs font-mono-code font-semibold text-slate-600 dark:text-slate-400">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              <span>Active 2026 Mandates</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
