import React, { useState } from 'react';
import { X, Play, Volume2, VolumeX, Maximize2, Sparkles, Award } from 'lucide-react';
import { FOUNDER_IMAGE_HERO } from '../data/mockData';

interface TrailerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onEnroll: () => void;
}

export const TrailerModal: React.FC<TrailerModalProps> = ({ isOpen, onClose, onEnroll }) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl bg-[#0c0c0c] border border-white/15 rounded-[36px] shadow-2xl overflow-hidden">
        
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-300 hover:text-white rounded-full bg-black/60 hover:bg-black/90 border border-white/10 backdrop-blur-md transition-colors z-20"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Video Screen Simulation */}
        <div className="relative aspect-video bg-black overflow-hidden group">
          <img
            src={FOUNDER_IMAGE_HERO}
            alt="Trailer Still"
            className="w-full h-full object-cover opacity-75"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40" />

          {/* Cinematic overlay banner */}
          <div className="absolute top-6 left-6 flex items-center gap-2 font-mono">
            <div className="px-3 py-1 rounded-full bg-orange-500 text-black font-bold text-[9px] tracking-widest uppercase">
              CINEMATIC PREVIEW
            </div>
            <span className="text-xs text-white font-medium">The Mr. Fluency Masterclass Trailer</span>
          </div>

          {/* Center Play indicator or Pulse */}
          <div className="absolute inset-0 flex items-center justify-center">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="w-20 h-20 rounded-full bg-white text-black flex items-center justify-center shadow-[0_0_30px_rgba(255,255,255,0.4)] hover:scale-110 hover:bg-orange-500 hover:text-white transition-all cursor-pointer"
            >
              {isPlaying ? <Play className="w-8 h-8 fill-current ml-1" /> : <Play className="w-8 h-8 fill-current ml-1" />}
            </button>
          </div>

          {/* Subtitles simulation */}
          <div className="absolute bottom-16 left-6 right-6 text-center">
            <p className="inline-block px-5 py-2 rounded-full bg-black/80 backdrop-blur-md text-xs sm:text-sm text-slate-200 font-serif italic border border-white/15">
              "We do not teach you to memorize. We teach you to structure thought in real-time."
            </p>
          </div>

          {/* Video Controls Bar */}
          <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black to-transparent flex items-center justify-between text-white text-xs font-mono">
            <div className="flex items-center gap-3">
              <button onClick={() => setIsPlaying(!isPlaying)} className="hover:text-orange-400 transition-colors">
                <Play className="w-4 h-4 fill-current" />
              </button>
              <button onClick={() => setIsMuted(!isMuted)} className="hover:text-orange-400 transition-colors">
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
              <span className="text-slate-500 text-[11px]">02:14 / 03:45</span>
            </div>

            {/* Fake progress bar */}
            <div className="flex-1 mx-4 h-1 bg-white/20 rounded-full overflow-hidden">
              <div className="h-full w-2/3 bg-orange-500 rounded-full shadow-[0_0_8px_rgba(249,115,22,0.6)]" />
            </div>

            <div className="flex items-center gap-3">
              <span className="text-[10px] font-bold text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded-full border border-amber-400/20">4K UHD</span>
              <Maximize2 className="w-4 h-4 text-slate-400 hover:text-white cursor-pointer transition-colors" />
            </div>
          </div>
        </div>

        {/* Action Bottom */}
        <div className="p-5 bg-black/60 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10">
          <div className="flex items-center gap-3">
            <Award className="w-5 h-5 text-orange-400 shrink-0" />
            <div>
              <span className="text-xs font-bold text-white block">Mentored by Alexander Reed</span>
              <span className="text-[11px] text-slate-400 font-mono">Over 5,000 students trained across 42 countries</span>
            </div>
          </div>

          <button
            onClick={() => {
              onClose();
              onEnroll();
            }}
            className="w-full sm:w-auto px-7 py-2.5 rounded-full bg-white text-black hover:bg-orange-500 hover:text-white font-bold text-xs uppercase tracking-widest transition-all shadow-[0_0_15px_rgba(255,255,255,0.15)] flex items-center justify-center gap-2"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Join Fellowship & Unlock Modules</span>
          </button>
        </div>

      </div>
    </div>
  );
};

