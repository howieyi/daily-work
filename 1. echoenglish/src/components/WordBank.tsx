import React, { useState, useMemo } from "react";
import { VocabWord } from "../types";

interface WordBankProps {
  words: VocabWord[];
  onAddWord: (word: VocabWord) => void;
  onRemoveWord: (id: string) => void;
  onUpdateStatus: (id: string, status: "New" | "Review" | "Mastered") => void;
}

export default function WordBank({
  words,
  onAddWord,
  onRemoveWord,
  onUpdateStatus,
}: WordBankProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSubTab, setActiveSubTab] = useState<"Words" | "Phrases" | "Mastered">("Words");
  const [playingWordId, setPlayingWordId] = useState<string | null>(null);
  
  // Flashcards state
  const [isFlashcardMode, setIsFlashcardMode] = useState(false);
  const [currentFlashcardIdx, setCurrentFlashcardIdx] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const filteredWords = useMemo(() => {
    return words.filter(item => {
      const matchesSearch = item.word.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            item.translation.toLowerCase().includes(searchQuery.toLowerCase());
      
      if (!matchesSearch) return false;

      if (activeSubTab === "Mastered") {
        return item.status === "Mastered";
      } else if (activeSubTab === "Phrases") {
        // Idioms/phrases don't have standard dictionary slashes inside phonetics or explicitly classified
        return item.phonetic.toLowerCase().includes("idiom") || item.word.split(" ").length > 1;
      } else {
        // Standard single words
        return !item.phonetic.toLowerCase().includes("idiom") && item.word.split(" ").length === 1 && item.status !== "Mastered";
      }
    });
  }, [words, searchQuery, activeSubTab]);

  const handleSpeakWord = (wordItem: VocabWord) => {
    setPlayingWordId(wordItem.id);
    if ("speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(wordItem.word);
      utterance.lang = "en-US";
      utterance.rate = 0.85;
      utterance.onend = () => setPlayingWordId(null);
      window.speechSynthesis.speak(utterance);
    } else {
      setTimeout(() => setPlayingWordId(null), 1200);
    }
  };

  // Flashcards filtered selection
  const flashcardDeck = useMemo(() => {
    return words.filter(w => w.status !== "Mastered");
  }, [words]);

  const handleFlashcardAnswer = (knowsIt: boolean) => {
    const currentWord = flashcardDeck[currentFlashcardIdx];
    if (knowsIt) {
      onUpdateStatus(currentWord.id, "Mastered");
    } else {
      onUpdateStatus(currentWord.id, "Review");
    }

    setIsFlipped(false);
    setTimeout(() => {
      if (currentFlashcardIdx < flashcardDeck.length - 1) {
        setCurrentFlashcardIdx(prev => prev + 1);
      } else {
        // Finished deck
        setIsFlashcardMode(false);
        setCurrentFlashcardIdx(0);
      }
    }, 200);
  };

  return (
    <div className="space-y-6 pb-24 animate-fade-in relative max-w-lg mx-auto">
      
      {/* Standard Word list View */}
      {!isFlashcardMode ? (
        <>
          {/* Top Searching Bar */}
          <section className="space-y-4">
            <div className="relative group">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant font-bold">
                search
              </span>
              <input 
                type="text" 
                placeholder="Search your library bank..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-brand-surface border border-[#ecedf7] rounded-xl py-3 pl-12 pr-4 text-xs font-sans focus:outline-none focus:ring-2 focus:ring-brand-blue/30 transition-all font-medium shadow-xs"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-brand-blue"
                >
                  <span className="material-symbols-outlined">close</span>
                </button>
              )}
            </div>
          </section>

          {/* Sub Navigation Tabs */}
          <nav className="flex justify-between items-center border-b border-[#e1e2ec] relative pr-1">
            {(["Words", "Phrases", "Mastered"] as const).map((tab) => {
              const active = tab === activeSubTab;
              return (
                <button
                  key={tab}
                  onClick={() => setActiveSubTab(tab)}
                  className={`flex-1 py-3 text-center text-xs font-bold relative transition-colors ${
                    active ? "text-brand-blue" : "text-on-surface-variant hover:text-brand-blue"
                  }`}
                >
                  <span>{tab}</span>
                  {active && (
                    <div className="absolute bottom-0 left-0 w-full h-[3px] bg-brand-blue rounded-t-full"></div>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Vocabulary items listing */}
          <section className="flex flex-col gap-4">
            {filteredWords.length > 0 ? (
              filteredWords.map((item) => {
                const isPlaying = playingWordId === item.id;
                return (
                  <div 
                    key={item.id}
                    className={`bg-brand-surface p-4 rounded-xl border transition-all shadow-diffused flex flex-col gap-2 relative ${
                      isPlaying 
                        ? "border-brand-orange bg-amber-50/20 scale-[1.01]" 
                        : "border-[#ecedf7] hover:border-brand-blue/30"
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex flex-col">
                        <div className="flex items-center gap-2">
                          <h3 className="text-base font-bold text-on-surface font-display select-all">
                            {item.word}
                          </h3>
                          <button 
                            onClick={() => handleSpeakWord(item)}
                            className="text-brand-blue hover:text-brand-orange p-1 rounded-full hover:bg-brand-blue/5 transition-colors cursor-pointer"
                            title="Hear pronunciation"
                          >
                            <span className="material-symbols-outlined text-[19px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                              play_circle
                            </span>
                          </button>
                        </div>
                        <p className="text-[11px] font-mono font-medium text-on-surface-variant italic">
                          {item.phonetic}
                        </p>
                      </div>

                      {/* Status pill tag info */}
                      {item.status !== "Mastered" && (
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                          item.status === "New" 
                            ? "bg-brand-mint text-emerald-950" 
                            : "bg-amber-100 text-amber-900"
                        }`}>
                          {item.status}
                        </span>
                      )}
                    </div>

                    {/* Bilingual Bold meanings row */}
                    <p className="text-sm font-bold text-brand-blue font-sans select-all">
                      {item.translation}
                    </p>

                    {/* Example phrase */}
                    <div className="text-[11px] text-on-surface-variant border-l-2 border-[#e1e2ec] pl-2 py-0.5 italic mt-1 bg-neutral-50/50">
                      &quot;{item.example}&quot;
                    </div>

                    {/* Meta creation detail row */}
                    <div className="flex justify-between items-center mt-2 pt-2 border-t border-dashed border-[#ecedf7]">
                      <span className="text-[9px] text-[#727785] uppercase tracking-wider font-bold">
                        {item.source}
                      </span>
                      <div className="flex gap-2">
                        {item.status !== "Mastered" && (
                          <button 
                            onClick={() => onUpdateStatus(item.id, "Mastered")}
                            className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded hover:bg-emerald-100 cursor-pointer"
                            title="Mark as learned/Mastered"
                          >
                            ✓ Mastered
                          </button>
                        )}
                        <button 
                          onClick={() => onRemoveWord(item.id)}
                          className="text-[10px] font-bold text-red-700 bg-red-50 hover:bg-red-100 px-2 py-0.5 rounded cursor-pointer"
                          title="Delete word from bank"
                        >
                          ✕ Delete
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="text-center py-12 space-y-2">
                <span className="material-symbols-outlined text-4xl text-[#e1e2ec]">menu_book</span>
                <p className="text-sm font-semibold text-on-surface-variant">Your library represents empty space.</p>
                <p className="text-xs text-on-surface-variant px-6">
                  Items you studied with AI Tutor Sophie or correcting during chats will automatically manifest here.
                </p>
              </div>
            )}
          </section>

          {/* Flashcard Quiz launcher FAB */}
          {flashcardDeck.length >= 2 && (
            <button 
              onClick={() => {
                setIsFlashcardMode(true);
                setCurrentFlashcardIdx(0);
                setIsFlipped(false);
              }}
              className="fixed bottom-24 right-4 bg-brand-blue hover:bg-brand-blue-container text-white px-5 py-3.5 rounded-full shadow-lg flex items-center gap-2 active:scale-95 transition-all z-20 cursor-pointer border border-brand-blue/30"
            >
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                quiz
              </span>
              <span className="text-xs font-bold font-display uppercase tracking-wider">Review Mode</span>
            </button>
          )}
        </>
      ) : (
        /* Flashcards Quiz mode game workspace */
        <div className="space-y-6 pt-4 animate-fade-in max-w-lg mx-auto">
          <div className="flex justify-between items-center bg-[#f2f3fd] px-4 py-2.5 rounded-xl">
            <span className="text-xs font-bold text-brand-blue">
              Review Card {currentFlashcardIdx + 1} of {flashcardDeck.length}
            </span>
            <button 
              onClick={() => setIsFlashcardMode(false)}
              className="text-xs font-bold text-red-650 hover:underline cursor-pointer"
            >
              Exit Review
            </button>
          </div>

          {/* Card body container with simulated flip animation */}
          <div 
            onClick={() => setIsFlipped(f => !f)}
            className={`min-h-72 bg-brand-surface rounded-2xl border-2 border-brand-blue/20 shadow-interactive p-6 flex flex-col justify-between items-center text-center cursor-pointer select-none transition-all duration-300 ${
              isFlipped ? "border-amber-400 bg-amber-50/10 scale-102" : "hover:border-brand-blue"
            }`}
          >
            <div></div>

            <div className="space-y-4">
              {!isFlipped ? (
                /* FRONT OF CARD */
                <div className="space-y-2">
                  <h2 className="text-3xl font-bold text-on-surface font-display antialiased">
                    {flashcardDeck[currentFlashcardIdx].word}
                  </h2>
                  <p className="text-sm font-mono text-on-surface-variant italic">
                    {flashcardDeck[currentFlashcardIdx].phonetic}
                  </p>
                  <p className="text-[10px] text-brand-blue uppercase tracking-wider font-extrabold pt-2">
                    Tap to see translation
                  </p>
                </div>
              ) : (
                /* BACK OF CARD */
                <div className="space-y-2 animate-fade-in">
                  <p className="text-xs text-[#727785] lowercase tracking-wide font-medium">Translation meanings</p>
                  <h2 className="text-2xl font-bold text-brand-orange font-sans antialiased">
                    {flashcardDeck[currentFlashcardIdx].translation}
                  </h2>
                  <p className="text-xs text-on-surface-variant italic pt-3 border-t border-dashed border-[#e1e2ec]/65 px-4 font-mono max-w-xs">
                    &quot;{flashcardDeck[currentFlashcardIdx].example}&quot;
                  </p>
                </div>
              )}
            </div>

            <div className="text-[11px] text-[#727785] font-semibold">
              {!isFlipped ? "❝ Front of Flashcard" : "✓ Back of Flashcard ❞"}
            </div>
          </div>

          {/* Answer confirmation widgets */}
          {isFlipped && (
            <div className="flex gap-4 animate-slide-up">
              <button
                onClick={() => handleFlashcardAnswer(false)}
                className="flex-1 py-4 bg-amber-100 hover:bg-amber-200 text-amber-950 font-bold rounded-xl text-xs shadow-xs transition-transform active:scale-95 cursor-pointer text-center"
              >
                ✕ Need Review
              </button>
              <button
                onClick={() => handleFlashcardAnswer(true)}
                className="flex-1 py-4 bg-brand-mint hover:bg-emerald-300 text-emerald-950 font-bold rounded-xl text-xs shadow-xs transition-transform active:scale-95 cursor-pointer text-center"
              >
                ✓ I Knew It!
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
