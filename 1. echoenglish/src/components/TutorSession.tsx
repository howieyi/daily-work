import React, { useState, useRef, useEffect } from "react";
import { ConversationTurn, Scenario } from "../types";
import { PRESET_DIALOGUE_TURNS, STARTER_SUGGESTIONS } from "../data";

interface TutorSessionProps {
  currentScenario?: Scenario;
  onExit: () => void;
  onSessionComplete: (score: number) => void;
  onAddWordToBank: (wordStr: string, textTrans: string, soundPhonetic: string) => void;
}

export default function TutorSession({
  currentScenario,
  onExit,
  onSessionComplete,
  onAddWordToBank,
}: TutorSessionProps) {
  // Use preloaded dialogue array for realistic screenshot reproduction
  const [messages, setMessages] = useState<ConversationTurn[]>(() => [...PRESET_DIALOGUE_TURNS]);
  const [typedInput, setTypedInput] = useState("");
  const [isHoldingMic, setIsHoldingMic] = useState(false);
  const [microphoneStatusText, setMicrophoneStatusText] = useState("Sophie is listening...");
  const [playSpeed, setPlaySpeed] = useState<"normal" | "slow">("normal");
  const [showSpeedTip, setShowSpeedTip] = useState(false);
  const [suggestionsCount, setSuggestionsCount] = useState(0);
  const [activeSuggestion, setActiveSuggestion] = useState(STARTER_SUGGESTIONS[0]);

  const transcriptEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    transcriptEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const toggleTranslation = (id: string) => {
    setMessages(prev =>
      prev.map(msg =>
        msg.id === id ? { ...msg, showTranslation: !msg.showTranslation } : msg
      )
    );
  };

  const handleMicPress = () => {
    setIsHoldingMic(true);
    setMicrophoneStatusText("Listening to you speak...");
    if ("vibrate" in navigator) {
      navigator.vibrate(40);
    }
  };

  const handleMicRelease = () => {
    if (!isHoldingMic) return;
    setIsHoldingMic(false);
    setMicrophoneStatusText("Sophie is analyzing...");
    
    // Auto-generate some spoken texts based on suggestion
    setTimeout(() => {
      submitUserSpeech(activeSuggestion);
    }, 1200);
  };

  const handleSuggestionClick = (text: string) => {
    submitUserSpeech(text);
  };

  const handleNextSuggestion = () => {
    const nextIdx = (suggestionsCount + 1) % STARTER_SUGGESTIONS.length;
    setSuggestionsCount(nextIdx);
    setActiveSuggestion(STARTER_SUGGESTIONS[nextIdx]);
  };

  const submitUserSpeech = (text: string) => {
    if (!text.trim()) return;
    setMicrophoneStatusText("Sophie is writing...");

    // Check custom spellings for educational correction
    let spellingCorrection = undefined;
    const lower = text.toLowerCase();
    
    if (lower.includes("photografy")) {
      spellingCorrection = {
        wrong: "photografy",
        correct: "photography",
        type: "spelling" as const,
        message: "Spelling: photography"
      };
    } else if (lower.includes("meticulus")) {
      spellingCorrection = {
        wrong: "meticulus",
        correct: "meticulous",
        type: "spelling" as const,
        message: "Spelling: meticulous"
      };
    } else if (lower.includes("i has")) {
      spellingCorrection = {
        wrong: "I has",
        correct: "I have",
        type: "grammar" as const,
        message: "Grammar: I have"
      };
    }

    const newUserMsg: ConversationTurn = {
      id: "usr-" + Date.now(),
      sender: "user",
      text: text,
      translation: text.includes("photo") 
        ? "我曾经拍过一张关于..." 
        : "我想说的内容翻译...",
      spellingCorrection: spellingCorrection
    };

    setMessages(prev => [...prev, newUserMsg]);

    // Let AI tutor speak back with an incremental question
    setTimeout(() => {
      let responseText = "Excellent expression! Your phrasing flows naturally.";
      let respTrans = "极好的表达！你的措辞非常自然。";

      if (lower.includes("photo") || lower.includes("capture")) {
        responseText = "That sounds lovely. Photography truly teaches us to see the micro beauty in everyday details. Shall we speak about portraits?";
        respTrans = "听起来真不错。摄影确实能教我们观察日常细节中的微小之美。我们要聊聊肖像照吗？";
      } else if (lower.includes("pizza") || lower.includes("order")) {
        responseText = "Perfect ordering statement! The waiter has received your request. Would you prefer extra cheese or thick crust?";
        respTrans = "完美点单发言！店员已收到您的要求。您更喜欢双倍起司还是厚饼皮吗？";
      }

      setMessages(prev => [
        ...prev,
        {
          id: "ai-" + Date.now(),
          sender: "ai",
          text: responseText,
          translation: respTrans,
          showTranslation: false
        }
      ]);

      setMicrophoneStatusText("Sophie is listening...");
    }, 1500);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!typedInput.trim()) return;
    submitUserSpeech(typedInput);
    setTypedInput("");
  };

  const handleToggleSpeed = () => {
    setPlaySpeed(prev => (prev === "normal" ? "slow" : "normal"));
    setShowSpeedTip(true);
    setTimeout(() => {
      setShowSpeedTip(false);
    }, 2500);
  };

  // Extract a vocabulary word dynamically if user clicks on spell correction
  const handleLearnCorrection = (correctWord: string) => {
    if (correctWord === "photography") {
      onAddWordToBank("Photography", "/fəˈtɒɡ.rə.fi/", "摄影; 照相术");
    } else if (correctWord === "meticulous") {
      onAddWordToBank("Meticulous", "/məˈtɪk.jə.ləs/", "细致的; 一丝不苟的");
    } else {
      onAddWordToBank(correctWord, "/en-US/", "纠错添加的单词");
    }
  };

  return (
    <div className="flex flex-col h-full bg-brand-bg text-on-background relative flex-grow max-w-lg mx-auto overflow-hidden">
      
      {/* Top Banner Status */}
      <header className="flex justify-between items-center w-full px-5 py-3 z-10 bg-brand-bg border-b border-[#ecedf7]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full overflow-hidden bg-[#d8e2ff] flex items-center justify-center border-2 border-brand-blue/10">
            <img 
              className="w-full h-full object-cover" 
              alt="AI Tutor Sophie"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAEmVMNCrHvCsOnqVRHZepQDUX5H_5c689-poMJS4bR1DIOkMXZfAXBQcF3O8eHUurD5vTY1tkaqaCcrqkSa7TUMdsB9C7gBDqklStwp4YgNeFAFSLnM1nPiGV-Y42Q02JAOUo8R8eCyWR76FoFYNaK35rfInqR1-FlEgQMq8xMyRA4ZGQC_ee9fet8VVuHq7Z8y9lWACDdKwa-oK0wLB1eapwV9hlL7uRaRFT-FPr6XdGNpEXdq2RY9YyNbF732aQY0N73EPzZtYME"
              referrerPolicy="no-referrer"
            />
          </div>
          <div>
            <h1 className="text-sm font-bold font-display text-brand-blue">
              AI Tutor - Sophie
            </h1>
            <p className="text-[10px] font-bold text-on-surface-variant flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              Online 
              {currentScenario && <span className="text-brand-blue/80 font-normal"> · Roleplay: {currentScenario.title}</span>}
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          {messages.length >= 4 && (
            <button 
              onClick={() => onSessionComplete(85)}
              className="bg-brand-mint text-emerald-950 hover:bg-emerald-300 font-bold px-3 py-1.5 rounded-lg text-xs transition-colors flex items-center gap-1 shadow-sm border border-emerald-200 cursor-pointer"
            >
              Finish Report
            </button>
          )}
          <button 
            onClick={onExit}
            className="text-xs font-bold text-on-surface-variant hover:bg-[#e6e7f2] transition-colors px-3 py-1.5 rounded-lg cursor-pointer"
          >
            Exit
          </button>
        </div>
      </header>

      {/* Main interactive area */}
      <main className="flex-1 flex flex-col p-5 pb-32 gap-4 overflow-y-auto no-scrollbar relative min-h-0">
        
        {/* Tutor Avatar representation & Animated Wave circle */}
        <section className="flex flex-col items-center justify-center py-4">
          <div className="relative flex items-center justify-center">
            
            {/* Pulsing ring */}
            <div className={`w-32 h-32 rounded-full border-4 ${
              isHoldingMic ? "border-brand-orange/40 bg-amber-50" : "border-brand-blue/10 bg-brand-surface"
            } flex items-center justify-center ai-glow transition-all duration-300`}>
              
              {/* Dynamic waveform visual blocks */}
              <div className="flex items-center gap-1.5">
                <div 
                  className={`waveform-bar w-1.5 rounded-full ${isHoldingMic ? "bg-brand-orange" : "bg-brand-blue"}`} 
                  style={{ animationDelay: "0.1s", animationDuration: isHoldingMic ? "0.6s" : "1.2s", height: isHoldingMic ? "40px" : "16px" }}
                ></div>
                <div 
                  className={`waveform-bar w-1.5 rounded-full ${isHoldingMic ? "bg-amber-500" : "bg-brand-blue-container"}`} 
                  style={{ animationDelay: "0.2s", animationDuration: isHoldingMic ? "0.5s" : "1.2s", height: isHoldingMic ? "50px" : "16px" }}
                ></div>
                <div 
                  className={`waveform-bar w-1.5 rounded-full ${isHoldingMic ? "bg-brand-orange" : "bg-brand-blue"}`} 
                  style={{ animationDelay: "0.3s", animationDuration: isHoldingMic ? "0.7s" : "1.2s", height: isHoldingMic ? "30px" : "16px" }}
                ></div>
                <div 
                  className={`waveform-bar w-1.5 rounded-full ${isHoldingMic ? "bg-amber-500" : "bg-brand-blue-container"}`} 
                  style={{ animationDelay: "0.4s", animationDuration: isHoldingMic ? "0.4s" : "1.2s", height: isHoldingMic ? "56px" : "16px" }}
                ></div>
                <div 
                  className={`waveform-bar w-1.5 rounded-full ${isHoldingMic ? "bg-brand-orange" : "bg-brand-blue"}`} 
                  style={{ animationDelay: "0.5s", animationDuration: isHoldingMic ? "0.6s" : "1.2s", height: isHoldingMic ? "24px" : "16px" }}
                ></div>
              </div>
            </div>
            
            {/* Status dynamic speech bar */}
            <div className="absolute -bottom-2 bg-[#6cf8bb] text-emerald-950 text-[10px] uppercase tracking-wider px-3 py-1 rounded-full font-bold shadow-sm border border-emerald-300">
              {microphoneStatusText}
            </div>
          </div>
        </section>

        {/* Play Speed floating notifications */}
        {showSpeedTip && (
          <div className="bg-brand-blue text-white px-4 py-2 rounded-xl text-xs text-center shadow-md animate-bounce">
            Playback rate set to: <strong>{playSpeed === "slow" ? "0.75x Slow Rate" : "1.0x Normal Speed"}</strong>
          </div>
        )}

        {/* Chat Transcript Panel */}
        <section className="flex-1 flex flex-col gap-4">
          {messages.map((msg) => {
            const isAi = msg.sender === "ai";
            return (
              <div 
                key={msg.id} 
                className={`flex flex-col ${isAi ? "items-start" : "items-end"} max-w-[85%] ${isAi ? "" : "self-end"}`}
              >
                {/* Visual bubble layout */}
                <div 
                  className={`p-4 rounded-2xl shadow-sm relative ${
                    isAi 
                      ? "bg-[#f2f3fd] text-on-surface rounded-tl-none border-l-4 border-brand-blue/20" 
                      : "bg-brand-blue-container text-white rounded-tr-none"
                  }`}
                >
                  <p className="text-[14px] leading-relaxed font-sans">
                    {/* Render words and handle spelling checks */}
                    {msg.spellingCorrection ? (
                      <span>
                        {msg.text.split(msg.spellingCorrection.wrong).map((part, index, arr) => (
                          <React.Fragment key={index}>
                            {part}
                            {index < arr.length - 1 && (
                              <span 
                                onClick={() => handleLearnCorrection(msg.spellingCorrection!.correct)}
                                className="bg-[#f59e0b] hover:bg-amber-600 text-white px-1.5 py-0.5 rounded font-semibold cursor-pointer select-none mx-0.5"
                                title="Click to study spelling"
                              >
                                {msg.spellingCorrection!.wrong}
                              </span>
                            )}
                          </React.Fragment>
                        ))}
                      </span>
                    ) : (
                      msg.text
                    )}
                  </p>

                  {/* Toggle representation details for translated Chinese */}
                  {msg.showTranslation && (
                    <div className={`mt-2 pt-2 border-t text-xs italic ${
                      isAi ? "border-brand-blue/10 text-on-surface-variant" : "border-white/10 text-white/80"
                    }`}>
                      {msg.translation}
                    </div>
                  )}

                  {/* Translation Control link trigger */}
                  {isAi && (
                    <button 
                      onClick={() => toggleTranslation(msg.id)}
                      className="mt-2 text-brand-blue hover:text-brand-blue-container text-[11px] font-bold flex items-center gap-1 px-0.5 opacity-80 hover:opacity-100 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[14px]">translate</span>
                      {msg.showTranslation ? "Hide Translation" : "Tap to see translation"}
                    </button>
                  )}
                </div>

                {/* Feedback line block for spell checking under user bubble */}
                {!isAi && msg.spellingCorrection && (
                  <div className="flex items-center gap-2 mt-1 px-1">
                    <span className="material-symbols-outlined text-[15px] text-brand-orange animate-bounce">
                      info
                    </span>
                    <p className="text-[11px] text-red-650 font-bold">
                      {msg.spellingCorrection.message} 
                    </p>
                    <button 
                      onClick={() => handleLearnCorrection(msg.spellingCorrection!.correct)}
                      className="text-[10px] text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded font-extrabold hover:bg-emerald-100 transition-colors uppercase cursor-pointer"
                    >
                      + Save to Bank
                    </button>
                  </div>
                )}
              </div>
            );
          })}
          <div ref={transcriptEndRef} />
        </section>
      </main>

      {/* Floating Speed Control & study tools overlay */}
      <div className="absolute right-4 bottom-28 flex flex-col gap-3 z-20">
        <button 
          onClick={handleToggleSpeed}
          className={`w-11 h-11 rounded-full ${
            playSpeed === "slow" ? "bg-brand-orange text-white" : "bg-[#f2f3fd] text-brand-blue"
          } flex items-center justify-center shadow-md hover:scale-105 active:scale-95 transition-transform cursor-pointer`}
          title="Adjust Speed Rate"
        >
          <span className="material-symbols-outlined">slow_motion_video</span>
        </button>
        <button 
          onClick={handleNextSuggestion}
          className="w-11 h-11 rounded-full bg-[#f2f3fd] text-brand-blue flex items-center justify-center shadow-md hover:scale-105 active:scale-95 transition-transform cursor-pointer"
          title="Suggest statement to speak"
        >
          <span className="material-symbols-outlined">lightbulb</span>
        </button>
      </div>

      {/* Fixed bottom controls - Speak Mic & keyboard helper */}
      <footer className="absolute bottom-0 left-0 w-full px-5 py-4 bg-brand-bg/85 backdrop-blur-md flex flex-col items-center gap-4 border-t border-[#ecedf7] z-10">
        {/* Context Hint suggestion link */}
        <div className="w-full flex justify-between items-center bg-white/70 backdrop-blur-xs px-3 py-1.5 rounded-full border border-[#ecedf7]">
          <span className="text-[11px] text-on-surface-variant truncate mr-2">
            Try: <strong className="font-mono text-brand-blue">&quot;{activeSuggestion}&quot;</strong>
          </span>
          <button 
            onClick={() => handleSuggestionClick(activeSuggestion)}
            className="flex-shrink-0 text-[10px] font-bold text-brand-orange hover:underline cursor-pointer"
          >
            Use suggestion
          </button>
        </div>

        {/* Big circular Hold button & standard inline form field input */}
        <div className="w-full flex items-center gap-3">
          
          {/* Form input field for typing override */}
          <form onSubmit={handleFormSubmit} className="flex-1 flex">
            <input 
              type="text"
              placeholder="Or type your English speech here..."
              value={typedInput}
              onChange={e => setTypedInput(e.target.value)}
              className="w-full bg-white border border-[#ecedf7] rounded-xl px-4 py-3 text-xs shadow-inner focus:outline-none focus:ring-2 focus:ring-brand-blue/30"
            />
            {typedInput.trim() && (
              <button 
                type="submit"
                className="ml-2 bg-brand-blue hover:bg-brand-blue-container text-white p-3 rounded-xl flex items-center justify-center shadow-sm cursor-pointer"
              >
                <span className="material-symbols-outlined">send</span>
              </button>
            )}
          </form>

          {/* Speech Mic container button */}
          <button 
            onMouseDown={handleMicPress}
            onMouseUp={handleMicRelease}
            onMouseLeave={handleMicRelease}
            onTouchStart={(e) => {
              e.preventDefault();
              handleMicPress();
            }}
            onTouchEnd={() => {
              handleMicRelease();
            }}
            className={`w-16 h-16 rounded-full flex flex-col items-center justify-center text-white cursor-pointer select-none shadow-md ${
              isHoldingMic 
                ? "bg-[#ba1a1a] scale-90 brightness-110 shadow-lg" 
                : "bg-brand-orange hover:bg-amber-500 shadow-orange-glow active:scale-95"
            } transition-all duration-200`}
            title="Press and hold to mock record spoken text"
          >
            <span className="material-symbols-outlined text-2xl">
              {isHoldingMic ? "keyboard_voice" : "mic"}
            </span>
            <span className="text-[9px] uppercase font-bold tracking-wider">
              {isHoldingMic ? "Talk" : "Hold"}
            </span>
          </button>
        </div>
      </footer>
    </div>
  );
}
