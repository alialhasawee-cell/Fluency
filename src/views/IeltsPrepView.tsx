import React, { useState } from 'react';
import { PageView } from '../types';
import { SKILLS_PILLARS, ARSENAL_MATERIALS } from '../data/mockData';
import {
  Sparkles,
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronRight,
  BookOpen,
  Volume2,
  FileCheck,
  Search,
  Copy,
  Check,
  RotateCcw
} from 'lucide-react';

interface IeltsPrepViewProps {
  onNavigate: (view: PageView) => void;
  onOpenDiagnostic: () => void;
  onOpenPremium: () => void;
  isArabic: boolean;
}

export const IeltsPrepView: React.FC<IeltsPrepViewProps> = ({
  onNavigate,
  onOpenDiagnostic,
  onOpenPremium,
  isArabic
}) => {
  const [selectedSkillId, setSelectedSkillId] = useState<string>('speaking');
  const [activeArsenalTab, setActiveArsenalTab] = useState<string | null>(null);
  const [copiedWord, setCopiedWord] = useState<string | null>(null);
  const [lexiconSearch, setLexiconSearch] = useState('');

  const currentSkill = SKILLS_PILLARS.find((s) => s.id === selectedSkillId) || SKILLS_PILLARS[0];

  const sampleLexicon = [
    { word: 'Equivocal', collocations: 'Remain equivocal, equivocal response', band: 'Band 9.0', definition: 'Open to more than one interpretation; ambiguous.' },
    { word: 'Salient', collocations: 'Salient feature, salient argument', band: 'Band 8.5', definition: 'Most noticeable or important.' },
    { word: 'Exacerbate', collocations: 'Exacerbate the issue, exacerbate tensions', band: 'Band 8.5', definition: 'Make a problem, bad situation, or negative feeling worse.' },
    { word: 'Dichotomy', collocations: 'False dichotomy, sharp dichotomy', band: 'Band 9.0', definition: 'A division or contrast between two things that are represented as being entirely different.' },
    { word: 'Juxtaposition', collocations: 'Striking juxtaposition, side-by-side juxtaposition', band: 'Band 9.0', definition: 'The fact of two things being seen or placed close together with contrasting effect.' },
  ].filter(item => item.word.toLowerCase().includes(lexiconSearch.toLowerCase()) || item.definition.toLowerCase().includes(lexiconSearch.toLowerCase()));

  const handleCopy = (word: string) => {
    navigator.clipboard?.writeText(word);
    setCopiedWord(word);
    setTimeout(() => setCopiedWord(null), 2000);
  };

  return (
    <div className="relative z-10 pt-28 sm:pt-32 pb-20">
      
      {/* ===================== HERO / HEADER SECTION ===================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20 text-center">
        <div className="bg-orange-500 text-black text-[10px] font-bold tracking-[0.2em] uppercase px-3.5 py-1.5 rounded-full w-fit mx-auto mb-4 flex items-center gap-2 shadow-[0_0_15px_rgba(249,115,22,0.3)]">
          <Sparkles className="w-3.5 h-3.5" />
          <span>{isArabic ? 'الطريق إلى 8.5+' : 'THE PATH TO 8.5+'}</span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight text-white max-w-3xl mx-auto leading-tight mb-4">
          Precision Targeting for <span className="italic font-serif text-slate-400">High-Stakes</span> Performance.
        </h1>

        <p className="text-sm sm:text-base text-slate-400 font-normal leading-relaxed max-w-2xl mx-auto mb-8">
          {isArabic
            ? 'نظامنا التشخيصي المتقدم يحدد بدقة نقاط الضعف الدقيقة في لغتك، ليغلق الفجوة بشكل منهجي بين الدرجة 7.0 و 8.5+ عبر التحليل الأكاديمي الدقيق.'
            : 'Our proprietary diagnostic framework pinpoints micro-deficiencies in your linguistic output, systematically closing the gap between Band 7.0 and Band 8.5+ through forensic analysis.'}
        </p>

        {/* Diagnostic Banner Box */}
        <div className="max-w-xl mx-auto p-6 rounded-[32px] bg-white/[0.03] border border-white/10 backdrop-blur-2xl shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-4 text-left">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-orange-400 font-mono block mb-1">
              AI-ASSISTED LEVEL EVALUATOR
            </span>
            <h3 className="text-base font-light text-white">
              Take the 3-Minute Band 8.5+ Diagnostic
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Identifies your exact baseline across all 4 criteria.
            </p>
          </div>

          <button
            onClick={onOpenDiagnostic}
            className="w-full sm:w-auto px-6 py-3 rounded-full bg-white text-black hover:bg-orange-500 hover:text-white font-bold text-xs uppercase tracking-widest transition-all duration-300 shadow-md shadow-white/10 shrink-0 flex items-center justify-center gap-2"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>DIAGNOSTIC</span>
          </button>
        </div>
      </section>

      {/* ===================== PRECISION TARGETING INTERACTIVE BARS ===================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: 4 Skill Sliders / Progress bars */}
          <div className="lg:col-span-6 space-y-4">
            <div className="mb-4">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-orange-400 font-mono block mb-1">
                COMPETENCY MATRIX
              </span>
              <h2 className="text-2xl sm:text-3xl font-light tracking-tight text-white">
                The 4 Precision <span className="italic font-serif text-slate-400">Targeting Modules</span>
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Click any skill module to inspect its sub-curriculum and band optimization parameters.
              </p>
            </div>

            <div className="space-y-3">
              {SKILLS_PILLARS.map((skill) => {
                const isSelected = selectedSkillId === skill.id;
                return (
                  <button
                    key={skill.id}
                    onClick={() => setSelectedSkillId(skill.id)}
                    className={`w-full text-left p-5 rounded-[24px] border transition-all duration-300 cursor-pointer backdrop-blur-xl ${
                      isSelected
                        ? 'bg-white/[0.08] border-orange-500/60 shadow-xl shadow-orange-500/10'
                        : 'bg-white/[0.03] border-white/10 hover:border-white/20'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2.5">
                      <div className="flex items-center gap-3">
                        <span
                          className="material-symbols-outlined text-xl text-orange-400"
                        >
                          {skill.icon}
                        </span>
                        <div>
                          <h3 className="text-sm font-bold text-white">
                            {skill.name}
                          </h3>
                          <span className="text-[11px] text-slate-400 font-mono">
                            {skill.avgBandImprovement}
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-sm font-mono font-bold text-white">
                          {skill.percentage}%
                        </span>
                        <span className="block text-[10px] text-slate-500 font-mono">Target Mastery</span>
                      </div>
                    </div>

                    {/* Progress Track */}
                    <div className="w-full h-1.5 bg-black/50 rounded-full overflow-hidden p-[1px] border border-white/5">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-orange-400 to-amber-300 transition-all duration-700 ease-out"
                        style={{
                          width: `${skill.percentage}%`
                        }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Deep Dive Panel into Selected Skill */}
          <div className="lg:col-span-6">
            <div className="p-6 sm:p-8 rounded-[32px] bg-white/[0.03] border border-white/10 shadow-2xl backdrop-blur-2xl relative overflow-hidden">
              
              {/* Background ambient badge */}
              <div className="absolute top-4 right-4 text-7xl font-mono font-black text-white/5 pointer-events-none">
                {currentSkill.num}
              </div>

              <div className="relative z-10 space-y-6">
                <div className="flex items-center gap-3">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center border border-orange-500/30 bg-orange-500/10 shadow-lg"
                  >
                    <span
                      className="material-symbols-outlined text-2xl text-orange-400"
                    >
                      {currentSkill.icon}
                    </span>
                  </div>
                  <div>
                    <span className="text-[9px] uppercase font-bold tracking-[0.2em] text-orange-400 font-mono block">
                      DEEP DIVE MODULE
                    </span>
                    <h3 className="text-xl font-light text-white">
                      {currentSkill.name} Architecture
                    </h3>
                  </div>
                </div>

                <p className="text-sm text-slate-400 leading-relaxed">
                  {currentSkill.expandedDetails}
                </p>

                {/* Sub-skills grid */}
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-300 font-mono mb-3">
                    Sub-Skill Calibration Modules
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {currentSkill.subSkills.map((sub, idx) => (
                      <div
                        key={idx}
                        className="p-3 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center gap-2.5 text-xs text-slate-300"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-orange-400 shrink-0" />
                        <span className="font-medium">{sub}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <div className="text-xs text-slate-500 font-mono">
                    AI Mock Grading & Audio Feedback
                  </div>
                  <button
                    onClick={onOpenPremium}
                    className="px-5 py-2.5 rounded-full bg-white hover:bg-orange-500 text-black hover:text-white font-bold text-xs uppercase tracking-wider transition-colors shadow-md flex items-center gap-1.5"
                  >
                    <span>Master {currentSkill.name}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ===================== THE ARSENAL SECTION ===================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-orange-400 font-mono block mb-2">
            PRACTICE SUITE
          </span>
          <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-white">
            The Candidate <span className="italic font-serif text-slate-400">Arsenal</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-2">
            Every candidate receives instant unmetered access to our full suite of rigorous diagnostic instruments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {ARSENAL_MATERIALS.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveArsenalTab(item.id)}
              className="group rounded-[32px] bg-white/[0.03] border border-white/10 hover:border-orange-500/50 backdrop-blur-xl overflow-hidden shadow-2xl transition-all duration-300 hover:-translate-y-1.5 cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-black/30" />
                  
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-orange-500 text-black text-[10px] font-bold tracking-widest uppercase font-mono shadow-md">
                    {item.badge}
                  </div>

                  <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-[10px] font-mono text-slate-300 border border-white/10">
                    {item.meta}
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-orange-400 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed line-clamp-3">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0 flex items-center justify-between text-xs font-mono font-semibold text-slate-300 group-hover:text-orange-400 border-t border-white/10 pt-4">
                <span>Launch Instrument</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===================== ARSENAL INTERACTIVE MODAL / DRAWER ===================== */}
      {activeArsenalTab && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative w-full max-w-3xl max-h-[85vh] bg-[#0c0c0c] border border-white/15 rounded-[32px] shadow-2xl p-6 sm:p-8 overflow-y-auto custom-scrollbar backdrop-blur-2xl">
            
            <button
              onClick={() => setActiveArsenalTab(null)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-full bg-white/5 hover:bg-white/10 transition-colors"
            >
              ✕
            </button>

            {/* If Mock Exams */}
            {activeArsenalTab === 'mock-exams' && (
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <FileCheck className="w-6 h-6 text-orange-400" />
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-widest text-orange-400 font-mono">SIMULATED TESTING</span>
                    <h3 className="text-xl font-light text-white">Full IELTS Academic Mock Simulator</h3>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { title: 'Academic Mock 01: Oxford Standard', duration: '2 Hours 45 Min', level: 'Band 7.5 - 9.0' },
                    { title: 'Academic Mock 02: Cambridge Series', duration: '2 Hours 45 Min', level: 'Band 8.0+' },
                    { title: 'Academic Mock 03: Executive Discourse', duration: '2 Hours 45 Min', level: 'Band 8.5+' },
                    { title: 'Academic Mock 04: Advanced Science & Humanities', duration: '2 Hours 45 Min', level: 'Band 8.5 - 9.0' },
                  ].map((exam, idx) => (
                    <div key={idx} className="p-4 rounded-[20px] bg-white/[0.03] border border-white/10 hover:border-orange-500/50 transition-colors">
                      <h4 className="text-sm font-bold text-white">{exam.title}</h4>
                      <div className="flex items-center justify-between text-xs text-slate-400 mt-2 mb-3 font-mono">
                        <span>{exam.duration}</span>
                        <span className="text-orange-400 font-semibold">{exam.level}</span>
                      </div>
                      <button
                        onClick={() => {
                          setActiveArsenalTab(null);
                          onOpenPremium();
                        }}
                        className="w-full py-2.5 rounded-full bg-white/10 hover:bg-orange-500 hover:text-black text-xs font-bold text-white transition-colors text-center font-mono"
                      >
                        Start Examination Under Timed Conditions
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* If Lexicon */}
            {activeArsenalTab === 'lexicon-vault' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <BookOpen className="w-6 h-6 text-orange-400" />
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-widest text-orange-400 font-mono">LEXICAL VAULT</span>
                      <h3 className="text-xl font-light text-white">Band 8.5+ High-Yield Academic Lexicon</h3>
                    </div>
                  </div>
                </div>

                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    type="text"
                    value={lexiconSearch}
                    onChange={(e) => setLexiconSearch(e.target.value)}
                    placeholder="Search academic keywords, collocations, definitions..."
                    className="w-full bg-white/5 border border-white/10 rounded-full pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-orange-400"
                  />
                </div>

                <div className="space-y-3">
                  {sampleLexicon.map((item, idx) => (
                    <div key={idx} className="p-4 rounded-[20px] bg-white/[0.03] border border-white/10 flex items-center justify-between">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-base font-bold text-white">{item.word}</span>
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-orange-500/20 text-orange-400 border border-orange-500/30">{item.band}</span>
                        </div>
                        <p className="text-xs text-slate-400">{item.definition}</p>
                        <p className="text-[11px] text-orange-300 font-mono">Collocations: {item.collocations}</p>
                      </div>
                      <button
                        onClick={() => handleCopy(item.word)}
                        className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
                        title="Copy word"
                      >
                        {copiedWord === item.word ? <Check className="w-4 h-4 text-orange-400" /> : <Copy className="w-4 h-4" />}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* If Audio Lab */}
            {activeArsenalTab === 'audio-clinic' && (
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <Volume2 className="w-6 h-6 text-orange-400" />
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-widest text-orange-400 font-mono">PHONETIC CLINIC</span>
                    <h3 className="text-xl font-light text-white">Fluency & Intonation Lab</h3>
                  </div>
                </div>

                <p className="text-xs text-slate-400">
                  Listen to side-by-side contrast audio samples deconstructing robotic cadence vs. native-speed connected speech.
                </p>

                <div className="space-y-3">
                  {[
                    { title: 'Intonation Contours in Part 3 Counter-Arguments', duration: '08:20', speaker: 'Alexander Reed' },
                    { title: 'Eliminating Hesitation Fillers ("Um / Like") with Strategic Pausing', duration: '12:45', speaker: 'Alexander Reed' },
                    { title: 'Vowel Glides & Elision in Rapid Native Academics', duration: '09:15', speaker: 'Oxford Faculty Guest' },
                  ].map((audio, idx) => (
                    <div key={idx} className="p-4 rounded-[20px] bg-white/[0.03] border border-white/10 flex items-center justify-between">
                      <div>
                        <h4 className="text-xs font-bold text-white">{audio.title}</h4>
                        <span className="text-[11px] text-slate-500 font-mono">{audio.speaker} • {audio.duration}</span>
                      </div>
                      <button
                        onClick={() => {
                          setActiveArsenalTab(null);
                          onOpenPremium();
                        }}
                        className="px-4 py-2 rounded-full bg-white text-black hover:bg-orange-500 hover:text-white font-bold text-xs transition-colors uppercase tracking-wider font-mono"
                      >
                        Play Audio
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
};

