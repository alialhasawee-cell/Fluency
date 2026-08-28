import React, { useState } from 'react';
import { PageView } from '../types';
import { BRAND_LOGO } from '../data/mockData';
import { Mail, CheckCircle2, ArrowUpRight, Award, ShieldCheck, Sparkles } from 'lucide-react';

interface FooterProps {
  onNavigate: (view: PageView) => void;
  isArabic: boolean;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, isArabic }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;
    setSubscribed(true);
    setTimeout(() => {
      setEmail('');
      setSubscribed(false);
    }, 4000);
  };

  return (
    <footer className="relative bg-[#050505] border-t border-white/5 pt-16 pb-12 overflow-hidden z-10">
      {/* Subtle background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-gradient-to-b from-orange-500/5 to-transparent blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-12 mb-16">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full p-[1px] bg-gradient-to-br from-orange-400 to-rose-600 border border-white/20 shadow-lg overflow-hidden">
                <img
                  src={BRAND_LOGO}
                  alt="Mr. Fluency"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
              <div>
                <span className="text-2xl font-bold tracking-tighter bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent italic block">
                  MR. FLUENCY
                </span>
                <span className="text-[10px] tracking-[0.25em] text-slate-500 uppercase font-mono">
                  ACADEMIC EXCELLENCE & MASTERY
                </span>
              </div>
            </div>

            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              {isArabic
                ? 'المنصة الأكاديمية الأولى لإعداد اختبار الآيلتس واللغة الإنجليزية التنفيذية بإشراف الخبير الأكاديمي ألكسندر ريد.'
                : 'Procedural IELTS mastery, executive English, and high-performance linguistic architectures engineered for ambitious scholars and global leaders.'}
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
              <div className="flex items-center gap-1.5 text-orange-400 bg-white/5 border border-white/10 px-3 py-1 rounded-full font-mono text-[11px]">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Cambridge / IDP Aligned</span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-300 bg-white/5 border border-white/10 px-3 py-1 rounded-full font-mono text-[11px]">
                <Award className="w-3.5 h-3.5 text-amber-400" />
                <span>Band 8.5+ Standard</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400 font-mono">
              {isArabic ? 'المناهج والبرامج' : 'CURRICULUM'}
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <button
                  onClick={() => onNavigate('courses')}
                  className="hover:text-white transition-colors"
                >
                  IELTS Mastery Elite
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('courses')}
                  className="hover:text-white transition-colors"
                >
                  Business English Elite
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('courses')}
                  className="hover:text-white transition-colors"
                >
                  The Art of Fluency
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('ielts-prep')}
                  className="hover:text-white transition-colors"
                >
                  Band 8.5+ Accelerator
                </button>
              </li>
            </ul>
          </div>

          {/* Precision Skills */}
          <div className="space-y-4">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400 font-mono">
              {isArabic ? 'المهارات الأربع' : 'SKILL LABS'}
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <button
                  onClick={() => onNavigate('ielts-prep')}
                  className="hover:text-white transition-colors flex items-center gap-1"
                >
                  <span>Speaking Clinic</span>
                  <ArrowUpRight className="w-3 h-3 text-orange-400" />
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('ielts-prep')}
                  className="hover:text-white transition-colors flex items-center gap-1"
                >
                  <span>Writing Architecture</span>
                  <ArrowUpRight className="w-3 h-3 text-orange-400" />
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('ielts-prep')}
                  className="hover:text-white transition-colors flex items-center gap-1"
                >
                  <span>Speed Reading Drills</span>
                  <ArrowUpRight className="w-3 h-3 text-orange-400" />
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('resources')}
                  className="hover:text-white transition-colors flex items-center gap-1"
                >
                  <span>The Vault & Lexicon</span>
                  <ArrowUpRight className="w-3 h-3 text-orange-400" />
                </button>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400 font-mono">
              {isArabic ? 'النشرة الأكاديمية' : 'THE DISPATCH'}
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              {isArabic
                ? 'استقبل أسبوعياً تحليلات لغوية متقدمة ونماذج كتابة مجانية.'
                : 'Receive weekly linguistic breakdowns and calibrated band 9 writing dissections.'}
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={isArabic ? 'بريدك الإلكتروني...' : 'Enter your email...'}
                  className="w-full bg-white/5 border border-white/10 rounded-full px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-orange-500/50 transition-colors"
                />
                <button
                  type="submit"
                  className="absolute right-1 top-1 bottom-1 px-3 bg-white hover:bg-orange-500 text-black hover:text-white font-bold text-xs rounded-full transition-colors flex items-center justify-center"
                >
                  <Mail className="w-3.5 h-3.5" />
                </button>
              </div>
              {subscribed && (
                <div className="flex items-center gap-1.5 text-xs text-orange-400 animate-in fade-in">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Subscribed to Weekly Dispatch</span>
                </div>
              )}
            </form>
          </div>

        </div>

        {/* Bottom Bar with Immersive UI Telemetry & System Indicators */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-1 rounded-full">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[10px] uppercase tracking-widest text-slate-400 font-mono">System Online</span>
            </div>
            <span className="text-[10px] text-slate-500 font-mono hidden sm:inline">GLOBAL BAND 8.5+ ENGINE</span>
          </div>

          <p className="text-slate-500 text-xs">© {new Date().getFullYear()} Mr. Fluency Method. All rights reserved.</p>

          <div className="flex items-center gap-6">
            <button
              onClick={() => onNavigate('about-founder')}
              className="hover:text-slate-300 transition-colors"
            >
              Ethics
            </button>
            <button
              onClick={() => onNavigate('resources')}
              className="hover:text-slate-300 transition-colors"
            >
              Vault Archive
            </button>
            <button
              onClick={() => onNavigate('courses')}
              className="hover:text-slate-300 transition-colors"
            >
              Terms
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
