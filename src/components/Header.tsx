import React, { useState, useEffect } from 'react';
import { PageView } from '../types';
import { BRAND_LOGO } from '../data/mockData';
import { Menu, X, Sparkles, User, Globe } from 'lucide-react';

interface HeaderProps {
  currentView: PageView;
  onNavigate: (view: PageView) => void;
  onOpenLogin: () => void;
  onOpenPremium: () => void;
  isArabic: boolean;
  onToggleLanguage: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  onNavigate,
  onOpenLogin,
  onOpenPremium,
  isArabic,
  onToggleLanguage
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { id: PageView; label: string; labelAr: string }[] = [
    { id: 'courses', label: 'COURSES', labelAr: 'الدورات' },
    { id: 'ielts-prep', label: 'IELTS PREP', labelAr: 'تحضير الآيلتس' },
    { id: 'about-founder', label: 'ABOUT FOUNDER', labelAr: 'عن المؤسس' },
    { id: 'resources', label: 'RESOURCES', labelAr: 'المصادر والبنك' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-black/50 backdrop-blur-xl border-b border-white/5 py-3 shadow-2xl shadow-black/60'
          : 'bg-black/20 backdrop-blur-md border-b border-white/5 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <button
          onClick={() => {
            onNavigate('courses');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-3 group text-left cursor-pointer focus:outline-none"
        >
          <div className="relative w-10 h-10 rounded-full p-[1px] bg-gradient-to-br from-orange-400 to-rose-600 border border-white/20 shadow-lg overflow-hidden group-hover:scale-105 transition-transform">
            <img
              src={BRAND_LOGO}
              alt="Mr. Fluency Crest"
              className="w-full h-full object-cover rounded-full"
            />
          </div>
          <div>
            <span className="block text-xl font-bold tracking-tighter bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent italic leading-tight">
              MR. FLUENCY
            </span>
            <span className="block text-[9px] uppercase tracking-[0.25em] text-slate-500 font-mono -mt-0.5">
              ACADEMIC EXCELLENCE
            </span>
          </div>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => {
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`relative text-xs tracking-[0.18em] font-medium transition-all py-1.5 cursor-pointer ${
                  isActive
                    ? 'text-white font-semibold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {isArabic ? item.labelAr : item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-orange-500 to-orange-400 rounded-full shadow-[0_0_8px_rgba(249,115,22,0.6)]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Action Buttons */}
        <div className="hidden md:flex items-center gap-3">
          {/* Language Toggle */}
          <button
            onClick={onToggleLanguage}
            title="Toggle Language"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold text-slate-400 hover:text-white bg-white/5 border border-white/10 hover:border-white/20 transition-colors"
          >
            <Globe className="w-3.5 h-3.5 text-orange-400" />
            <span>{isArabic ? 'English' : 'العربية'}</span>
          </button>

          {/* Login Button */}
          <button
            onClick={onOpenLogin}
            className="text-xs font-semibold tracking-wider text-slate-300 hover:text-white bg-white/5 border border-white/10 hover:border-white/20 px-4 py-2 rounded-full transition-all cursor-pointer flex items-center gap-1.5"
          >
            <User className="w-3.5 h-3.5 text-slate-400" />
            <span>{isArabic ? 'دخول الطالب' : 'LOGIN'}</span>
          </button>

          {/* Join Premium CTA */}
          <button
            onClick={onOpenPremium}
            className="relative group overflow-hidden px-5 py-2 rounded-full font-bold text-xs uppercase tracking-widest text-black bg-white hover:bg-orange-500 hover:text-white transition-all duration-300 shadow-[0_0_15px_rgba(255,255,255,0.15)] hover:shadow-[0_0_20px_rgba(249,115,22,0.4)] cursor-pointer flex items-center gap-2"
          >
            <Sparkles className="w-3.5 h-3.5 text-orange-600 group-hover:text-white" />
            <span>{isArabic ? 'انضم للمنصة' : 'JOIN EXPERIENCE'}</span>
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={onToggleLanguage}
            className="p-2 text-slate-400 hover:text-white"
          >
            <Globe className="w-4 h-4 text-orange-400" />
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-white hover:text-orange-400 transition-colors rounded-full bg-white/5 border border-white/10"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#080808]/95 backdrop-blur-2xl border-b border-white/10 px-6 py-6 space-y-4 animate-in fade-in duration-200">
          <nav className="flex flex-col space-y-2">
            {navItems.map((item) => {
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onNavigate(item.id);
                    setMobileMenuOpen(false);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`text-left text-xs tracking-wider font-semibold py-2.5 px-4 rounded-xl transition-colors ${
                    isActive
                      ? 'bg-white/10 text-orange-400 font-bold border border-white/10'
                      : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {isArabic ? item.labelAr : item.label}
                </button>
              );
            })}
          </nav>

          <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenLogin();
              }}
              className="w-full text-center py-2.5 text-xs font-semibold text-white bg-white/5 rounded-full border border-white/10"
            >
              {isArabic ? 'تسجيل الدخول' : 'LOGIN TO PORTAL'}
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenPremium();
              }}
              className="w-full text-center py-3 text-xs font-bold uppercase tracking-widest text-black bg-white hover:bg-orange-500 hover:text-white rounded-full shadow-lg flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-orange-500" />
              <span>{isArabic ? 'انضم للمنصة' : 'JOIN EXPERIENCE'}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
