import React, { useState, useMemo } from "react";
import { Scenario } from "../types";
import { SCENARIOS } from "../data";

interface ScenariosListProps {
  onSelectScenario: (scenario: Scenario) => void;
}

export default function ScenariosList({ onSelectScenario }: ScenariosListProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [lockedToastMessage, setLockedToastMessage] = useState<string | null>(null);

  // Set categories matching design
  const categories = ["All", "Travel", "Business", "Social", "Academic"];

  const filteredScenarios = useMemo(() => {
    return SCENARIOS.filter(sc => {
      const matchesSearch = sc.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            sc.subtitle.toLowerCase().includes(searchQuery.toLowerCase());
      
      if (selectedCategory === "All") {
        return matchesSearch;
      }
      return matchesSearch && sc.category === selectedCategory;
    });
  }, [searchQuery, selectedCategory]);

  const handleScenarioClick = (sc: Scenario) => {
    if (!sc.unlocked) {
      setLockedToastMessage(`"${sc.title}" requires Level ${sc.minLevelToUnlock || 15} 🔥. Practice ordering pizza to unlock!`);
      setTimeout(() => {
        setLockedToastMessage(null);
      }, 4000);
      return;
    }
    onSelectScenario(sc);
  };

  return (
    <div className="space-y-6 pb-8 animate-fade-in">
      
      {/* Locked notify Toast overlay */}
      {lockedToastMessage && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 bg-amber-550 text-white rounded-2xl px-5 py-3 shadow-lg z-50 text-xs font-semibold text-center border border-amber-300 w-80 animate-pulse bg-amber-600">
          <div className="flex gap-2 items-center justify-center">
            <span className="material-symbols-outlined text-[18px]">lock</span>
            <p>{lockedToastMessage}</p>
          </div>
        </div>
      )}

      {/* Floating search input */}
      <section className="space-y-4">
        <div className="relative group">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant font-bold">
            search
          </span>
          <input 
            type="text" 
            placeholder="Find a roleplay scenario..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#f2f3fd] hover:bg-[#e6e7f2] border-none rounded-xl py-4 pl-12 pr-4 text-sm font-sans focus:outline-none focus:ring-2 focus:ring-brand-blue/30 transition-all font-medium"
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

      {/* Category Horizontal Chips */}
      <section className="relative">
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {categories.map((cat) => {
            const isActive = cat === selectedCategory;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`flex-shrink-0 px-5 py-2 rounded-full font-semibold text-xs transition-all active:scale-95 cursor-pointer ${
                  isActive 
                    ? "bg-brand-blue text-white shadow-sm scale-102"
                    : "bg-[#e6e7f2] hover:bg-[#ecedf7] text-on-surface-variant"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </section>

      {/* Scenarios Grid List */}
      <section className="grid grid-cols-1 gap-6">
        {filteredScenarios.length > 0 ? (
          filteredScenarios.map((sc) => {
            return (
              <div 
                key={sc.id}
                onClick={() => handleScenarioClick(sc)}
                className={`group relative h-64 rounded-2xl overflow-hidden shadow-diffused hover:shadow-interactive transition-all border-2 ${
                  sc.unlocked ? "border-transparent hover:border-brand-blue cursor-pointer" : "border-transparent grayscale-[0.4]"
                }`}
              >
                {/* Background Scenario Photo */}
                <img 
                  alt={sc.title} 
                  src={sc.imageUrl}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                
                {/* Visual gradient mask */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/10"></div>
                
                {/* Upper Left tags badges */}
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold flex items-center gap-1 shadow-sm ${
                    sc.unlocked 
                      ? "bg-emerald-150 text-emerald-950 bg-[#6cf8bb]"
                      : "bg-[#e1e2ec] text-on-surface-variant"
                  }`}>
                    <span className="material-symbols-outlined !text-[12px]">
                      {sc.unlocked ? "lock_open" : "lock"}
                    </span> 
                    {sc.unlocked ? "Unlocked" : "Locked"}
                  </span>
                  
                  <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-[10px] font-bold">
                    {sc.level}
                  </span>
                </div>

                {/* Padlock display overlay centered if locked */}
                {!sc.unlocked && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                    <div className="bg-white/95 backdrop-blur-xs p-3.5 rounded-full shadow-md">
                      <span className="material-symbols-outlined text-brand-blue !text-3xl">lock</span>
                    </div>
                  </div>
                )}

                {/* Bottom title elements block */}
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h3 className="text-lg font-bold font-display mb-1 antialiased tracking-tight">
                    {sc.title}
                  </h3>
                  
                  <p className="text-xs text-white/70 line-clamp-1 mb-2">
                    {sc.subtitle}
                  </p>

                  <div className="flex items-center gap-3 text-white/80">
                    <span className="flex items-center gap-1 text-[11px] font-semibold">
                      <span className="material-symbols-outlined !text-[14px]">schedule</span> 
                      {sc.duration} mins
                    </span>
                    <span className="flex items-center gap-1 text-[11px] font-semibold">
                      <span className="material-symbols-outlined !text-[14px]">chat</span> 
                      {sc.turnsCount || 10} turns
                    </span>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div className="text-center py-12 space-y-2">
            <span className="material-symbols-outlined text-4xl text-[#e1e2ec]">search_off</span>
            <p className="text-sm font-semibold text-on-surface-variant">No matching scenarios found.</p>
            <button 
              onClick={() => { setSearchQuery(""); setSelectedCategory("All"); }}
              className="text-xs text-brand-blue font-bold tracking-wide underline"
            >
              Reset search filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
