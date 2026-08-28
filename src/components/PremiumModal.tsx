import React, { useState } from 'react';
import { X, Check, Sparkles, Shield, Zap, Crown } from 'lucide-react';

interface PremiumModalProps {
  isOpen: boolean;
  onClose: () => void;
  isArabic: boolean;
}

export const PremiumModal: React.FC<PremiumModalProps> = ({ isOpen, onClose, isArabic }) => {
  const [billingCycle, setBillingCycle] = useState<'annual' | 'quarterly'>('annual');
  const [success, setSuccess] = useState(false);

  if (!isOpen) return null;

  const handleJoin = (planName: string) => {
    setSuccess(true);
    setTimeout(() => {
      setSuccess(false);
      onClose();
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl bg-[#0c0c0c] border border-white/15 rounded-[36px] shadow-2xl overflow-hidden p-6 sm:p-8">
        
        {/* Decorative background glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-colors z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {success ? (
          <div className="text-center py-12 space-y-4">
            <div className="w-16 h-16 rounded-full bg-orange-500/20 text-orange-400 mx-auto flex items-center justify-center border border-orange-500/30 shadow-[0_0_25px_rgba(249,115,22,0.3)]">
              <Crown className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-light text-white">
              Welcome to the Mr. Fluency Fellowship
            </h3>
            <p className="text-sm text-slate-400 font-mono">
              Your student credentials and high-yield curriculum portal access have been prepared.
            </p>
          </div>
        ) : (
          <div>
            {/* Header */}
            <div className="text-center max-w-lg mx-auto mb-8">
              <div className="bg-orange-500 text-black text-[10px] font-bold tracking-[0.2em] uppercase px-3.5 py-1.5 rounded-full w-fit mx-auto mb-3 flex items-center gap-1.5 shadow-[0_0_15px_rgba(249,115,22,0.3)]">
                <Crown className="w-3.5 h-3.5" />
                <span>ELITE FELLOWSHIP ACCESS</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-light text-white tracking-tight">
                Accelerate to Band 8.5+ with <span className="italic font-serif text-slate-400">World-Class Mentorship</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 mt-2">
                Gain unmetered access to all Masterclasses, AI Mock evaluations, and personalized writing reviews by Alexander Reed.
              </p>

              {/* Billing Toggle */}
              <div className="inline-flex items-center bg-white/5 p-1 rounded-full border border-white/10 mt-5 font-mono">
                <button
                  onClick={() => setBillingCycle('annual')}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                    billingCycle === 'annual'
                      ? 'bg-white text-black shadow-md'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Annual Pass (Save 35%)
                </button>
                <button
                  onClick={() => setBillingCycle('quarterly')}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                    billingCycle === 'quarterly'
                      ? 'bg-white text-black shadow-md'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Quarterly
                </button>
              </div>
            </div>

            {/* Pricing Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Tier 1: Scholar */}
              <div className="p-6 rounded-[28px] bg-white/[0.03] border border-white/10 hover:border-white/20 flex flex-col justify-between backdrop-blur-md">
                <div>
                  <h3 className="text-lg font-bold text-white">Scholar Tier</h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Self-paced rigorous preparation with all video lessons.
                  </p>
                  <div className="mt-4 mb-5 font-mono">
                    <span className="text-3xl font-bold text-white">
                      {billingCycle === 'annual' ? '$29' : '$39'}
                    </span>
                    <span className="text-xs text-slate-500"> / month</span>
                  </div>
                  <ul className="space-y-2.5 text-xs text-slate-300">
                    <li className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-orange-400" />
                      <span>All 3 Core Masterclasses (50+ Hours)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-orange-400" />
                      <span>Complete IELTS Vault & Lexicon access</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-orange-400" />
                      <span>4 Full Cambridge-Style Mock Exams</span>
                    </li>
                    <li className="flex items-center gap-2 text-slate-500">
                      <X className="w-3.5 h-3.5" />
                      <span>1-on-1 Essay Marking with Alexander Reed</span>
                    </li>
                  </ul>
                </div>

                <button
                  onClick={() => handleJoin('Scholar')}
                  className="w-full mt-6 py-2.5 rounded-full border border-white/20 text-white hover:bg-white/10 font-bold text-xs uppercase tracking-wider transition-colors"
                >
                  Select Scholar
                </button>
              </div>

              {/* Tier 2: Elite Fellow */}
              <div className="relative p-6 rounded-[28px] bg-white/[0.05] border-2 border-orange-500/80 flex flex-col justify-between shadow-2xl shadow-orange-500/10 backdrop-blur-xl">
                <div className="absolute -top-3 right-5 px-3 py-0.5 rounded-full bg-orange-500 text-black font-bold text-[9px] uppercase tracking-widest font-mono shadow-md">
                  MOST POPULAR
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <Crown className="w-4 h-4 text-amber-400" />
                    <h3 className="text-lg font-bold text-white">Elite Fellowship</h3>
                  </div>
                  <p className="text-xs text-slate-300 mt-1">
                    Direct mentorship, live weekly masterclasses, and essay feedback.
                  </p>
                  <div className="mt-4 mb-5 font-mono">
                    <span className="text-3xl font-bold text-orange-400">
                      {billingCycle === 'annual' ? '$59' : '$79'}
                    </span>
                    <span className="text-xs text-slate-400"> / month</span>
                  </div>
                  <ul className="space-y-2.5 text-xs text-slate-200">
                    <li className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-orange-400" />
                      <span className="font-semibold text-white">Unlimited 1-on-1 Task 1 & 2 Essay Grading</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-orange-400" />
                      <span>Live Bi-Weekly Dialectic Speaking Labs</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-orange-400" />
                      <span>VIP Telegram Direct Channel with Alexander</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-orange-400" />
                      <span>Band 8.5 Score Guarantee or Full Refund</span>
                    </li>
                  </ul>
                </div>

                <button
                  onClick={() => handleJoin('Elite Fellowship')}
                  className="w-full mt-6 py-3 rounded-full bg-white text-black hover:bg-orange-500 hover:text-white font-bold text-xs uppercase tracking-widest transition-all shadow-[0_0_20px_rgba(255,255,255,0.15)] flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Join Elite Fellowship</span>
                </button>
              </div>

            </div>

            {/* Bottom guarantee */}
            <div className="mt-6 text-center flex items-center justify-center gap-2 text-xs text-slate-500 font-mono">
              <Shield className="w-4 h-4 text-orange-400" />
              <span>30-Day Unconditional Money-Back Guarantee • Cancel anytime</span>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

