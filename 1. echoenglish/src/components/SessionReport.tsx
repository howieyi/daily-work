import React, { useEffect, useState } from "react";

interface SessionReportProps {
  score: number;
  onPracticeAgain: () => void;
  onFinish: (additionalMinsSec: number) => void;
}

export default function SessionReport({
  score,
  onPracticeAgain,
  onFinish,
}: SessionReportProps) {
  const [animatedScore, setAnimatedScore] = useState(0);

  useEffect(() => {
    // Elegant roll-up score animation on mount
    const timer = setInterval(() => {
      setAnimatedScore(prev => {
        if (prev < score) {
          return prev + 1;
        }
        clearInterval(timer);
        return score;
      });
    }, 20);

    return () => clearInterval(timer);
  }, [score]);

  const handleSpeechPronunciation = (word: string) => {
    if ("speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(word);
      utterance.lang = "en-US";
      utterance.rate = 0.85;
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="space-y-6 pb-28 animate-fade-in max-w-lg mx-auto">
      
      {/* Top Bar Close */}
      <div className="flex justify-between items-center py-2">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => onFinish(0)}
            className="hover:bg-[#e6e7f2] hover:text-black transition-colors p-2 rounded-full active:opacity-85 text-on-surface-variant cursor-pointer"
          >
            <span className="material-symbols-outlined font-bold text-lg">close</span>
          </button>
          <h1 className="text-base font-bold font-display text-brand-blue">Session Overview</h1>
        </div>
        <span className="text-xs font-bold bg-[#6cf8bb] text-emerald-950 px-2.5 py-1 rounded-full">7 🔥 Stroke</span>
      </div>

      {/* Hero radial score ring representations */}
      <section className="flex flex-col items-center py-6 bg-brand-surface rounded-2xl shadow-diffused border border-[#ecedf7]">
        <div className="relative w-40 h-40 rounded-full flex items-center justify-center shadow-inner overflow-hidden mb-4 bg-[#f2f3fd]">
          
          {/* Circular gradient outline representing score proportion */}
          <div 
            className="absolute inset-0 transition-transform duration-1000 ease-out"
            style={{
              background: `conic-gradient(#0058be ${animatedScore * 3.6}deg, #ecedf7 0deg)`
            }}
          />
          <div className="absolute inset-[10px] bg-white rounded-full"></div>
          
          <div className="relative z-10 flex flex-col items-center">
            <span className="font-display font-bold text-4xl text-brand-blue leading-none">
              {animatedScore}
            </span>
            <span className="font-bold text-[10px] tracking-wider text-on-surface-variant uppercase mt-1">
              / 100 Acc.
            </span>
          </div>
        </div>

        <h2 className="font-display text-base font-bold text-on-surface">Great Progress, Alex!</h2>
        <p className="text-xs text-on-surface-variant text-center px-6 mt-1 font-medium leading-relaxed">
          You are improving faster than <strong>78%</strong> of vocabulary learners at your level. Keep voicing out!
        </p>
      </section>

      {/* Bento breakdown section grids */}
      <div className="grid grid-cols-1 gap-6">
        
        {/* Pronunciation Ratings list */}
        <section className="bg-brand-surface p-5 rounded-2xl shadow-diffused border border-[#ecedf7] space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-brand-blue text-lg">record_voice_over</span>
              <h3 className="font-display font-bold text-sm text-on-surface">Pronunciation Review</h3>
            </div>
            <span className="text-[10px] font-bold text-brand-blue bg-[#f2f3fd] px-2 py-0.5 rounded">
              82% Average
            </span>
          </div>

          <div className="space-y-3">
            {/* Word Rating item - Thorough */}
            <div className="flex items-center justify-between p-3 bg-[#f2f3fd]/55 rounded-xl border border-transparent hover:border-brand-blue/10 transition-all">
              <div className="flex flex-col">
                <span className="text-xs font-bold text-on-surface">Thorough</span>
                <span className="text-[10px] text-on-surface-variant font-mono">/ˈθʌr.ə/</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-extrabold text-brand-blue px-2 py-0.5 bg-brand-blue/5 rounded">82% OK</span>
                <button 
                  onClick={() => handleSpeechPronunciation("Thorough")}
                  className="p-1.5 rounded-full text-[#727785] hover:text-brand-blue hover:bg-brand-blue/5 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[17px]">volume_up</span>
                </button>
              </div>
            </div>

            {/* Word Rating item - Queue */}
            <div className="flex items-center justify-between p-3 bg-[#f2f3fd]/55 rounded-xl border border-transparent hover:border-brand-blue/10 transition-all">
              <div className="flex flex-col">
                <span className="text-xs font-bold text-on-surface">Queue</span>
                <span className="text-[10px] text-on-surface-variant font-mono">/kjuː/</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-extrabold text-[#006c49] px-2 py-0.5 bg-brand-mint/20 rounded">90% Great</span>
                <button 
                  onClick={() => handleSpeechPronunciation("Queue")}
                  className="p-1.5 rounded-full text-[#727785] hover:text-brand-blue hover:bg-brand-blue/5 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[17px]">volume_up</span>
                </button>
              </div>
            </div>

            {/* Word Rating item - Hierarchy */}
            <div className="flex items-center justify-between p-3 bg-[#f2f3fd]/55 rounded-xl border border-red-200">
              <div className="flex flex-col">
                <span className="text-xs font-bold text-on-surface">Hierarchy</span>
                <span className="text-[10px] text-red-650 font-bold">Check pronunciation</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-extrabold text-red-700 px-2 py-0.5 bg-red-50 rounded">60% Practice</span>
                <button 
                  onClick={() => handleSpeechPronunciation("Hierarchy")}
                  className="p-1.5 rounded-full text-[#727785] hover:text-brand-blue hover:bg-brand-blue/5 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[17px]">volume_up</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Grammar evaluation segment */}
        <section className="bg-brand-surface p-5 rounded-2xl shadow-diffused border border-[#ecedf7] flex flex-col space-y-4">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#924700] text-lg">menu_book</span>
            <h3 className="font-display font-bold text-sm text-on-surface">Grammar Coaching</h3>
          </div>

          <div className="bg-[#f2f3fd]/60 rounded-xl p-4 space-y-3 flex-grow border border-[#ecedf7]/30">
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-red-650 tracking-wider uppercase block">You typed/said</span>
              <p className="text-xs font-medium line-through text-on-surface-variant">&quot;I has a book for the class.&quot;</p>
            </div>
            
            <div className="h-px bg-[#ecedf7] w-full"></div>
            
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-emerald-700 tracking-wider uppercase block">Better Alternative</span>
              <p className="text-xs font-bold text-on-surface">
                &quot;I <span className="text-brand-blue underline font-sans">have</span> a book for the class.&quot;
              </p>
            </div>

            <div className="bg-white/60 p-3 rounded-lg border border-[#ecedf7] mt-3">
              <p className="text-[11px] text-on-surface-variant leading-relaxed italic font-medium">
                <strong>Rule explanation:</strong> For the singular first person pronoun &apos;I&apos;, the standard plural helper &apos;have&apos; must manifest. Singular &apos;has&apos; is locked to third-person singulars (he/she/it).
              </p>
            </div>
          </div>
        </section>

        {/* Vocabulary growth bar column chart */}
        <section className="bg-brand-blue p-5 rounded-2xl shadow-interactive relative overflow-hidden text-white">
          <div className="absolute top-0 right-0 p-6 opacity-10 flex items-center">
            <span className="material-symbols-outlined text-[100px]" style={{ fontVariationSettings: "'FILL' 1" }}>
              insights
            </span>
          </div>

          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="space-y-1">
              <h3 className="font-display font-bold text-base">Vocabulary Expansion</h3>
              <p className="text-xs text-white/80">You mastered 12 essential oral terms this week.</p>
            </div>

            {/* Static clean CSS bar counters */}
            <div className="flex items-end gap-3 self-center sm:self-auto pt-2">
              <div className="flex flex-col items-center gap-1">
                <div className="w-6 bg-white/20 rounded-t-xs h-10 transition-all"></div>
                <span className="text-[9px] text-white/60 font-bold uppercase font-mono">Mon</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <div className="w-6 bg-white/20 rounded-t-xs h-14 transition-all"></div>
                <span className="text-[9px] text-white/60 font-bold uppercase font-mono">Tue</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <div className="w-6 bg-white/45 rounded-t-xs h-20 transition-all"></div>
                <span className="text-[9px] text-white/60 font-bold uppercase font-mono">Wed</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <div className="w-6 bg-[#6cf8bb] rounded-t-xs h-28 shadow-lg"></div>
                <span className="text-[9px] text-white font-bold uppercase font-mono">Today</span>
              </div>
            </div>
          </div>
        </section>

        {/* Next badge milestone promotion */}
        <section className="relative h-44 rounded-2xl overflow-hidden shadow-diffused group">
          <img 
            alt="People talking" 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-102"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAuB0c0mjeAH3sKuuSEkRBFfRf04zFYc3OCcxQUJbnRFef074DVeeFXScM7qWuXH0_lbxALCwnWldizOasTDKGhI1oJ3TaOv8MSfxtQC28rTcnJYSHVqoxn75Ikv9fTpd39UqBAzy6ZPc534suOoICGhajLvvoOjcPnbB0YRTK-aYBjT8phQzo6wBeYWmC_sO9Qn0MWhqPLxWOeQIZY8fV824e90pfdjBAjSUPKPp0vJ8blQijthgoCGRkgDyDoh7NW6cMsYg1CQ-iR"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent flex flex-col justify-end p-4">
            <span className="text-[10px] font-bold text-[#6ffbbe] tracking-wider mb-0.5 uppercase">
              Upcoming Active Goal Milestone
            </span>
            <h4 className="font-display font-bold text-base text-white">
              Intermediate Conversation Level
            </h4>
            <p className="text-xs text-white/80">
              Only 3 completed sessions left to unlock this vocabulary badge.
            </p>
          </div>
        </section>
      </div>

      {/* Fixed Foot actions */}
      <footer className="fixed bottom-0 left-0 w-full bg-brand-surface/90 backdrop-blur-md px-5 py-4 flex flex-col sm:flex-row gap-3 border-t border-[#ecedf7] z-30 justify-center">
        <button 
          onClick={onPracticeAgain}
          className="flex-1 max-w-xs py-3.5 px-6 bg-white border-2 border-brand-blue hover:bg-[#f2f3fd] text-brand-blue font-bold rounded-xl text-xs flex items-center justify-center gap-2 active:scale-95 transition-all cursor-pointer"
        >
          <span className="material-symbols-outlined text-[17px]">refresh</span>
          <span>Practice Again</span>
        </button>
        <button 
          onClick={() => onFinish(5)}
          className="flex-1 max-w-xs py-3.5 px-6 bg-brand-blue hover:bg-brand-blue-container text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 shadow-sm hover:shadow-md active:scale-95 transition-all cursor-pointer"
        >
          <span>Finish Session</span>
          <span className="material-symbols-outlined text-[17px]">arrow_forward</span>
        </button>
      </footer>
    </div>
  );
}
