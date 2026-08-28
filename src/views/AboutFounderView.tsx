import React from 'react';
import { PageView } from '../types';
import {
  FOUNDER_IMAGE_MAIN,
  FOUNDER_IMAGE_CALLIGRAPHY,
  TIMELINE_MILESTONES
} from '../data/mockData';
import {
  Sparkles,
  ArrowRight,
  Award,
  GraduationCap,
  Briefcase,
  CheckCircle2,
  Globe2,
  Quote
} from 'lucide-react';

interface AboutFounderViewProps {
  onNavigate: (view: PageView) => void;
  onOpenPremium: () => void;
  isArabic: boolean;
}

export const AboutFounderView: React.FC<AboutFounderViewProps> = ({
  onNavigate,
  onOpenPremium,
  isArabic
}) => {
  return (
    <div className="relative z-10 pt-28 sm:pt-32 pb-20">
      
      {/* ===================== HERO SECTION ===================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left: Founder Portrait with Luxury Frame */}
          <div className="lg:col-span-5 relative order-2 lg:order-1">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Outer decorative ambient glow */}
              <div className="absolute -inset-2 bg-gradient-to-tr from-orange-500/20 via-blue-500/10 to-transparent rounded-[44px] blur-2xl opacity-60" />

              <div className="relative rounded-[40px] overflow-hidden border border-white/10 bg-[#121212] shadow-2xl">
                <img
                  src={FOUNDER_IMAGE_MAIN}
                  alt="Alexander Reed"
                  className="w-full h-[460px] sm:h-[520px] object-cover object-top"
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

                {/* Bottom label */}
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-[24px] bg-black/70 backdrop-blur-xl border border-white/15">
                  <h3 className="text-base font-light text-white tracking-wide">
                    Alexander Reed, M.A. (Oxon)
                  </h3>
                  <p className="text-xs text-orange-400 font-mono mt-0.5">
                    Senior Examiner & Linguistic Strategist
                  </p>
                </div>
              </div>

              {/* Floating credentials */}
              <div className="absolute -top-3 -right-3 px-4 py-2 rounded-full bg-black/80 backdrop-blur-xl border border-white/15 shadow-2xl flex items-center gap-2 animate-float">
                <GraduationCap className="w-4 h-4 text-amber-400" />
                <span className="text-xs font-mono text-slate-200">Oxford Alum</span>
              </div>
            </div>
          </div>

          {/* Right: Narrative Bio */}
          <div className="lg:col-span-7 space-y-6 text-left order-1 lg:order-2">
            <div className="bg-orange-500 text-black text-[10px] font-bold tracking-[0.2em] uppercase px-3.5 py-1.5 rounded-full w-fit flex items-center gap-2 shadow-[0_0_15px_rgba(249,115,22,0.3)]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{isArabic ? 'المؤسس والرؤية' : 'THE FOUNDER & METHOD'}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-light tracking-tight text-white leading-tight">
              Alexander Reed
            </h1>
            <p className="text-lg font-serif italic text-slate-400">
              Masterful Educator & Linguistic Strategist
            </p>

            <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
              {isArabic
                ? 'على مدار 18 عاماً، كرس ألكسندر ريد مسيرته لتفكيك الآليات المعرفية والصوتية التي تميز المتحدثين باللغة الإنجليزية في أرفع المستويات الأكاديمية والتنفيذية.'
                : 'Over the past 18 years, Alexander Reed has dedicated his career to deconstructing the cognitive and acoustic mechanisms that separate average test-takers from genuinely authoritative communicators.'}
            </p>

            <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
              Having lectured at leading British academic institutions and consulted for multinational boards across London, Tokyo, and New York, he synthesized his proprietary pedagogy into the <strong className="text-white font-medium">Mr. Fluency Method</strong>—a forensic approach to IELTS Band 8.5+ and effortless spoken rhetoric.
            </p>

            {/* Core credentials badges */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="p-4 rounded-[20px] bg-white/[0.03] border border-white/10 flex items-center gap-3 backdrop-blur-xl">
                <GraduationCap className="w-5 h-5 text-amber-400 shrink-0" />
                <span className="text-xs text-slate-300 font-mono">
                  Applied Linguistics, Oxford University
                </span>
              </div>
              <div className="p-4 rounded-[20px] bg-white/[0.03] border border-white/10 flex items-center gap-3 backdrop-blur-xl">
                <Globe2 className="w-5 h-5 text-orange-400 shrink-0" />
                <span className="text-xs text-slate-300 font-mono">
                  Advisory to Diplomats & C-Suite Leaders
                </span>
              </div>
            </div>

            <div className="pt-4">
              <button
                onClick={onOpenPremium}
                className="px-8 py-3.5 bg-white text-black font-bold text-xs uppercase tracking-widest rounded-full hover:bg-orange-500 hover:text-white transition-all shadow-[0_0_20px_rgba(255,255,255,0.15)] hover:shadow-[0_0_25px_rgba(249,115,22,0.4)] flex items-center gap-2.5"
              >
                <span>Join Alexander's Fellowship</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>
      </section>

      {/* ===================== CALLIGRAPHY / QUOTE BANNER ===================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="relative rounded-[40px] overflow-hidden bg-white/[0.03] border border-white/10 p-8 sm:p-14 shadow-2xl backdrop-blur-2xl">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <Quote className="w-10 h-10 text-orange-400/60 mx-auto" />
            
            <blockquote className="text-xl sm:text-2xl lg:text-3xl font-light text-white leading-relaxed">
              "Language is not merely a tool for communication—it is the <span className="italic font-serif text-slate-400">architecture of thought</span> itself. When you master English at this level, you command every room you enter."
            </blockquote>

            <div className="pt-2 font-mono">
              <span className="text-xs font-bold tracking-[0.2em] text-orange-400 uppercase block">
                ALEXANDER REED
              </span>
              <span className="text-[11px] text-slate-500">
                Founder & Chief Curriculum Architect
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== TIMELINE: THE EVOLUTION OF EXCELLENCE ===================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-orange-400 font-mono block mb-2">
            PROVEN PEDAGOGY
          </span>
          <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-white">
            The Evolution of <span className="italic font-serif text-slate-400">Excellence</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-2">
            A chronological legacy of academic research, corporate advisory, and thousands of top scores.
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-12 relative before:absolute before:inset-0 before:left-4 sm:before:left-1/2 before:-translate-x-1/2 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-orange-500 before:via-white/10 before:to-transparent">
          
          {TIMELINE_MILESTONES.map((milestone, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <div
                key={idx}
                className={`relative flex flex-col sm:flex-row items-start ${
                  isEven ? 'sm:flex-row-reverse' : ''
                } gap-8 group`}
              >
                {/* Center Node Indicator */}
                <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 top-4 w-4 h-4 rounded-full bg-black border-2 border-orange-400 shadow-md shadow-orange-500/50 z-10 group-hover:scale-125 transition-transform" />

                {/* Content Card */}
                <div className="w-full sm:w-[calc(50%-2.5rem)] ml-12 sm:ml-0 p-6 rounded-[28px] bg-white/[0.03] border border-white/10 group-hover:border-orange-500/50 shadow-2xl backdrop-blur-xl transition-all duration-300">
                  <div className="flex items-center justify-between mb-2 font-mono">
                    <span
                      className="text-xs font-bold uppercase tracking-wider text-orange-400"
                    >
                      {milestone.period}
                    </span>
                    {milestone.highlightText && (
                      <span className="text-[10px] text-slate-500">
                        {milestone.highlightText}
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2">
                    {milestone.title}
                  </h3>

                  <p className="text-xs text-slate-400 leading-relaxed mb-4">
                    {milestone.description}
                  </p>

                  {milestone.image && (
                    <div className="rounded-[20px] overflow-hidden h-36 border border-white/10">
                      <img
                        src={milestone.image}
                        alt={milestone.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  )}
                </div>

              </div>
            );
          })}

        </div>
      </section>

      {/* ===================== BOTTOM CTA BANNER ===================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-[40px] bg-white/[0.03] border border-white/10 text-center space-y-4 shadow-2xl backdrop-blur-2xl">
          <h3 className="text-2xl sm:text-3xl font-light text-white">
            Begin Your Mentorship with <span className="italic font-serif text-slate-400">Alexander Reed</span>
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto">
            Limited seats are available each cohort to maintain meticulous individual writing feedback.
          </p>
          <div className="pt-2">
            <button
              onClick={onOpenPremium}
              className="px-8 py-3.5 bg-white text-black font-bold text-xs uppercase tracking-widest rounded-full hover:bg-orange-500 hover:text-white transition-all shadow-[0_0_20px_rgba(255,255,255,0.15)] inline-flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>Apply for Next Cohort</span>
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};

