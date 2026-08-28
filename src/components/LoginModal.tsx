import React, { useState } from 'react';
import { X, Lock, Mail, ArrowRight, CheckCircle2 } from 'lucide-react';
import { BRAND_LOGO } from '../data/mockData';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  isArabic: boolean;
}

export const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose, isArabic }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl animate-in fade-in duration-200">
      <div className="relative w-full max-w-md bg-[#0c0c0c] border border-white/15 rounded-[36px] shadow-2xl p-6 sm:p-8 overflow-hidden">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {isSubmitted ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-14 h-14 rounded-full bg-orange-500/20 text-orange-400 mx-auto flex items-center justify-center border border-orange-500/30 shadow-[0_0_20px_rgba(249,115,22,0.3)]">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-light text-white">
              Authenticated Successfully
            </h3>
            <p className="text-xs text-slate-400 font-mono">
              Redirecting to your student dashboard and assignment desk...
            </p>
          </div>
        ) : (
          <div>
            <div className="text-center mb-6">
              <div className="w-12 h-12 rounded-full p-[1px] bg-gradient-to-br from-orange-400 to-rose-600 border border-white/20 mx-auto mb-3 overflow-hidden shadow-lg">
                <img
                  src={BRAND_LOGO}
                  alt="Mr. Fluency"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
              <h3 className="text-2xl font-light text-white tracking-tight">
                {isArabic ? 'بوابة الطلاب المعتمدين' : 'Student Portal Login'}
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Access your video lectures, essay marking, and AI mock tests.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 font-mono">
              <div>
                <label className="block text-[11px] font-semibold text-slate-300 mb-1.5 uppercase tracking-wider">
                  Academic Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="student@oxford.alumni / scholar@domain.com"
                    className="w-full bg-white/5 border border-white/10 rounded-full pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-orange-400 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-300 mb-1.5 uppercase tracking-wider">
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full bg-white/5 border border-white/10 rounded-full pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-orange-400 transition-colors"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between text-[11px] text-slate-400">
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input type="checkbox" className="rounded bg-white/10 border-white/20 text-orange-500" defaultChecked />
                  <span>Remember Session</span>
                </label>
                <button type="button" className="text-orange-400 hover:underline">
                  Forgot Password?
                </button>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-full bg-white text-black hover:bg-orange-500 hover:text-white font-bold text-xs uppercase tracking-widest transition-all shadow-[0_0_15px_rgba(255,255,255,0.15)] flex items-center justify-center gap-2"
              >
                <span>Enter Portal</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>

            <div className="mt-6 pt-4 border-t border-white/10 text-center text-xs text-slate-400 font-mono">
              <span>Not an enrolled student yet? </span>
              <button
                onClick={onClose}
                className="text-orange-400 font-semibold hover:underline ml-1"
              >
                Explore Courses
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

