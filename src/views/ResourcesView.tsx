import React, { useState } from 'react';
import { PageView, ResourceItem } from '../types';
import { VAULT_RESOURCES } from '../data/mockData';
import {
  Sparkles,
  Search,
  ArrowRight,
  Download,
  PlayCircle,
  FileText,
  Video,
  BookOpen,
  Filter,
  CheckCircle2,
  Lock
} from 'lucide-react';

interface ResourcesViewProps {
  onNavigate: (view: PageView) => void;
  onSelectResource: (resource: ResourceItem) => void;
  onOpenPremium: () => void;
  isArabic: boolean;
}

export const ResourcesView: React.FC<ResourcesViewProps> = ({
  onNavigate,
  onSelectResource,
  onOpenPremium,
  isArabic
}) => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'article' | 'video' | 'pdf'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredResources = VAULT_RESOURCES.filter((item) => {
    const matchesFilter = activeFilter === 'all' || item.type === activeFilter;
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="relative z-10 pt-28 sm:pt-32 pb-20">
      
      {/* ===================== HERO SECTION ===================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 text-center">
        <div className="bg-orange-500 text-black text-[10px] font-bold tracking-[0.2em] uppercase px-3.5 py-1.5 rounded-full w-fit mx-auto mb-4 flex items-center gap-2 shadow-[0_0_15px_rgba(249,115,22,0.3)]">
          <Sparkles className="w-3.5 h-3.5" />
          <span>{isArabic ? 'الخزينة الأكاديمية' : 'THE VAULT'}</span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight text-white max-w-3xl mx-auto leading-tight mb-4">
          Curated Mastery & <span className="italic font-serif text-slate-400">Academic Resources</span>
        </h1>

        <p className="text-sm sm:text-base text-slate-400 font-normal leading-relaxed max-w-2xl mx-auto mb-10">
          {isArabic
            ? 'مستودع شامل للأطر اللغوية المتقدمة، وتحليلات الفيديو، وقوالب الكتابة المعايرة للدرجة 9.'
            : 'A repository of high-level linguistic frameworks, video breakdowns, and band-calibrated writing templates curated by Alexander Reed.'}
        </p>

        {/* Search & Filter Controls */}
        <div className="max-w-3xl mx-auto space-y-4">
          {/* Search bar */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-4" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search writing templates, video breakdowns, vocabulary guides..."
              className="w-full bg-white/5 border border-white/10 rounded-full pl-11 pr-4 py-3.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-orange-400 shadow-xl font-mono"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-3.5 text-xs text-slate-400 hover:text-white"
              >
                Clear
              </button>
            )}
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-2 font-mono">
            {[
              { id: 'all', label: 'ALL RESOURCES', icon: Filter },
              { id: 'article', label: 'ARTICLES', icon: FileText },
              { id: 'video', label: 'VIDEOS', icon: Video },
              { id: 'pdf', label: 'PDF GUIDES', icon: BookOpen },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveFilter(tab.id as any)}
                  className={`px-4 py-2 rounded-full text-[11px] font-bold tracking-wider transition-all flex items-center gap-2 cursor-pointer ${
                    isActive
                      ? 'bg-white text-black shadow-md shadow-white/10'
                      : 'bg-white/5 text-slate-400 hover:text-white border border-white/10 hover:border-white/20'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===================== RESOURCES GRID ===================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        {filteredResources.length === 0 ? (
          <div className="text-center py-16 bg-white/[0.03] rounded-[32px] border border-white/10">
            <p className="text-sm text-slate-400">No resources found matching your search query.</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveFilter('all');
              }}
              className="mt-4 px-5 py-2 rounded-full bg-white/10 text-xs text-white"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {filteredResources.map((item) => (
              <div
                key={item.id}
                onClick={() => onSelectResource(item)}
                className="group flex flex-col justify-between rounded-[32px] bg-white/[0.03] border border-white/10 hover:border-orange-500/50 backdrop-blur-xl overflow-hidden shadow-2xl transition-all duration-300 hover:-translate-y-1.5 cursor-pointer"
              >
                <div>
                  {/* Thumbnail Image */}
                  <div className="relative h-48 sm:h-52 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-black/30" />

                    {/* Badge */}
                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <span className="px-3 py-1 rounded-full text-[9px] font-bold tracking-widest uppercase bg-orange-500 text-black font-mono shadow-md">
                        {item.type.toUpperCase()}
                      </span>
                      {item.badge && (
                        <span className="px-2.5 py-0.5 rounded-full text-[9px] font-bold tracking-widest uppercase bg-white/20 backdrop-blur-md text-white font-mono border border-white/10">
                          {item.badge}
                        </span>
                      )}
                    </div>

                    {/* Metadata / Duration */}
                    <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-[10px] font-mono text-slate-300 border border-white/10">
                      {item.meta}
                    </div>

                    {/* Center Icon for Video or Document */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all">
                      <span
                        className="material-symbols-outlined text-4xl p-3 rounded-full bg-black/50 backdrop-blur-md text-orange-400 border border-white/10"
                      >
                        {item.icon}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-white mb-2 group-hover:text-orange-400 transition-colors leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed line-clamp-3">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Footer Action */}
                <div className="p-6 pt-0 flex items-center justify-between text-xs font-mono font-bold uppercase tracking-wider text-slate-300 group-hover:text-orange-400 border-t border-white/10 pt-4">
                  <span>{item.type === 'video' ? 'Watch Lecture' : item.type === 'pdf' ? 'Open & Download' : 'Read Article'}</span>
                  <span className="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform">
                    {item.actionIcon}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* ===================== VAULT UNLOCK BANNER ===================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-[40px] overflow-hidden bg-white/[0.03] border border-white/10 p-8 sm:p-12 shadow-2xl backdrop-blur-2xl flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-xl text-left">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-orange-400 font-mono block">
              FELLOWSHIP LIBRARY
            </span>
            <h3 className="text-2xl sm:text-3xl font-light text-white">
              Unlock the Entire <span className="italic font-serif text-slate-400">200+ Document</span> Archive
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Elite Fellows receive complete access to annotated Oxford transcripts, full Cambridge exam dissections, and weekly live recorded workshops.
            </p>
          </div>

          <button
            onClick={onOpenPremium}
            className="w-full md:w-auto px-8 py-3.5 rounded-full bg-white text-black hover:bg-orange-500 hover:text-white font-bold text-xs uppercase tracking-widest transition-all shadow-[0_0_20px_rgba(255,255,255,0.15)] flex items-center justify-center gap-2 shrink-0"
          >
            <Sparkles className="w-4 h-4" />
            <span>Join Elite Membership</span>
          </button>
        </div>
      </section>

    </div>
  );
};

