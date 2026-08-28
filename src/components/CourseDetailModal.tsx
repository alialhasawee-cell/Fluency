import React, { useState } from 'react';
import { Course } from '../types';
import { X, CheckCircle2, Clock, BookOpen, BarChart3, Star, Sparkles, Award, Play } from 'lucide-react';

interface CourseDetailModalProps {
  course: Course | null;
  onClose: () => void;
  onEnroll: (course: Course) => void;
  onWatchTrailer?: () => void;
}

export const CourseDetailModal: React.FC<CourseDetailModalProps> = ({
  course,
  onClose,
  onEnroll,
  onWatchTrailer
}) => {
  const [activeTab, setActiveTab] = useState<'syllabus' | 'outcomes' | 'instructor'>('syllabus');

  if (!course) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-[#0c0c0c] border border-white/15 rounded-[36px] shadow-2xl overflow-hidden flex flex-col">
        
        {/* Header Hero Image & Title */}
        <div className="relative h-56 sm:h-64 shrink-0 overflow-hidden">
          <img
            src={course.image}
            alt={course.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c0c] via-[#0c0c0c]/60 to-transparent" />

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-slate-300 hover:text-white rounded-full bg-black/60 hover:bg-black/80 border border-white/10 backdrop-blur-md transition-colors z-10"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Course Badge & Title in hero */}
          <div className="absolute bottom-6 left-6 right-6">
            <div className="flex items-center gap-2 mb-2">
              {course.badge && (
                <span className="px-3 py-1 rounded-full text-[9px] font-bold tracking-widest uppercase bg-orange-500 text-black font-mono">
                  {course.badge}
                </span>
              )}
              <span className="text-xs font-mono text-slate-300 flex items-center gap-1 bg-white/10 backdrop-blur-md px-3 py-0.5 rounded-full border border-white/10">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span>{course.rating} / 5.0 rating</span>
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-light text-white tracking-tight">
              {course.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1 line-clamp-1">
              {course.description}
            </p>
          </div>
        </div>

        {/* Quick Specs Bar */}
        <div className="grid grid-cols-3 border-y border-white/10 bg-white/[0.02] py-3.5 px-6 text-center shrink-0 font-mono">
          <div className="flex items-center justify-center gap-2 text-xs text-slate-300">
            <Clock className="w-4 h-4 text-orange-400" />
            <span>{course.duration}</span>
          </div>
          <div className="flex items-center justify-center gap-2 text-xs text-slate-300 border-x border-white/10">
            <BookOpen className="w-4 h-4 text-amber-400" />
            <span>{course.modulesCount} Master Lessons</span>
          </div>
          <div className="flex items-center justify-center gap-2 text-xs text-slate-300">
            <BarChart3 className="w-4 h-4 text-orange-400" />
            <span>{course.level}</span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center border-b border-white/10 px-6 bg-black/40 shrink-0 font-mono">
          <button
            onClick={() => setActiveTab('syllabus')}
            className={`py-3.5 px-4 text-xs font-bold uppercase tracking-wider transition-colors border-b-2 ${
              activeTab === 'syllabus'
                ? 'border-orange-500 text-white'
                : 'border-transparent text-slate-500 hover:text-slate-300'
            }`}
          >
            Syllabus & Modules
          </button>
          <button
            onClick={() => setActiveTab('outcomes')}
            className={`py-3.5 px-4 text-xs font-bold uppercase tracking-wider transition-colors border-b-2 ${
              activeTab === 'outcomes'
                ? 'border-orange-500 text-white'
                : 'border-transparent text-slate-500 hover:text-slate-300'
            }`}
          >
            Learning Outcomes
          </button>
          <button
            onClick={() => setActiveTab('instructor')}
            className={`py-3.5 px-4 text-xs font-bold uppercase tracking-wider transition-colors border-b-2 ${
              activeTab === 'instructor'
                ? 'border-orange-500 text-white'
                : 'border-transparent text-slate-500 hover:text-slate-300'
            }`}
          >
            Methodology
          </button>
        </div>

        {/* Scrollable Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 custom-scrollbar">
          {activeTab === 'syllabus' && (
            <div className="space-y-4">
              <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-orange-400 font-mono">
                COURSE ARCHITECTURE
              </h3>
              <div className="space-y-3">
                {course.syllabus.map((week, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-[24px] bg-white/[0.03] border border-white/10 hover:border-white/20 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-1 font-mono">
                      <span className="text-xs font-bold text-orange-400 uppercase tracking-wider">
                        {week.week}
                      </span>
                      <span className="text-[11px] text-slate-500">
                        {week.lessons.length} Modules
                      </span>
                    </div>
                    <h4 className="text-sm font-bold text-white mb-1">
                      {week.title}
                    </h4>
                    <p className="text-xs text-slate-400 mb-3">
                      {week.description}
                    </p>
                    <div className="space-y-1.5 pl-3 border-l-2 border-white/10 font-mono">
                      {week.lessons.map((lesson, lIdx) => (
                        <div
                          key={lIdx}
                          className="flex items-center gap-2 text-xs text-slate-300"
                        >
                          <div className="w-1.5 h-1.5 rounded-full bg-orange-400" />
                          <span>{lesson}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'outcomes' && (
            <div className="space-y-4">
              <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-orange-400 font-mono">
                PRECISION CAPABILITIES YOU WILL MASTER
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  'Instant Band 8.5+ argumentative essay scaffolding',
                  'Phonetic fluency and spontaneous native-cadence speaking',
                  'Speed academic reading with 100% accuracy on tricky T/F/NG items',
                  'Acoustic anticipation of distractor answers in multi-accent audio',
                  'Executive phrasing and persuasive rhetoric frameworks',
                  'Direct AI mock exams with calibrated diagnostic breakdown'
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-[20px] bg-white/[0.03] border border-white/10 flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                    <span className="text-xs text-slate-300">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'instructor' && (
            <div className="space-y-4">
              <div className="p-5 rounded-[24px] bg-white/[0.03] border border-white/10 flex items-start gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden shrink-0 border border-white/20">
                  <img
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAhB_L44NtAKZllcwXzsiXRRBGaJ902gBOIkZMRHflb_1TTbBxFMpKwJ87TGF8BkWyZzK1ATGDic5NNdKQUzDwWPcCg6t4451H0xiKWAu8qDyNrIZZbqrn2xsEQg8MZcM5-qETF8EtsYQYZhwcwPrpzc7VejxqhH8-wZI2jY-QNZT6MPbWalXqRqIQpeRoafeGBPpIDwRivaT_Az6qhxfPQJS4Qyav_rpdp6Mhw70J1Sb8JgvmLmy_02w"
                    alt="Alexander Reed"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">
                    Master Educator: Alexander Reed
                  </h4>
                  <p className="text-xs text-slate-400 mt-0.5 font-mono">
                    Oxford Applied Linguistics • 18+ Years Experience
                  </p>
                  <p className="text-xs text-slate-300 mt-2 leading-relaxed italic font-serif">
                    "True language mastery is not rote memorization—it is acoustic clarity, cognitive structuring, and rhetorical balance. This curriculum was engineered to build natural native-level instincts."
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-4 sm:p-6 bg-black/60 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 shrink-0">
          <div>
            <span className="text-[11px] text-slate-500 font-mono block">Full Lifetime Access + Materials</span>
            <span className="text-base font-bold text-white">
              Included in <span className="text-orange-400">Elite Tier</span>
            </span>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            {onWatchTrailer && (
              <button
                onClick={() => {
                  onClose();
                  onWatchTrailer();
                }}
                className="px-5 py-2.5 rounded-full border border-white/15 hover:border-white/30 text-xs font-semibold text-slate-300 hover:text-white transition-colors flex items-center justify-center gap-2"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Trailer</span>
              </button>
            )}
            <button
              onClick={() => {
                onClose();
                onEnroll(course);
              }}
              className="flex-1 sm:flex-none px-7 py-2.5 rounded-full bg-white text-black hover:bg-orange-500 hover:text-white font-bold text-xs uppercase tracking-widest transition-all shadow-[0_0_15px_rgba(255,255,255,0.15)] flex items-center justify-center gap-2"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Enroll Now</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

