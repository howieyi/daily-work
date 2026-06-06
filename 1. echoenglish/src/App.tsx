import { useState, useEffect } from "react";
import { Scenario, VocabWord, UserStats } from "./types";
import { INITIAL_STATS, INITIAL_VOCAB_WORDS } from "./data";

// Sub-components
import Dashboard from "./components/Dashboard";
import TutorSession from "./components/TutorSession";
import ScenariosList from "./components/ScenariosList";
import ScenarioDetail from "./components/ScenarioDetail";
import WordBank from "./components/WordBank";
import SessionReport from "./components/SessionReport";

export default function App() {
  // Load statistical values from local storage if available for persistence
  const [stats, setStats] = useState<UserStats>(() => {
    const saved = localStorage.getItem("echo_english_stats");
    return saved ? JSON.parse(saved) : { ...INITIAL_STATS };
  });

  const [words, setWords] = useState<VocabWord[]>(() => {
    const saved = localStorage.getItem("echo_english_words");
    return saved ? JSON.parse(saved) : [...INITIAL_VOCAB_WORDS];
  });

  const [activeTab, setActiveTab] = useState<string>("home"); // "home" | "practice" | "scenarios" | "library" | "profile"
  const [selectedScenario, setSelectedScenario] = useState<Scenario | null>(null);
  const [activeView, setActiveView] = useState<string>("tabs"); // "tabs" | "scenario-detail" | "tutor-session" | "session-report"
  const [currentScore, setCurrentScore] = useState<number>(85);

  useEffect(() => {
    localStorage.setItem("echo_english_stats", JSON.stringify(stats));
  }, [stats]);

  useEffect(() => {
    localStorage.setItem("echo_english_words", JSON.stringify(words));
  }, [words]);

  const handleAddWordToBankDirectly = (wordStr: string, phonetic: string, trans: string) => {
    const exists = words.find(w => w.word.toLowerCase() === wordStr.toLowerCase());
    if (exists) return;

    const newVocab: VocabWord = {
      id: "v-" + Date.now(),
      word: wordStr,
      phonetic: phonetic,
      translation: trans,
      status: "New",
      source: "From AI Tutor Sophie Session",
      date: new Date().toISOString().split("T")[0],
      example: `I am incorporating the term "${wordStr}" into my routine language exercises.`,
      exampleTranslation: `我正在将词汇 "${trans}" 融入我的日常语言练习中。`
    };

    setWords(prev => [newVocab, ...prev]);
  };

  const handleAddWordToBank = (wordObj: VocabWord) => {
    const exists = words.find(w => w.id === wordObj.id || w.word.toLowerCase() === wordObj.word.toLowerCase());
    if (exists) return;
    setWords(prev => [wordObj, ...prev]);
  };

  const handleRemoveWordFromBank = (id: string) => {
    setWords(prev => prev.filter(w => w.id !== id));
  };

  const handleUpdateWordStatus = (id: string, status: "New" | "Review" | "Mastered") => {
    setWords(prev => prev.map(w => w.id === id ? { ...w, status: status } : w));
  };

  const handleSelectScenario = (sc: Scenario) => {
    setSelectedScenario(sc);
    setActiveView("scenario-detail");
  };

  // Triggers launching tutor sandbag practice directly from suggestions
  const handleLaunchPracticeDirect = (scenarioId?: string) => {
    setActiveView("tutor-session");
  };

  const handleSessionComplete = (score: number) => {
    setCurrentScore(score);
    setActiveView("session-report");
  };

  const handleFinishSessionOverview = (additionalMinsSec: number) => {
    // Add practice minutes securely
    setStats(prev => {
      const nextMins = Math.min(prev.minutesGoal, prev.minutesCompleted + additionalMinsSec);
      const nextPercent = Math.round((nextMins / prev.minutesGoal) * 100);
      return {
        ...prev,
        minutesCompleted: nextMins,
        dailyGoalProgressPercent: nextPercent,
        overallScore: Math.round((prev.overallScore + 85) / 2) // smooth moving average score
      };
    });
    // Return back to dashboard home tab safely
    setActiveTab("home");
    setActiveView("tabs");
    setSelectedScenario(null);
  };

  const handlePracticeAgain = () => {
    setActiveView("tutor-session");
  };

  // Dynamic conditional central panel renderer
  const renderTabContent = () => {
    switch (activeTab) {
      case "home":
        return (
          <Dashboard 
            stats={stats}
            wordOfTheDay={INITIAL_VOCAB_WORDS[0]} // Eloquence
            onStartPractice={handleLaunchPracticeDirect}
            onSelectScenario={handleSelectScenario}
            onTabChange={(tab) => setActiveTab(tab)}
            onAddWordToBank={handleAddWordToBank}
          />
        );
      case "scenarios":
        return (
          <ScenariosList 
            onSelectScenario={handleSelectScenario}
          />
        );
      case "library":
        return (
          <WordBank 
            words={words}
            onAddWord={handleAddWordToBank}
            onRemoveWord={handleRemoveWordFromBank}
            onUpdateStatus={handleUpdateWordStatus}
          />
        );
      case "profile":
        // Fallback display session report inside profile view for metric analysis
        return (
          <SessionReport 
            score={stats.overallScore}
            onPracticeAgain={() => setActiveView("tutor-session")}
            onFinish={() => setActiveTab("home")}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-brand-bg text-on-surface font-sans flex flex-col antialiased">
      
      {/* Global Brand Header - displays only when browsing main high-level tabs */}
      {activeView === "tabs" && (
        <header className="bg-brand-bg sticky top-0 z-40 flex justify-between items-center w-full px-5 py-4 border-b border-[#ecedf7]">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-full bg-brand-blue-container text-white flex items-center justify-center shadow-xs overflow-hidden">
              <span className="material-symbols-outlined text-[19px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                record_voice_over
              </span>
            </div>
            <span className="font-display font-bold text-lg text-brand-blue tracking-tight select-none">
              EchoEnglish
            </span>
          </div>
          
          <div className="flex items-center gap-3">
            {/* Streak count button */}
            <div 
              onClick={() => {
                setStats(p => ({ ...p, streak: p.streak + 1 }));
              }}
              className="flex items-center gap-1 bg-[#f2f3fd] hover:bg-brand-blue/5 px-3 py-1.5 rounded-full shadow-xs cursor-pointer select-none border border-brand-blue/10 active:scale-95 transition-transform"
              title="Click to boost streak!"
            >
              <span className="text-xs font-bold text-brand-blue">
                {stats.streak} 🔥
              </span>
            </div>
            
            {/* Student profile circle portrait */}
            <div className="w-8 h-8 rounded-full border-2 border-brand-blue/20 overflow-hidden shadow-xs hover:border-brand-blue transition-colors">
              <img 
                alt="Student profile" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA7_eEbFQHfNrUgOXzxVqtXqLYoVbeud7k3vr4fGmZwGe7aEuY2qOtLOrQxRyAuDdbSI_8kxPq6_4tyHewxilMkO2m3IudCZ2KQwXtcKgsfx7y5iCgnalFJcQTbS4n3FHiTljvjTaL7ISRjoScgsSmVHbA2XZ7MbhIvJ2PX2f6vww8KfCYQdEqPI1LaooEDEU4p9EUZYs-NYiMfwxEFdtCXec_9NHXAuaL96-5v6__JVYJGp4FcLIveKJOMucbTJIRO-2WdHCsAbsO4"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </header>
      )}

      {/* Primary Dynamic central viewport frame */}
      <main className="flex-grow px-5 py-4 min-h-0">
        
        {activeView === "tabs" && (
          <div className="max-w-lg mx-auto">
            {renderTabContent()}
          </div>
        )}

        {activeView === "scenario-detail" && selectedScenario && (
          <ScenarioDetail 
            scenario={selectedScenario}
            onBack={() => {
              setActiveView("tabs");
              setActiveTab("scenarios");
            }}
            onEnterPractice={(sc) => {
              setActiveView("tutor-session");
            }}
          />
        )}

        {activeView === "tutor-session" && (
          <TutorSession 
            currentScenario={selectedScenario || undefined}
            onExit={() => {
              setActiveView("tabs");
              setActiveTab("home");
            }}
            onSessionComplete={handleSessionComplete}
            onAddWordToBank={handleAddWordToBankDirectly}
          />
        )}

        {activeView === "session-report" && (
          <SessionReport 
            score={currentScore}
            onPracticeAgain={handlePracticeAgain}
            onFinish={handleFinishSessionOverview}
          />
        )}
      </main>

      {/* Persistent global responsive Bottom Navigation rails - only during high-level browsing */}
      {activeView === "tabs" && (
        <nav className="sticky bottom-0 left-0 w-full z-40 bg-brand-surface/90 backdrop-blur-md border-t border-[#ecedf7] shadow-[0_-4px_12px_rgba(0,0,0,0.03)] flex justify-around items-center px-2 py-3 pb-6 md:pb-4 rounded-t-2xl max-w-lg mx-auto">
          
          {/* Dashboard Home block */}
          <button 
            onClick={() => { setActiveTab("home"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
            className={`flex flex-col items-center justify-center px-3 py-1.5 rounded-full transition-all cursor-pointer ${
              activeTab === "home"
                ? "bg-[#6cf8bb]/30 text-emerald-950 px-5 font-bold scale-102"
                : "text-on-surface-variant hover:text-brand-blue"
            }`}
          >
            <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: ` 'FILL' ${activeTab === "home" ? 1 : 0} ` }}>
              home
            </span>
            <span className="text-[10px] mt-0.5 tracking-tight font-display font-bold">Home</span>
          </button>

          {/* Interactive sophie practice helper direct trigger */}
          <button 
            onClick={() => setActiveView("tutor-session")}
            className="flex flex-col items-center justify-center px-3 py-1.5 rounded-full text-on-surface-variant hover:text-brand-blue transition-all cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">
              record_voice_over
            </span>
            <span className="text-[10px] mt-0.5 tracking-tight font-display font-medium">Practice</span>
          </button>

          {/* Scenarios index catalog display */}
          <button 
            onClick={() => { setActiveTab("scenarios"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
            className={`flex flex-col items-center justify-center px-3 py-1.5 rounded-full transition-all cursor-pointer ${
              activeTab === "scenarios"
                ? "bg-[#6cf8bb]/30 text-emerald-950 px-5 font-bold scale-102"
                : "text-on-surface-variant hover:text-brand-blue"
            }`}
          >
            <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: ` 'FILL' ${activeTab === "scenarios" ? 1 : 0} ` }}>
              theater_comedy
            </span>
            <span className="text-[10px] mt-0.5 tracking-tight font-display font-bold">Scenarios</span>
          </button>

          {/* Personal studied Vocabularies Word Bank */}
          <button 
            onClick={() => { setActiveTab("library"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
            className={`flex flex-col items-center justify-center px-3 py-1.5 rounded-full transition-all cursor-pointer ${
              activeTab === "library"
                ? "bg-[#6cf8bb]/30 text-emerald-950 px-5 font-bold scale-102"
                : "text-on-surface-variant hover:text-brand-blue"
            }`}
          >
            <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: ` 'FILL' ${activeTab === "library" ? 1 : 0} ` }}>
              menu_book
            </span>
            <span className="text-[10px] mt-0.5 tracking-tight font-display font-bold">Library</span>
          </button>

          {/* Session Overview Stats / Profile metrics dashboard */}
          <button 
            onClick={() => { setActiveTab("profile"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
            className={`flex flex-col items-center justify-center px-3 py-1.5 rounded-full transition-all cursor-pointer ${
              activeTab === "profile"
                ? "bg-[#6cf8bb]/30 text-emerald-950 px-5 font-bold scale-102"
                : "text-on-surface-variant hover:text-brand-blue"
            }`}
          >
            <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: ` 'FILL' ${activeTab === "profile" ? 1 : 0} ` }}>
              person
            </span>
            <span className="text-[10px] mt-0.5 tracking-tight font-display font-bold">Profile</span>
          </button>
        </nav>
      )}
    </div>
  );
}
