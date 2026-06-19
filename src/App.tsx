import React, { useState, useEffect } from "react";
import { 
  Palette, 
  Sparkles, 
  RefreshCw, 
  ChevronRight, 
  Apple, 
  Layers, 
  ChevronLeft,
  Tag, 
  Heart
} from "lucide-react";
import ArtCanvas from "./components/ArtCanvas";
import { PRESET_PROMPTS } from "./promptsData";
import { ArtPrompt } from "./types";

export default function App() {
  const [deck, setDeck] = useState<ArtPrompt[]>([]);
  const [selectedCardIdx, setSelectedCardIdx] = useState<number | null>(null);
  
  // Game states and UI triggers
  const [isCanvasOpen, setIsCanvasOpen] = useState<boolean>(false);
  const [openedCards, setOpenedCards] = useState<boolean[]>([false, false, false]);
  
  // Toast notification banner state
  const [showToast, setShowToast] = useState<string | null>(null);

  // Initialize deck with 3 randomized distinct templates
  const shuffleDeck = () => {
    const shuffled = [...PRESET_PROMPTS].sort(() => 0.5 - Math.random());
    setDeck(shuffled.slice(0, 3));
    setSelectedCardIdx(null);
    setOpenedCards([false, false, false]);
    triggerToast("✨ สลับสับเปลี่ยนดีไซน์กูตูร์เซ็ตใหม่พร้อมให้ร่วมรังสรรค์แล้ว!");
  };

  useEffect(() => {
    shuffleDeck();
  }, []);

  // Show dynamic banner notifications
  const triggerToast = (msg: string) => {
    setShowToast(msg);
    setTimeout(() => {
      setShowToast(null);
    }, 4000);
  };

  // Roll a single new prompt for the active card slot dynamically
  const handleRandomizeSinglePrompt = () => {
    if (selectedCardIdx === null) return;
    const currentIds = deck.map(p => p.id);
    const available = PRESET_PROMPTS.filter(p => !currentIds.includes(p.id));
    const finalPool = available.length > 0 ? available : PRESET_PROMPTS;
    const randomPrompt = finalPool[Math.floor(Math.random() * finalPool.length)];

    const updatedDeck = [...deck];
    updatedDeck[selectedCardIdx] = randomPrompt;
    setDeck(updatedDeck);
    triggerToast("✨ สุ่มเปลี่ยนโจทย์แฟชั่นในบัตรนี้แล้ว!");
  };

  // Reset selected state to let user pick cards from scratch again
  const handleResetToSelection = () => {
    setSelectedCardIdx(null);
    setOpenedCards([false, false, false]);
    triggerToast("🔮 คว่ำการ์ดทั้งหมดเพื่อเริ่มวิเคราะห์เลือกใบใหม่!");
  };

  // Handle mystery card click
  const handleCardClick = (index: number) => {
    const updatedOpened = [false, false, false];
    updatedOpened[index] = true;
    setOpenedCards(updatedOpened);
    setSelectedCardIdx(index);
    triggerToast("✨ เปิดเผยแรงบันดาลใจแฟชั่นชั้นกรวด!");
  };

  // Setup sample display constants for mystery cards back design
  const cardBackDecor = [
    { emoji: "🧵", label: "Mystery Craft 01", sub: "Avant-Garde Drape", bg: "bg-orange-100", border: "hover:border-orange-400 border-white", shadow: "shadow-orange-200/50" },
    { emoji: "✂️", label: "Mystery Craft 02", sub: "Modular Pattern", bg: "bg-teal-50", border: "hover:border-teal-400 border-white", shadow: "shadow-teal-200/50" },
    { emoji: "👗", label: "Mystery Craft 03", sub: "Runway Silhouette", bg: "bg-purple-100", border: "hover:border-purple-400 border-white", shadow: "shadow-purple-200/50" },
  ];

  return (
    <div className="min-h-screen bg-[#FFF9F2] relative overflow-x-hidden font-sans text-slate-800 flex flex-col justify-between py-10 px-4 sm:px-10">
      
      {/* Background glowing artistic ambient blobs based on Vibrant Palette theme */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-orange-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 -mr-32 -mt-32 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-200 rounded-full mix-blend-multiply filter blur-3xl opacity-35 -ml-40 -mb-40 pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 pointer-events-none"></div>

      {/* Floating interactive notification toast */}
      {showToast && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 px-6 py-3 bg-slate-900 border border-slate-800 text-white font-bold text-sm rounded-full shadow-2xl z-50 flex items-center gap-3 animate-bounce">
          <span className="w-2 h-2 rounded-full bg-teal-400 animate-ping"></span>
          <span>{showToast}</span>
        </div>
      )}

      {/* Top Header */}
      <header className="w-full max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-end mb-10 z-10 gap-6">
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2 items-center">
            <span className="px-4 py-1.5 bg-teal-500 text-white text-xs font-black rounded-full uppercase tracking-widest shadow-md shadow-teal-500/20 flex items-center gap-1.5">
              <Palette className="w-3.5 h-3.5" /> FASHION COUTURE CHALLENGE
            </span>
            <span className="px-3 py-1 bg-orange-100 text-orange-700 text-xs font-bold rounded-full border border-orange-200">
              Freeform Integration
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-tight">
            Wear Your <span className="text-teal-600 italic underline decoration-teal-300">Concept</span>
          </h1>
          <p className="text-slate-600 font-medium max-w-xl text-sm sm:text-base">
            สตูดิโอรังสรรค์ไอเดียดีไซเนอร์: เลือกหยิบการ์ดคราฟท์ปริศนา 1 ใบ เพื่อรับโจทย์การดีไซน์และออกแบบสิ่งทอชั้นสูง จากนั้นเริ่มร่างแพทเทิร์นสุดชิคบนเว็บหรือส่งต่อเข้าบอร์ด Freeform!
          </p>
        </div>

        {/* Step Indicator and Controls */}
        <div className="flex flex-col items-start md:items-end gap-3 shrink-0">
          <div className="bg-white/80 backdrop-blur-sm p-4 rounded-2xl border border-orange-105 flex items-center gap-6 shadow-sm">
            <div className="text-left md:text-right">
              <p className="text-xs font-black text-slate-400 uppercase tracking-widest">ขั้นตอนปัจจุบัน:</p>
              <p className="text-base font-bold text-slate-700">
                {selectedCardIdx !== null 
                  ? "ขั้นตอนที่ 2 : ร่างภาพผลงานดีไซน์สุดหรู" 
                  : "ขั้นตอนที่ 1 : สุ่มเลือกการ์ดแรงบันดาลใจ"}
              </p>
            </div>
          </div>

          {selectedCardIdx === null && (
            <button
              onClick={shuffleDeck}
              className="flex items-center gap-2 px-5 py-3 bg-white hover:bg-orange-50 text-slate-700 text-xs font-bold rounded-xl border border-orange-100 transition-all shadow-sm shrink-0 active:scale-95"
              id="shuffle-cards-btn"
            >
              <RefreshCw className="w-3.5 h-3.5 text-orange-500" /> สลับเปลี่ยนแบบผ้าชุดใหม่
            </button>
          )}
        </div>
      </header>

      {/* Main Grid Section */}
      <main className="w-full max-w-7xl mx-auto flex-1 flex flex-col justify-center items-center z-10" id="main-content">
        
        {selectedCardIdx !== null && deck[selectedCardIdx] ? (
          /* Focused single card view details - perfectly compact & beautiful, fitting perfectly to the card design */
          <div className="w-full max-w-md mx-auto animate-fade-in flex flex-col gap-6" id="focused-card-portal">
            
            {/* The Unified Luxury Couture Design Card */}
            <div className="bg-white rounded-[32px] border-4 border-teal-500 shadow-2xl p-6 sm:p-8 relative overflow-hidden flex flex-col justify-between" id="active-luxury-card">
              
              {/* Top status banner with badge & status icon */}
              <div className="flex justify-between items-center mb-6">
                <span className="px-3 py-1 bg-teal-50 text-teal-700 border border-teal-200 text-xs font-bold rounded-lg uppercase tracking-wide">
                  {deck[selectedCardIdx].difficulty || "Medium"} Mode
                </span>
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-orange-600 bg-orange-50 px-2.5 py-1 rounded-full border border-orange-100">
                  <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></span>
                  <span>โจทย์ที่คุณเลือก</span>
                </div>
              </div>

              {/* Atelier / Couture Prompt Body Content - Fits perfectly to text size */}
              <div className="space-y-4 text-left">
                <div>
                  <span className="px-2 py-0.5 bg-slate-100 rounded text-[9px] font-extrabold text-slate-500 tracking-wider uppercase">สไตล์การตัดเย็บ</span>
                  <h3 className="text-lg font-black text-teal-600 mt-1">{deck[selectedCardIdx].category}</h3>
                </div>

                <div className="space-y-1 py-1">
                  <h4 className="text-2xl font-black text-slate-900 leading-tight tracking-tight">
                    {deck[selectedCardIdx].title}
                  </h4>
                  <p className="text-xs font-semibold text-slate-400 italic">
                    {deck[selectedCardIdx].englishTitle}
                  </p>
                </div>

                <div className="border-t border-dashed border-slate-200 pt-3">
                  <span className="text-[9px] font-extrabold text-slate-400 uppercase tracking-widest block mb-1">แนวทางหลักและองค์ประกอบชุด</span>
                  <p className="text-xs text-slate-600 leading-relaxed text-justify">
                    {deck[selectedCardIdx].description}
                  </p>
                </div>

                <div className="border-t border-dashed border-slate-200 pt-3">
                  <span className="text-[9px] font-extrabold text-slate-400 uppercase tracking-widest block mb-1">แนวทางและสัดส่วนของสีสัน</span>
                  <p className="text-xs text-slate-700 italic font-medium bg-amber-50/50 p-2.5 rounded-lg border border-amber-100/30">
                    {deck[selectedCardIdx].colorScheme}
                  </p>
                </div>

                <div className="border-t border-dashed border-slate-200 pt-3">
                  <span className="text-[9px] font-extrabold text-slate-400 uppercase tracking-widest block mb-1">คำแนะนำเพื่อสเก็ตช์ไอเดีย</span>
                  <p className="text-xs text-orange-600 font-semibold italic bg-orange-50/40 p-2.5 rounded-lg border border-orange-100/30">
                    “{deck[selectedCardIdx].hint}”
                  </p>
                </div>
              </div>

              {/* Subtle Atelier measurement rules decoration on the sides for couture design mood */}
              <div className="absolute top-0 right-0 h-full w-2 bg-[linear-gradient(to_bottom,transparent_50%,#e2e8f0_50%)] bg-[size:100%_8px] opacity-40 select-none pointer-events-none"></div>
              <div className="absolute bottom-0 left-0 w-full h-1.5 bg-[linear-gradient(to_right,transparent_50%,#e2e8f0_50%)] bg-[size:8px_100%] opacity-40 select-none pointer-events-none"></div>
            </div>

            {/* Compact Actions Section that perfectly fits to the card width */}
            <div className="bg-white/95 backdrop-blur-md rounded-[24px] p-4 border border-white shadow-xl flex flex-col gap-2.5" id="active-card-actions">
              
              {/* Primary Local Sketching Web Canvas Trigger */}
              <button
                onClick={() => setIsCanvasOpen(true)}
                className="w-full bg-teal-600 hover:bg-teal-500 text-white py-3.5 px-4 rounded-xl font-extrabold text-sm flex items-center justify-center gap-2 shadow-md hover:shadow-teal-600/15 transition-all active:scale-95 text-center"
                id="local-sketchpad-launch-btn"
              >
                <span>เริ่มสเก็ตช์รอยร่างในเว็บ</span>
                <ChevronRight className="w-4 h-4 text-teal-200" />
              </button>

              {/* Secondary Helpers Row */}
              <div className="grid grid-cols-2 gap-2">
                {/* Randomize Specific Single Prompt */}
                <button
                  onClick={handleRandomizeSinglePrompt}
                  className="bg-orange-500 hover:bg-orange-400 text-white py-2.5 px-3 rounded-lg font-bold text-xs tracking-wide flex items-center justify-center gap-1.5 transition-all text-center active:scale-95 shadow-sm"
                  id="randomize-single-prompt-btn"
                >
                  <RefreshCw className="w-3.5 h-3.5" /> สุ่มหัวข้อใหม่
                </button>

                {/* Return/Reset back to pick from 3 cards */}
                <button
                  onClick={handleResetToSelection}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 py-2.5 px-3 rounded-lg font-bold text-xs tracking-wide flex items-center justify-center gap-1.5 transition-all text-center active:scale-95 border border-slate-200"
                  id="reset-to-selection-btn"
                >
                  🔮เลือกการ์ดใบใหม่
                </button>
              </div>

              {/* Apple Freeform fallback action link */}
              <a
                href="freeform://"
                target="_blank"
                rel="noreferrer"
                onClick={() => {
                  triggerToast("🍎 กำลังส่งต่อเปิดแอป Apple Freeform ดิจิทัลบอร์ด");
                }}
                className="w-full bg-slate-900 hover:bg-slate-850 text-white py-2.5 px-4 rounded-[10px] font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-1.5 transition-all text-center active:scale-95"
                id="direct-freeform-href-btn"
              >
                <Apple className="w-3.5 h-3.5 fill-white" /> เปิดแอป Freeform โดยตรง
              </a>
            </div>

          </div>
        ) : (
          /* 3 Mystery Cards selection grid - shown only when selecting */
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-10 w-full">
            {deck.map((prompt, index) => {
              const isRevealed = openedCards[index];
              const isSelected = selectedCardIdx === index;
              const cardDec = cardBackDecor[index] || cardBackDecor[0];

              return (
                <div
                  key={prompt.id || index}
                  onClick={() => !isRevealed && handleCardClick(index)}
                  className="group relative outline-none transition-all duration-500 cursor-pointer hover:scale-[1.03] select-none h-[420px] sm:h-[450px]"
                  id={`card-container-${index}`}
                >
                  {/* Card Main Body */}
                  <div
                    className={`h-full w-full bg-white rounded-[32px] p-8 flex flex-col items-center justify-center border-4 ${
                      isSelected ? "border-teal-500 ring-4 ring-teal-100" : cardDec.border
                    } transition-all shadow-xl ${cardDec.shadow} relative`}
                    id={`card-front-${index}`}
                  >
                    {/* Measurement rule decorator */}
                    <div className="absolute top-0 right-0 h-full w-1.5 bg-[linear-gradient(to_bottom,transparent_50%,#e2e8f0_50%)] bg-[size:100%_8px] opacity-20 pointer-events-none"></div>
                    <div className="absolute bottom-0 left-0 w-full h-1.5 bg-[linear-gradient(to_right,transparent_50%,#e2e8f0_50%)] bg-[size:8px_100%] opacity-20 pointer-events-none"></div>

                    <div className={`w-20 h-20 ${cardDec.bg} rounded-full mb-6 flex items-center justify-center text-4xl shadow-inner group-hover:scale-110 transition-transform duration-300`}>
                      {cardDec.emoji}
                    </div>
                    
                    <p className="text-xl font-black text-slate-800 tracking-tight">{cardDec.label}</p>
                    <p className="text-slate-400 text-xs mt-1 font-bold tracking-widest uppercase">{cardDec.sub}</p>
                    
                    {/* Interactive pick indicator */}
                    <span className="mt-8 px-4 py-2 bg-slate-900 text-white rounded-full text-[11px] font-black tracking-wider uppercase group-hover:bg-teal-600 transition-colors shadow-sm">
                      คลิกเพื่อเลือกเปิดแบบ
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </main>

      {/* Footer conforming to Vibrant Palette spec */}
      <footer className="w-full max-w-7xl mx-auto mt-16 flex flex-col md:flex-row justify-between items-center text-slate-400 border-t border-orange-100 pt-6 z-10 gap-4">
        <div className="flex gap-6 text-xs font-bold uppercase tracking-widest text-slate-500">
          <span className="hover:text-teal-600 cursor-pointer transition-colors" onClick={shuffleDeck}>คอลเลกชันโจทย์</span>
          <span className="hover:text-teal-600 cursor-pointer transition-colors" onClick={() => triggerToast("✂️ วาดลายสเก็ตช์หรือแพทเทิร์นของคุณ แล้วออกเดินทางสร้างสรรค์แฟชั่นโชว์ได้เลย!")}>แรงบันดาลใจหลัก</span>
          <span className="hover:text-teal-600 cursor-pointer transition-colors" onClick={() => triggerToast("✨ แฟชั่นคือภาษาภาพที่พูดแทนดวงจิตที่คิดอย่างเสรี")}>สุนทรียภาพแห่งสิ่งทอ</span>
        </div>

        <div className="flex items-center gap-2">
          {/* Active status pulse light */}
          <div className="w-2.5 h-2.5 rounded-full bg-teal-500 animate-pulse"></div>
          <span className="text-xs font-bold text-slate-600">
            ระบบเชื่อมโยง Freeform Canvas พร้อมทำงาน 100%
          </span>
        </div>
      </footer>

      {/* Local Web Canvas Sketchboard Overlay component if triggered */}
      {isCanvasOpen && selectedCardIdx !== null && deck[selectedCardIdx] && (
        <ArtCanvas
          promptTitle={deck[selectedCardIdx].title}
          colorScheme={deck[selectedCardIdx].colorScheme}
          onClose={() => setIsCanvasOpen(false)}
        />
      )}

    </div>
  );
}
