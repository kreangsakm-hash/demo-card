import React, { useRef, useState, useEffect } from "react";
import { Download, Trash2, PenTool, Eraser, ArrowLeft, ExternalLink, Sparkles } from "lucide-react";

interface ArtCanvasProps {
  promptTitle: string;
  colorScheme: string;
  onClose: () => void;
}

export default function ArtCanvas({ promptTitle, colorScheme, onClose }: ArtCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [brushColor, setBrushColor] = useState("#0d9488"); // teal-600 default
  const [brushWidth, setBrushWidth] = useState(5);
  const [tool, setTool] = useState<"pen" | "eraser">("pen");

  // Palettes corresponding to the theme
  const colors = [
    "#0d9488", // Teal
    "#ea580c", // Orange
    "#9333ea", // Purple
    "#2563eb", // Blue
    "#db2777", // Pink
    "#1e293b", // Slate
    "#16a34a", // Green
    "#e11d48", // Rose
    "#ca8a04", // Yellow
  ];

  // Set up canvas size on mount/resize
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Resizing canvas to match its visible block safely using simple bounds
    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * window.devicePixelRatio;
      canvas.height = rect.height * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      
      // Warm dry paper background inside local canvas
      ctx.fillStyle = "#FFFDF9";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    return () => window.removeEventListener("resize", resizeCanvas);
  }, []);

  const getCoordinates = (e: React.MouseEvent | React.TouchEvent): { x: number; y: number } | null => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();

    let clientX = 0;
    let clientY = 0;

    if ("touches" in e) {
      if (e.touches.length === 0) return null;
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }

    return {
      x: clientX - rect.left,
      y: clientY - rect.top,
    };
  };

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    const coords = getCoordinates(e);
    if (!coords) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.beginPath();
    ctx.moveTo(coords.x, coords.y);
    ctx.strokeStyle = tool === "eraser" ? "#FFFDF9" : brushColor;
    ctx.lineWidth = brushWidth;
    setIsDrawing(true);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    e.preventDefault();
    const coords = getCoordinates(e);
    if (!coords) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.lineTo(coords.x, coords.y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.fillStyle = "#FFFDF9";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  };

  const downloadArt = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dataUrl = canvas.toDataURL("image/png");
    const link = document.createElement("a");
    link.download = `my-digital-freeform-challenge-${Date.now()}.png`;
    link.href = dataUrl;
    link.click();
  };

  const openAppleFreeform = () => {
    // Attempt opening the native Apple Freeform app with custom scheme or fall back dynamically
    window.open("freeform://", "_blank");
    // Also open a web whiteboard tool like Excalidraw / FigJam as an alternative
    setTimeout(() => {
      window.open("https://excalidraw.com", "_blank");
    }, 600);
  };

  return (
    <div className="fixed inset-0 bg-slate-900/65 backdrop-blur-xl z-50 flex items-center justify-center p-4 sm:p-6" id="art-canvas-modal">
      <div className="bg-[#FFF9F2] w-full max-w-5xl h-[90vh] rounded-[32px] overflow-hidden flex flex-col shadow-2xl relative border-4 border-white">
        
        {/* Background glow styling details */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-orange-200 rounded-full mix-blend-multiply filter blur-3xl opacity-25"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-teal-200 rounded-full mix-blend-multiply filter blur-3xl opacity-25"></div>

        {/* Modal Header */}
        <header className="p-6 bg-white/70 backdrop-blur-md border-b border-orange-100 flex flex-col md:flex-row md:items-center justify-between gap-4 z-10">
          <div className="flex items-center gap-4">
            <button
              onClick={onClose}
              className="p-3 text-slate-600 hover:text-teal-600 hover:bg-slate-100 rounded-2xl transition-colors inline-flex items-center justify-center"
              aria-label="Back"
              id="back-to-cards"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <p className="text-xs font-bold text-teal-600 uppercase tracking-widest flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-orange-500 animate-pulse" /> COUTURE SKETCHPAD
              </p>
              <h2 className="text-xl md:text-2xl font-black text-slate-800 line-clamp-1">{promptTitle}</h2>
            </div>
          </div>

          <div className="flex gap-2 items-center">
            {/* Quick action: Open true Apple Freeform Board */}
            <button
              onClick={openAppleFreeform}
              className="px-5 py-3 bg-teal-600 text-white rounded-2xl font-bold flex items-center gap-2 hover:bg-teal-500 active:scale-95 transition-all text-xs tracking-wider uppercase shadow-md shadow-teal-500/20"
              id="apple-freeform-launch-btn"
            >
              <ExternalLink className="w-4 h-4" /> ส่งออกไปยังแอป Freeform
            </button>
          </div>
        </header>

        {/* Main Canvas + Tools Area */}
        <div className="flex-1 flex flex-col md:flex-row min-h-0 relative z-10">
          
          {/* Canvas Wrapper */}
          <div className="flex-1 relative bg-slate-100 p-4 flex items-center justify-center" ref={containerRef}>
            <canvas
              ref={canvasRef}
              onMouseDown={startDrawing}
              onMouseMove={draw}
              onMouseUp={stopDrawing}
              onMouseLeave={stopDrawing}
              onTouchStart={startDrawing}
              onTouchMove={draw}
              onTouchEnd={stopDrawing}
              className="w-full h-full rounded-2xl shadow-inner cursor-crosshair touch-none border border-slate-200"
              style={{ minHeight: "260px" }}
              id="canvas-element"
            />
          </div>

          {/* Side Toolbar */}
          <div className="w-full md:w-80 bg-white/90 backdrop-blur-sm p-6 border-t md:border-t-0 md:border-l border-orange-100 flex flex-col justify-between overflow-y-auto">
            <div className="space-y-6">
              
              {/* Challenge Details box inside side toolbar */}
              <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">แนวทางเนื้อผ้าและสีโทน:</h4>
                <p className="text-sm font-semibold text-slate-700 bg-orange-50/50 p-3 rounded-xl border border-orange-100/50 italic">
                  {colorScheme}
                </p>
              </div>

              {/* Tool Selection (Pen / Erase) */}
              <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">อุปกรณ์สเก็ตช์ชุด</h4>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setTool("pen")}
                    className={`p-3 rounded-xl font-bold flex items-center justify-center gap-2 border transition-all text-sm ${
                      tool === "pen"
                        ? "bg-slate-900 border-slate-900 text-white shadow-md"
                        : "border-slate-200 text-slate-600 hover:bg-slate-50"
                    }`}
                    id="tool-pen"
                  >
                    <PenTool className="w-4 h-4" /> ดินสอร่างแบบ
                  </button>
                  <button
                    onClick={() => setTool("eraser")}
                    className={`p-3 rounded-xl font-bold flex items-center justify-center gap-2 border transition-all text-sm ${
                      tool === "eraser"
                        ? "bg-slate-900 border-slate-900 text-white shadow-md"
                        : "border-slate-200 text-slate-600 hover:bg-slate-50"
                    }`}
                    id="tool-eraser"
                  >
                    <Eraser className="w-4 h-4" /> ยางลบ
                  </button>
                </div>
              </div>

              {/* Color Swatches */}
              {tool === "pen" && (
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Colors</h4>
                  <div className="grid grid-cols-5 gap-2">
                    {colors.map((color) => (
                      <button
                        key={color}
                        onClick={() => setBrushColor(color)}
                        className={`w-10 h-10 rounded-xl transition-all relative ${
                          brushColor === color ? "ring-2 ring-offset-2 ring-slate-900 scale-110" : "hover:scale-105"
                        }`}
                        style={{ backgroundColor: color }}
                        aria-label={`Select color ${color}`}
                        id={`brush-color-${color.replace("#", "")}`}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Brush Width Slider */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Brush Size</h4>
                  <span className="text-xs font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded-full">{brushWidth}px</span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="40"
                  value={brushWidth}
                  onChange={(e) => setBrushWidth(Number(e.target.value))}
                  className="w-full accent-teal-600 cursor-pointer h-2 bg-slate-100 rounded-lg appearance-none"
                  id="brush-width-slider"
                />
              </div>

            </div>

            {/* Canvas Actions */}
            <div className="pt-6 border-t border-slate-100 space-y-2 mt-6">
              <button
                onClick={downloadArt}
                className="w-full py-3.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold flex items-center justify-center gap-2 transition-colors text-sm shadow-md"
                id="canvas-download-btn"
              >
                <Download className="w-4 h-4" /> บันทึกภาพเสร็จสิ้น (.png)
              </button>
              <button
                onClick={clearCanvas}
                className="w-full py-3 hover:bg-rose-50 text-rose-600 rounded-xl font-bold flex items-center justify-center gap-2 transition-colors text-sm border border-transparent hover:border-rose-200"
                id="canvas-clear-btn"
              >
                <Trash2 className="w-4 h-4" /> รีเซ็ตหน้าจอว่างใหม่
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
