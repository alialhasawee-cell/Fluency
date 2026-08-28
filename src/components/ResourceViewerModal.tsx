import React, { useState } from 'react';
import { ResourceItem } from '../types';
import { X, Download, Play, BookOpen, Share2, CheckCircle2, FileText, ArrowRight } from 'lucide-react';

interface ResourceViewerModalProps {
  resource: ResourceItem | null;
  onClose: () => void;
  onOpenPremium: () => void;
}

export const ResourceViewerModal: React.FC<ResourceViewerModalProps> = ({
  resource,
  onClose,
  onOpenPremium
}) => {
  const [downloaded, setDownloaded] = useState(false);

  if (!resource) return null;

  const handleDownload = () => {
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl max-h-[90vh] bg-[#0c0c0c] border border-white/15 rounded-[36px] shadow-2xl overflow-hidden flex flex-col">
        
        {/* Header Media */}
        <div className="relative h-48 sm:h-56 shrink-0 overflow-hidden">
          <img
            src={resource.image}
            alt={resource.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c0c] via-[#0c0c0c]/50 to-transparent" />

          {/* Close */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-slate-300 hover:text-white rounded-full bg-black/60 hover:bg-black/80 border border-white/10 backdrop-blur-md transition-colors z-10"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-4 left-6 right-6 font-mono">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="px-3 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider bg-orange-500 text-black">
                {resource.type.toUpperCase()}
              </span>
              <span className="text-xs text-slate-400">{resource.meta}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-light text-white tracking-tight">
              {resource.title}
            </h2>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 custom-scrollbar text-sm text-slate-300 leading-relaxed">
          <p className="text-sm sm:text-base text-slate-300">
            {resource.description}
          </p>

          <div className="p-5 rounded-[24px] bg-white/[0.03] border border-white/10 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-400 font-mono">
              <FileText className="w-4 h-4" />
              <span>Curated Lesson Summary & Abstract</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed font-mono">
              {resource.contentSnippet}
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-orange-400 font-mono">
              Key Academic Takeaways
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-orange-400 mt-1.5 shrink-0" />
                <span>Structural integration of high-density academic collocations without stiffness.</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-orange-400 mt-1.5 shrink-0" />
                <span>The cognitive 3-stage formulation model: Pre-acoustic mapping, lexical retrieval, and rhythmic delivery.</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-orange-400 mt-1.5 shrink-0" />
                <span>Full annotation breakdown from Oxford and Cambridge corpus databases.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 sm:p-6 bg-black/60 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 shrink-0 font-mono">
          <div className="text-xs text-slate-500">
            Available in <span className="text-white font-medium">Mr. Fluency Open Vault</span>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={handleDownload}
              className="flex-1 sm:flex-none px-5 py-2.5 rounded-full border border-white/15 hover:border-white/30 text-xs font-semibold text-white transition-colors flex items-center justify-center gap-2"
            >
              {downloaded ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5 text-orange-400" />
                  <span className="text-orange-400">Saved to Vault</span>
                </>
              ) : (
                <>
                  <Download className="w-3.5 h-3.5 text-orange-400" />
                  <span>Download Resource</span>
                </>
              )}
            </button>

            <button
              onClick={() => {
                onClose();
                onOpenPremium();
              }}
              className="flex-1 sm:flex-none px-6 py-2.5 rounded-full bg-white text-black hover:bg-orange-500 hover:text-white font-bold text-xs uppercase tracking-widest transition-all shadow-[0_0_15px_rgba(255,255,255,0.15)] flex items-center justify-center gap-1.5"
            >
              <span>Unlock Full Vault</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

