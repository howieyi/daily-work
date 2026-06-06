import React, { useState } from "react";
import { Scenario } from "../types";

interface ScenarioDetailProps {
  scenario: Scenario;
  onBack: () => void;
  onEnterPractice: (scenario: Scenario) => void;
}

export default function ScenarioDetail({
  scenario,
  onBack,
  onEnterPractice,
}: ScenarioDetailProps) {
  const [revealedTranslationIds, setRevealedTranslationIds] = useState<Record<string, boolean>>({});

  const toggleTranslation = (id: string) => {
    setRevealedTranslationIds(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <div className="space-y-6 pb-28 animate-fade-in max-w-lg mx-auto">
      
      {/* Top Banner Navigation */}
      <div className="flex items-center gap-3 py-2">
        <button 
          onClick={onBack}
          className="w-10 h-10 flex items-center justify-center rounded-full bg-[#f2f3fd] hover:bg-[#e6e7f2] transition-colors cursor-pointer"
        >
          <span className="material-symbols-outlined text-brand-blue font-bold">arrow_back</span>
        </button>
        <div>
          <span className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Roleplay scenario</span>
          <h1 className="text-lg font-bold font-display text-brand-blue line-clamp-1">{scenario.title}</h1>
        </div>
      </div>

      {/* Hero Header Photo */}
      <section className="relative h-56 w-full rounded-2xl overflow-hidden shadow-diffused">
        <img 
          className="w-full h-full object-cover"
          alt={scenario.title}
          src={scenario.imageUrl}
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-4">
          <div className="flex gap-2">
            <span className="px-3 py-1 bg-brand-blue text-white rounded-full text-[10px] font-bold">
              {scenario.level}
            </span>
            <span className="px-3 py-1 bg-white/20 backdrop-blur-md text-white rounded-full text-[10px] font-bold flex items-center gap-1">
              <span className="material-symbols-outlined !text-[12px]">schedule</span>
              {scenario.duration} mins
            </span>
          </div>
        </div>
      </section>

      {/* Scenario Objectives Summary */}
      <section className="bg-brand-surface p-5 rounded-2xl shadow-diffused border border-[#ecedf7]">
        <h2 className="text-base font-bold font-display mb-2 text-on-surface">About this Scenario</h2>
        <p className="text-xs text-on-surface-variant leading-relaxed font-sans">
          {scenario.about}
        </p>
      </section>

      {/* Typical Dialogue simulator preview */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold font-display text-on-surface">Sample Dialogue</h2>
          <span className="text-[10px] font-bold text-brand-blue bg-[#f2f3fd] px-2.5 py-1 rounded-full flex items-center gap-1">
            <span className="material-symbols-outlined !text-[12px]">info</span> Preview Mode
          </span>
        </div>

        <div className="space-y-4">
          {scenario.sampleDialogue && scenario.sampleDialogue.length > 0 ? (
            scenario.sampleDialogue.map((turn) => {
              const isWaiter = turn.speaker.includes("Waiter");
              const isAlternative = turn.speaker.includes("Alternative");
              const isTranslationRevealed = !!revealedTranslationIds[turn.id];

              return (
                <div 
                  key={turn.id} 
                  className={`flex flex-col ${isWaiter ? "items-start" : "items-end"} max-w-[85%] ${isWaiter ? "" : "ml-auto"}`}
                >
                  {/* Speaker Label */}
                  <span className="text-[10px] font-bold text-on-surface-variant mb-1 px-1.5 uppercase tracking-wider">
                    {turn.speaker}
                  </span>

                  {/* Message Bubble box */}
                  <div 
                    className={`w-full p-4 rounded-2xl shadow-sm relative ${
                      isAlternative
                        ? "bg-brand-surface border-2 border-brand-blue/25 border-dashed text-on-surface-variant rounded-tr-none"
                        : isWaiter 
                          ? "bg-[#e6e7f2] text-on-surface rounded-tl-none border-l-4 border-brand-blue/15" 
                          : "bg-brand-blue text-white rounded-tr-none"
                    }`}
                  >
                    <p className="text-xs font-semibold leading-relaxed">
                      &quot;{turn.text}&quot;
                    </p>

                    {/* Animated accordion revealing internal translation */}
                    {isTranslationRevealed && (
                      <div className={`mt-2 pt-2 border-t text-xs font-medium italic ${
                        isWaiter ? "border-brand-blue/10 text-on-surface-variant" : "border-white/10 text-white/90"
                      }`}>
                        {turn.translation}
                      </div>
                    )}

                    {!isAlternative && (
                      <button 
                        onClick={() => toggleTranslation(turn.id)}
                        className={`mt-2 flex items-center gap-1 text-[10px] font-bold cursor-pointer transition-opacity hover:opacity-85 ${
                          isWaiter ? "text-brand-blue" : "text-white/80"
                        }`}
                      >
                        <span className="material-symbols-outlined text-[13px]">translate</span>
                        <span>{isTranslationRevealed ? "Hide translation" : "Translate"}</span>
                      </button>
                    )}

                    {isAlternative && (
                      <div className="flex items-center gap-1 mt-2 text-brand-blue text-[10px] font-semibold">
                        <span className="material-symbols-outlined text-[13px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                          verified
                        </span>
                        <span>Polite & Formal Alternate</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })
          ) : (
            <div className="bg-brand-surface p-4 rounded-xl border border-dashed text-center text-xs text-on-surface-variant">
              No sample dialogue preview loaded. Click Start Practice below as Sophie guides you natively!
            </div>
          )}

          {/* Pro Tip layout banner highlight */}
          {scenario.proTip && (
            <div className="bg-emerald-50 border border-brand-mint text-emerald-950 p-4 rounded-2xl flex items-start gap-3 shadow-xs animate-fade-in">
              <span className="material-symbols-outlined text-emerald-700 font-bold" style={{ fontVariationSettings: "'FILL' 1" }}>
                lightbulb
              </span>
              <div className="space-y-0.5">
                <p className="text-xs font-bold text-emerald-900 uppercase tracking-wide">
                  {scenario.proTip.title}
                </p>
                <p className="text-xs text-emerald-950 leading-relaxed font-medium">
                  {scenario.proTip.description}
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Floating Bottom action practice container */}
      <div className="fixed bottom-16 left-0 w-full px-5 py-4 bg-gradient-to-t from-brand-bg via-brand-bg to-transparent pointer-events-none z-30">
        <button 
          onClick={() => onEnterPractice(scenario)}
          className="pointer-events-auto w-full py-4 bg-brand-orange hover:bg-amber-500 text-white rounded-xl font-bold text-sm shadow-md active:scale-[0.98] hover:scale-[1.01] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-orange-glow"
        >
          <span className="material-symbols-outlined">play_circle</span>
          <span>Start Interactive Practice</span>
        </button>
      </div>
    </div>
  );
}
