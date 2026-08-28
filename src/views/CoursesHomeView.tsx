import React from 'react';
import { PageView, Course } from '../types';
import { COURSES, SKILLS_PILLARS, FOUNDER_IMAGE_HERO, FOUNDER_IMAGE_MAIN } from '../data/mockData';
import {
  Play,
  ArrowRight,
  Sparkles,
  Award,
  BookOpen,
  Headphones,
  FileEdit,
  Mic,
  Star,
  CheckCircle2,
  Users,
  Calendar,
  Globe
} from 'lucide-react';

interface CoursesHomeViewProps {
  onNavigate: (view: PageView) => void;
  onSelectCourse: (course: Course) => void;
  onOpenTrailer: () => void;
  onOpenDiagnostic: () => void;
  onOpenPremium: () => void;
  isArabic: boolean;
}

export const CoursesHomeView: React.FC<CoursesHomeViewProps> = ({
  onNavigate,
  onSelectCourse,
  onOpenTrailer,
  onOpenDiagnostic,
  onOpenPremium,
  isArabic
}) => {
  return (
    <div className="relative z-10 pt-28 sm:pt-32 pb-20">
      
      {/* ===================== HERO SECTION ===================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24 lg:mb-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Typography & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Top Pill */}
            <div className="bg-orange-500 text-black text-[10px] font-bold tracking-[0.2em] uppercase px-3.5 py-1.5 rounded-full w-fit flex items-center gap-2 shadow-[0_0_15px_rgba(249,115,22,0.3)]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{isArabic ? 'هندسة الطلاقة اللغوية' : 'THE ARCHITECTURE OF FLUENCY'}</span>
            </div>

            {/* Main Display Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight text-white leading-tight">
              Linguistic Precision.<br />
              <span className="italic font-serif text-slate-400">
                Absolute Fluency.
              </span>
            </h1>

            {/* Subtext */}
            <p className="text-base sm:text-lg text-slate-400 font-normal leading-relaxed max-w-2xl">
              {isArabic
                ? 'المنهج الأكاديمي الرائد المصمم لرفع كفاءة مرشحي اختبار الآيلتس للدرجات 8.5+ والتواصل التنفيذي عالي التأثير.'
                : 'A procedural academic system designed to elevate high-stakes IELTS candidates and executive communicators through structured linguistic models and cognitive training.'}
            </p>

            {/* Hero CTAs */}
            <div className="pt-3 flex flex-wrap items-center gap-4">
              <button
                onClick={onOpenDiagnostic}
                className="px-8 py-3.5 bg-white text-black font-bold text-xs uppercase tracking-widest rounded-full hover:bg-orange-500 hover:text-white transition-all shadow-[0_0_20px_rgba(255,255,255,0.15)] hover:shadow-[0_0_25px_rgba(249,115,22,0.4)] cursor-pointer flex items-center gap-2.5"
              >
                <span>{isArabic ? 'ابدأ رحلة التقييم' : 'BEGIN EVALUATION'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onOpenTrailer}
                className="px-6 py-3.5 rounded-full font-medium text-xs uppercase tracking-wider text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 transition-all backdrop-blur-xl cursor-pointer flex items-center gap-2.5 group"
              >
                <div className="w-6 h-6 rounded-full bg-white/10 text-orange-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Play className="w-3 h-3 fill-current ml-0.5" />
                </div>
                <span>{isArabic ? 'مشاهدة الفيديو التعريفي' : 'VIEW TRAILER'}</span>
              </button>
            </div>

            {/* Social Trust Indicators */}
            <div className="pt-6 border-t border-white/10 flex flex-wrap items-center gap-6 text-xs text-slate-500 font-mono">
              <div className="flex items-center gap-1.5 bg-white/5 border border-white/10 px-3 py-1.5 rounded-full">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span className="text-slate-200 font-semibold">4.98 / 5.0</span>
                <span className="text-slate-500">(1,400+ scholars)</span>
              </div>
              <div className="flex items-center gap-1.5 bg-white/5 border border-white/10 px-3 py-1.5 rounded-full text-orange-400">
                <Award className="w-3.5 h-3.5" />
                <span className="text-slate-200 font-semibold">Band 8.5+</span>
                <span className="text-slate-500">Average Output</span>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Visual with Immersive Frame */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Glowing decorative frame background */}
              <div className="absolute -inset-1 bg-gradient-to-tr from-orange-500/20 via-blue-500/10 to-transparent rounded-[44px] blur-2xl opacity-60 animate-glow-pulse" />

              <div className="relative rounded-[40px] overflow-hidden border border-white/10 bg-[#121212] shadow-2xl">
                <img
                  src={FOUNDER_IMAGE_HERO}
                  alt="Alexander Reed Lecturing"
                  className="w-full h-[420px] sm:h-[480px] object-cover object-center transform hover:scale-105 transition-transform duration-700"
                />
                
                {/* Gradient fade overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

                {/* Bottom Card Overlay in Image */}
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-[24px] bg-black/60 backdrop-blur-xl border border-white/15 shadow-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[9px] uppercase font-bold tracking-[0.2em] text-orange-400 font-mono block">
                        CHIEF LINGUIST & EDUCATOR
                      </span>
                      <h4 className="text-sm font-light text-white tracking-wide">
                        Alexander Reed
                      </h4>
                      <p className="text-[11px] text-slate-400 font-mono">
                        Oxford Applied Linguistics • 18+ Yrs
                      </p>
                    </div>
                    <button
                      onClick={() => onNavigate('about-founder')}
                      className="p-2.5 rounded-full bg-white/10 hover:bg-orange-500 hover:text-black text-white transition-colors"
                      title="Read Bio"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

              </div>

              {/* Floating Badge (Top Left) */}
              <div className="absolute -top-3 -left-3 px-4 py-2 rounded-full bg-black/80 backdrop-blur-xl border border-white/15 shadow-2xl flex items-center gap-2 animate-float">
                <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
                <span className="text-xs font-mono text-slate-200">IELTS Band 8.5+ Calibrated</span>
              </div>

              {/* Floating Badge (Bottom Right) */}
              <div className="absolute -bottom-3 -right-3 px-4 py-2 rounded-full bg-black/80 backdrop-blur-xl border border-white/15 shadow-2xl flex items-center gap-2 animate-float-reverse">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span className="text-xs font-mono text-slate-200">Oxford Method</span>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* ===================== THE 4 PILLARS SECTION ===================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-orange-400 font-mono block mb-2">
            CORE METHODOLOGY
          </span>
          <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-white">
            The Four Pillars of <span className="italic font-serif text-slate-400">Mastery</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-2">
            Every module in the Mr. Fluency ecosystem is calibrated against rigorous Cambridge testing standards.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SKILLS_PILLARS.map((skill) => (
            <div
              key={skill.id}
              onClick={() => onNavigate('ielts-prep')}
              className="group p-6 rounded-[28px] bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 hover:border-orange-500/40 transition-all duration-300 cursor-pointer shadow-xl hover:shadow-2xl hover:-translate-y-1 relative overflow-hidden backdrop-blur-xl"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono font-bold text-orange-400 bg-white/5 px-2.5 py-1 rounded-full border border-white/10">
                  {skill.num}
                </span>
                <span
                  className="material-symbols-outlined text-2xl transition-transform group-hover:scale-110 text-slate-300 group-hover:text-orange-400"
                >
                  {skill.icon}
                </span>
              </div>

              <h3 className="text-base font-bold text-white mb-2 group-hover:text-orange-300 transition-colors">
                {skill.name}
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed mb-4 line-clamp-3">
                {skill.description}
              </p>

              <div className="flex items-center justify-between text-[11px] font-mono pt-3 border-t border-white/10 text-slate-400 group-hover:text-white">
                <span>Access Lab</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform text-orange-400" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===================== STATS BAR ===================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 p-8 rounded-[32px] bg-white/[0.03] border border-white/10 backdrop-blur-2xl shadow-2xl text-center">
          <div className="space-y-1">
            <span className="text-3xl sm:text-4xl font-light text-white font-mono">
              18+
            </span>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 font-mono block">
              Years Experience
            </span>
            <p className="text-[11px] text-slate-500">
              Applied Linguistics at Oxford & Cambridge
            </p>
          </div>

          <div className="space-y-1 sm:border-x border-white/10">
            <span className="text-3xl sm:text-4xl font-light text-orange-400 font-mono">
              5,000+
            </span>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 font-mono block">
              Scholars Mentored
            </span>
            <p className="text-[11px] text-slate-500">
              Across 42 countries worldwide
            </p>
          </div>

          <div className="space-y-1">
            <span className="text-3xl sm:text-4xl font-light text-white font-mono">
              8.5
            </span>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 font-mono block">
              Average IELTS Band
            </span>
            <p className="text-[11px] text-slate-500">
              Target achieved in under 8 weeks
            </p>
          </div>
        </div>
      </section>

      {/* ===================== FEATURED COURSES ===================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-orange-400 font-mono block mb-2">
              ACADEMIC CURRICULUMS
            </span>
            <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-white">
              Signature <span className="italic font-serif text-slate-400">Programs</span>
            </h2>
          </div>
          <button
            onClick={onOpenPremium}
            className="text-xs font-bold uppercase tracking-wider text-slate-300 hover:text-orange-400 flex items-center gap-1.5 cursor-pointer font-mono"
          >
            <span>View All Programs & Syllabus</span>
            <ArrowRight className="w-4 h-4 text-orange-400" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {COURSES.map((course) => (
            <div
              key={course.id}
              className="group flex flex-col justify-between rounded-[32px] bg-white/[0.03] border border-white/10 hover:border-orange-500/50 backdrop-blur-xl overflow-hidden shadow-2xl transition-all duration-300 hover:-translate-y-1.5"
            >
              <div>
                {/* Course Image Header */}
                <div className="relative h-48 sm:h-52 overflow-hidden">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-black/30" />

                  {/* Badges */}
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    {course.badge && (
                      <span className="px-3 py-1 rounded-full text-[10px] font-bold tracking-[0.15em] uppercase bg-orange-500 text-black font-mono shadow-md">
                        {course.badge}
                      </span>
                    )}
                  </div>

                  {/* Rating */}
                  <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-[11px] font-bold text-white flex items-center gap-1 font-mono border border-white/10">
                    <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                    <span>{course.rating}</span>
                  </div>
                </div>

                {/* Course Content */}
                <div className="p-6">
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-orange-400 transition-colors">
                    {course.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed mb-4">
                    {course.description}
                  </p>

                  <div className="space-y-2 pt-3 border-t border-white/10 text-xs font-mono text-slate-400">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500">Duration</span>
                      <span className="text-slate-200">{course.duration}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500">Curriculum</span>
                      <span className="text-slate-200">{course.modulesCount} Master Lessons</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500">Target Band</span>
                      <span className="text-orange-400 font-bold">8.0 - 9.0</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="p-6 pt-0 flex items-center gap-3">
                <button
                  onClick={() => onSelectCourse(course)}
                  className="flex-1 py-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-slate-300 hover:text-white tracking-wider transition-colors text-center"
                >
                  Syllabus
                </button>
                <button
                  onClick={onOpenPremium}
                  className="px-5 py-2.5 rounded-full bg-white hover:bg-orange-500 text-xs font-bold text-black hover:text-white uppercase tracking-wider transition-all shadow-md shadow-white/10"
                >
                  Enroll
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===================== FOUNDER SPOTLIGHT BANNER ===================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="relative rounded-[40px] overflow-hidden bg-white/[0.03] border border-white/10 p-8 sm:p-12 shadow-2xl backdrop-blur-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8 space-y-4">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-orange-400 font-mono block">
                MEET THE FOUNDER
              </span>
              <h2 className="text-2xl sm:text-3xl font-light text-white leading-relaxed">
                "Language is not merely a tool for communication—it is the <span className="italic font-serif text-slate-400">architecture of thought</span> itself."
              </h2>
              <p className="text-sm text-slate-400 leading-relaxed max-w-xl">
                Founded by Alexander Reed, former Oxford scholar and corporate speech strategist. Our methods have transformed how diplomats, scholars, and global executives express their most complex ideas.
              </p>
              <div className="pt-2">
                <button
                  onClick={() => {
                    onNavigate('about-founder');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="px-6 py-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-bold text-white tracking-wider transition-colors inline-flex items-center gap-2"
                >
                  <span>Explore Founder Profile & Method</span>
                  <ArrowRight className="w-4 h-4 text-orange-400" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-4 flex justify-center">
              <div className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-full p-1 bg-gradient-to-br from-orange-400 via-rose-500 to-transparent shadow-2xl shadow-orange-500/20 overflow-hidden">
                <img
                  src={FOUNDER_IMAGE_MAIN}
                  alt="Alexander Reed"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
};

