import React, { useState } from 'react';
import { DIAGNOSTIC_QUESTIONS } from '../data/mockData';
import { X, Award, CheckCircle2, ArrowRight, RotateCcw, Sparkles } from 'lucide-react';

interface DiagnosticModalProps {
  isOpen: boolean;
  onClose: () => void;
  onEnrollCourse: () => void;
}

export const DiagnosticModal: React.FC<DiagnosticModalProps> = ({
  isOpen,
  onClose,
  onEnrollCourse
}) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);
  const [isCompleted, setIsCompleted] = useState(false);

  if (!isOpen) return null;

  const currentQ = DIAGNOSTIC_QUESTIONS[currentStep];

  const handleSelectOption = (score: number) => {
    const updated = [...selectedAnswers, score];
    setSelectedAnswers(updated);
    if (currentStep < DIAGNOSTIC_QUESTIONS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setIsCompleted(true);
    }
  };

  const calculateResults = () => {
    if (selectedAnswers.length === 0) return { overall: 6.5, target: 8.5 };
    const avg = selectedAnswers.reduce((a, b) => a + b, 0) / selectedAnswers.length;
    const rounded = (Math.round(avg * 2) / 2).toFixed(1);
    return {
      overall: rounded,
      target: '8.5'
    };
  };

  const resetTest = () => {
    setCurrentStep(0);
    setSelectedAnswers([]);
    setIsCompleted(false);
  };

  const results = calculateResults();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-[#0c0c0c] border border-white/15 rounded-[36px] shadow-2xl p-6 sm:p-8 overflow-hidden">
        {/* Ambient Top Glow */}
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-80 h-32 bg-orange-500/15 rounded-full blur-3xl pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {!isCompleted ? (
          <div>
            {/* Header */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2 font-mono">
                <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-orange-400">
                  DIAGNOSTIC QUESTION {currentStep + 1} OF {DIAGNOSTIC_QUESTIONS.length}
                </span>
                <span className="text-xs text-slate-500">
                  Targeting Band 8.5+
                </span>
              </div>
              <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-orange-500 to-amber-400 transition-all duration-300 rounded-full shadow-[0_0_10px_rgba(249,115,22,0.5)]"
                  style={{ width: `${((currentStep + 1) / DIAGNOSTIC_QUESTIONS.length) * 100}%` }}
                />
              </div>
            </div>

            {/* Question */}
            <div className="mb-6">
              <span className="inline-block px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-slate-300 mb-3">
                {currentQ.skill}
              </span>
              <h3 className="text-lg sm:text-xl font-light text-white leading-relaxed">
                {currentQ.question}
              </h3>
            </div>

            {/* Options */}
            <div className="space-y-3 mb-6">
              {currentQ.options.map((opt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSelectOption(opt.score)}
                  className="w-full text-left p-4 rounded-[20px] bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 hover:border-orange-500/50 transition-all group cursor-pointer flex items-center justify-between backdrop-blur-md"
                >
                  <span className="text-xs sm:text-sm text-slate-300 group-hover:text-white pr-4">
                    {opt.text}
                  </span>
                  <div className="w-6 h-6 rounded-full border border-white/20 group-hover:border-orange-500 group-hover:bg-orange-500/20 flex items-center justify-center shrink-0">
                    <ArrowRight className="w-3.5 h-3.5 text-transparent group-hover:text-orange-400 transition-colors" />
                  </div>
                </button>
              ))}
            </div>

            <p className="text-[11px] text-center text-slate-500 font-mono">
              Based on the Cambridge Assessment & IELTS Evaluation Criteria
            </p>
          </div>
        ) : (
          /* Results Screen */
          <div className="text-center py-4 space-y-6 animate-in fade-in duration-300">
            <div className="w-16 h-16 rounded-full bg-orange-500/10 border border-orange-500/30 mx-auto flex items-center justify-center text-orange-400 shadow-[0_0_20px_rgba(249,115,22,0.2)]">
              <Award className="w-8 h-8" />
            </div>

            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-orange-400 font-mono block mb-1">
                DIAGNOSTIC EVALUATION COMPLETE
              </span>
              <h3 className="text-2xl sm:text-3xl font-light text-white">
                Your Projected Starting Band: <span className="text-amber-400 font-mono font-bold">{results.overall}</span>
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 mt-2 max-w-md mx-auto">
                With structured application of the <strong className="text-white font-medium">Mr. Fluency Method</strong>, candidates starting at Band {results.overall} typically reach <strong className="text-orange-400">Band 8.5+ in 8 weeks</strong>.
              </p>
            </div>

            {/* Score comparison grid */}
            <div className="grid grid-cols-2 gap-4 max-w-md mx-auto p-5 bg-white/[0.03] rounded-[24px] border border-white/10 font-mono">
              <div className="text-center">
                <span className="text-xs text-slate-500 block">Current Baseline</span>
                <span className="text-2xl font-bold text-slate-200">Band {results.overall}</span>
              </div>
              <div className="text-center border-l border-white/10">
                <span className="text-xs text-orange-400 block font-semibold">Target Velocity</span>
                <span className="text-2xl font-bold text-amber-400">Band 8.5 - 9.0</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <button
                onClick={resetTest}
                className="w-full sm:w-auto px-5 py-2.5 rounded-full border border-white/15 text-xs font-semibold text-slate-300 hover:text-white hover:bg-white/5 transition-colors flex items-center justify-center gap-2"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Retake Diagnostic</span>
              </button>

              <button
                onClick={() => {
                  onClose();
                  onEnrollCourse();
                }}
                className="w-full sm:w-auto px-7 py-2.5 rounded-full bg-white text-black hover:bg-orange-500 hover:text-white font-bold text-xs uppercase tracking-widest transition-all shadow-[0_0_15px_rgba(255,255,255,0.15)] flex items-center justify-center gap-2"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Enroll in Accelerator</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

