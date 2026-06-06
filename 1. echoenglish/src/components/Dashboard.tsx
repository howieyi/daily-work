import React, { useState } from "react";
import { UserStats, Scenario, VocabWord } from "../types";
import { SCENARIOS } from "../data";

interface DashboardProps {
  stats: UserStats;
  wordOfTheDay: VocabWord;
  onStartPractice: (scenarioId?: string) => void;
  onSelectScenario: (scenario: Scenario) => void;
  onTabChange: (tab: string) => void;
  onAddWordToBank: (word: VocabWord) => void;
}

export default function Dashboard({
  stats,
  wordOfTheDay,
  onStartPractice,
  onSelectScenario,
  onTabChange,
  onAddWordToBank,
}: DashboardProps) {
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [isAdded, setIsAdded] = useState(false);

  const handleSpeakWord = () => {
    setIsPlayingAudio(true);
    // Simple mock TTS playback
    if ("speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(wordOfTheDay.word);
      utterance.lang = "en-US";
      utterance.rate = 0.9;
      utterance.onend = () => setIsPlayingAudio(false);
      window.speechSynthesis.speak(utterance);
    } else {
      setTimeout(() => setIsPlayingAudio(false), 1200);
    }
  };

  const handleAddToBank = () => {
    onAddWordToBank(wordOfTheDay);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  // Find some recommended scenarios (e.g. s4: Coffee Shop, s5: Job Interview)
  const recommendations = SCENARIOS.filter(s => s.id === "s4" || s.id === "s5");

  return (
    <div className="space-y-6 pb-6 animate-fade-in">
      {/* Hero Streak Card */}
      <section className="relative overflow-hidden rounded-2xl bg-brand-blue text-white shadow-interactive p-6 transition-all hover:shadow-lg">
        <div className="absolute -right-12 -top-12 w-48 h-48 bg-brand-blue-container opacity-20 rounded-full blur-3xl"></div>
        <div className="relative z-10 space-y-4">
          <div className="space-y-1">
            <span className="text-white/80 font-bold text-xs uppercase tracking-widest">DAILY BOOST</span>
            <h1 className="text-2xl font-bold font-display text-white">
              Welcome back, Alex! Ready to talk?
            </h1>
          </div>
          
          <button
            onClick={() => onStartPractice()}
            className="bg-brand-orange hover:bg-amber-500 text-white px-6 py-3 rounded-xl font-semibold shadow-md active:scale-95 hover:scale-[1.02] transition-all flex items-center justify-center gap-2 w-full sm:w-auto text-sm cursor-pointer"
          >
            <span>Start Practice</span>
            <span className="material-symbols-outlined text-[20px]">play_arrow</span>
          </button>
        </div>
        <div className="absolute bottom-0 right-1 w-24 h-24 opacity-10 flex items-center justify-center">
          <span className="material-symbols-outlined text-[90px] text-white">record_voice_over</span>
        </div>
      </section>

      {/* Daily Progress Goal */}
      <section className="bg-brand-surface p-5 rounded-2xl shadow-diffused border border-[#ecedf7] space-y-3">
        <div className="flex justify-between items-end">
          <div className="space-y-0.5">
            <h2 className="text-lg font-bold font-display text-on-surface">Daily Goal</h2>
            <p className="text-xs text-on-surface-variant font-medium">
              Keep the streak alive and active!
            </p>
          </div>
          <span className="text-sm font-bold text-brand-blue">
            {stats.minutesCompleted}/{stats.minutesGoal} mins
          </span>
        </div>
        
        {/* Progress bar container */}
        <div className="h-3.5 w-full bg-[#e1e2ec] rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-brand-blue to-brand-blue-container rounded-full transition-all duration-1000 ease-out"
            style={{ width: `${stats.dailyGoalProgressPercent}%` }}
          />
        </div>
        
        <p className="text-xs font-semibold text-on-surface-variant flex items-center gap-1.5">
          <span className="text-brand-orange">★</span> Just {stats.minutesGoal - stats.minutesCompleted} more minutes to hit your streak target!
        </p>
      </section>

      {/* Recommended Scenarios */}
      <section className="space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-bold font-display text-on-surface">Recommended</h2>
          <button 
            onClick={() => onTabChange("scenarios")}
            className="text-brand-blue text-xs font-bold hover:underline"
          >
            View All
          </button>
        </div>
        
        <div className="flex gap-4 overflow-x-auto hide-scrollbar -mx-5 px-5 pb-2">
          {recommendations.map(scenario => (
            <div 
              key={scenario.id}
              onClick={() => onSelectScenario(scenario)}
              className="flex-none w-64 bg-brand-surface rounded-2xl shadow-diffused border border-[#ecedf7] overflow-hidden group cursor-pointer active:scale-[0.98] hover:border-brand-blue/30 transition-all"
            >
              <div className="h-32 bg-[#e6e7f2] relative overflow-hidden">
                <img 
                  alt={scenario.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  src={scenario.imageUrl}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/10"></div>
              </div>
              <div className="p-4 space-y-2">
                <h3 className="font-bold text-base text-on-surface group-hover:text-brand-blue transition-colors">
                  {scenario.title}
                </h3>
                <p className="text-xs text-on-surface-variant line-clamp-1">
                  {scenario.subtitle}
                </p>
                <div className="flex items-center gap-1.5 pt-1">
                  <span className="material-symbols-outlined text-[16px] text-brand-mint-deep">
                    trending_up
                  </span>
                  <span className={`text-[11px] font-bold ${
                    scenario.level.includes("Beginner") ? "text-brand-mint-deep" : "text-amber-600"
                  }`}>
                    {scenario.level}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Word of the Day Section */}
      <section className="bg-brand-surface rounded-2xl border border-[#ecedf7]/60 p-5 relative overflow-hidden group hover:border-brand-blue/30 transition-colors shadow-diffused">
        <div className="flex justify-between items-start mb-4">
          <div>
            <span className="text-[10px] font-bold text-amber-700 px-2.5 py-1 bg-amber-50 rounded-full tracking-wider uppercase">
              WORD OF THE DAY
            </span>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={handleSpeakWord}
              disabled={isPlayingAudio}
              className={`w-9 h-9 rounded-full bg-[#f2f3fd] hover:bg-brand-blue/10 flex items-center justify-center text-brand-blue shadow-sm active:scale-95 transition-transform cursor-pointer ${
                isPlayingAudio ? "animate-pulse" : ""
              }`}
              title="Pronounce"
            >
              <span className={`material-symbols-outlined text-lg ${isPlayingAudio ? "text-amber-500" : ""}`}>
                volume_up
              </span>
            </button>
            <button 
              onClick={handleAddToBank}
              className="w-9 h-9 rounded-full bg-[#f2f3fd] hover:bg-brand-blue/10 flex items-center justify-center text-brand-blue shadow-sm active:scale-95 transition-transform cursor-pointer"
              title="Add to library word bank"
            >
              <span className={`material-symbols-outlined text-lg ${isAdded ? "text-emerald-500" : ""}`}>
                {isAdded ? "check" : "bookmark"}
              </span>
            </button>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-baseline gap-2">
            <h3 className="text-2xl font-bold font-display text-brand-blue">
              {wordOfTheDay.word}
            </h3>
            <p className="text-xs font-semibold text-on-surface-variant italic font-mono">
              {wordOfTheDay.phonetic}
            </p>
          </div>
          
          <p className="text-sm font-bold text-on-surface font-sans">
            {wordOfTheDay.translation}
          </p>
          
          <p className="text-xs text-on-surface-variant leading-relaxed">
            Expressing yourself clearly, fluently, and powerfully in speaking or writing.
          </p>

          <div className="bg-[#f2f3fd]/60 p-3 rounded-xl mt-3 space-y-1 border border-[#ecedf7]/40">
            <p className="text-[11px] font-bold text-on-surface uppercase tracking-wide">
              Example sentence:
            </p>
            <p className="text-xs text-on-surface-variant italic font-mono">
              &quot;{wordOfTheDay.example}&quot;
            </p>
            {wordOfTheDay.exampleTranslation && (
              <p className="text-xs text-on-surface-variant">
                &quot;{wordOfTheDay.exampleTranslation}&quot;
              </p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
