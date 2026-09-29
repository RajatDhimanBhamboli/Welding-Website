"use client";

import { useEffect, useState, useRef } from "react";

export default function ModelViewer3D() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const [exposure, setExposure] = useState("1.0");
  const modelRef = useRef<any>(null);

  useEffect(() => {
    // Dynamic import to prevent Server-Side Rendering (SSR) failures
    import("@google/model-viewer")
      .then(() => setIsLoaded(true))
      .catch((err) => console.error("Failed to load 3D model-viewer script:", err));
  }, []);

  const toggleRotation = () => setAutoRotate(!autoRotate);
  const cycleExposure = () => {
    const next = exposure === "1.0" ? "1.5" : exposure === "1.5" ? "0.6" : "1.0";
    setExposure(next);
  };

  // Cast tag to any to bypass strict JSX IntrinsicElements type checking in Next.js
  const ModelViewerElement = "model-viewer" as any;

  return (
    <div className="w-full glass rounded-[2.5rem] p-6 sm:p-10 border border-white/5 bg-brand-charcoal/40 shadow-2xl relative overflow-hidden">
      {/* Sci-Fi Diagonal Scanning Grid Background */}
      <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:14px_24px] pointer-events-none z-0" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 relative z-10">
        {/* Left: 3D Render Canvas Screen */}
        <div className="lg:col-span-7 flex flex-col items-center justify-center relative min-h-[350px] sm:min-h-[450px] bg-brand-dark/60 rounded-3xl border border-white/10 overflow-hidden shadow-inner group">
          {/* Animated Diagnostics HUD overlay */}
          <div className="absolute top-4 left-4 flex items-center gap-2 pointer-events-none z-20">
            <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-ping" />
            <span className="text-[10px] font-black text-emerald-500 tracking-[0.2em] uppercase">SYSTEM ONLINE // PBR ACTIVE</span>
          </div>

          <div className="absolute top-4 right-4 text-[9px] font-black text-gray-500 tracking-wider pointer-events-none z-20 font-mono">
            EXP: {exposure} // CAM: AUTO_LOCK
          </div>

          {/* Diagnostic Reticle Lines */}
          <div className="absolute inset-x-8 inset-y-12 border border-white/5 border-dashed pointer-events-none z-10" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full border border-white/[0.03] border-dashed pointer-events-none z-10 animate-spin duration-1000" />
          
          {/* 3D Model Render Engine */}
          {!isLoaded ? (
            <div className="flex flex-col items-center gap-4 text-center z-10">
              <div className="w-12 h-12 border-4 border-amber-500 border-t-transparent rounded-full animate-spin" />
              <p className="text-xs text-gray-500 font-black uppercase tracking-widest animate-pulse">Initializing 3D Engine...</p>
            </div>
          ) : (
            <ModelViewerElement
              ref={modelRef}
              src="https://modelviewer.dev/shared-assets/models/glTF-Sample-Assets/Models/DamagedHelmet/glTF-Binary/DamagedHelmet.glb"
              alt="Industrial Weldment Test Specimen"
              ar={true}
              ar-modes="webxr scene-viewer quick-look"
              camera-controls={true}
              auto-rotate={autoRotate}
              shadow-intensity="1.5"
              shadow-softness="0.8"
              exposure={exposure}
              interaction-prompt="auto"
              className="w-full h-[320px] sm:h-[420px] z-10 cursor-grab active:cursor-grabbing bg-transparent"
            >
              {/* Custom AR trigger button inside model-viewer viewport */}
              <button 
                slot="ar-button" 
                className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-amber-500 hover:bg-brand-orange text-brand-dark px-6 py-3 rounded-full font-black text-xs uppercase tracking-widest shadow-lg shadow-amber-500/20 active:scale-95 transition-all border border-amber-400/30 flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M12 4v16m8-8H4" />
                </svg>
                Project in AR Room
              </button>
            </ModelViewerElement>
          )}

          {/* Diagnostic status line */}
          <div className="absolute bottom-4 left-4 right-4 flex justify-between text-[8px] font-black text-gray-600 tracking-widest uppercase pointer-events-none z-20 font-mono">
            <span>GRID: X-302 // Y-194</span>
            <span>SPECIMEN: WELD-HELM-01</span>
          </div>
        </div>

        {/* Right: Technical diagnostics control panel */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div className="space-y-6">
            <div>
              <span className="text-amber-500 font-black tracking-widest uppercase text-xs">Technical Lab</span>
              <h3 className="text-3xl sm:text-4xl font-black text-white uppercase tracking-tighter mt-2 leading-none">
                3D CAD TESTING
              </h3>
              <p className="text-gray-400 font-medium text-sm mt-4 leading-relaxed">
                Inspect custom structural fabrications and weldments in complete 3D. 
                Drag to rotate, scroll to zoom, or project the component directly onto your workspace using Augmented Reality.
              </p>
            </div>

            {/* Diagnostics details grid */}
            <div className="border-t border-b border-white/10 py-6 space-y-4">
              <div className="flex justify-between items-center text-xs">
                <span className="text-gray-500 font-black uppercase tracking-wider">Specimen Code:</span>
                <span className="text-white font-mono font-bold uppercase">VW-WELD-01</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-gray-500 font-black uppercase tracking-wider">Material:</span>
                <span className="text-white font-bold uppercase">ANSI 1045 Carbon Steel</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-gray-500 font-black uppercase tracking-wider">Weld Class:</span>
                <span className="text-white font-bold uppercase">AWS D1.1 Heavy Duty</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-gray-500 font-black uppercase tracking-wider">Yield Limit:</span>
                <span className="text-emerald-500 font-bold uppercase">310 MPa (High Impact)</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-gray-500 font-black uppercase tracking-wider">Coating:</span>
                <span className="text-white font-bold uppercase">Zinc-Oxide Corrosion Primer</span>
              </div>
            </div>

            {/* Quick Tuning Actions */}
            <div className="space-y-3">
              <h4 className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">Diagnostic Actions</h4>
              
              <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={toggleRotation}
                  disabled={!isLoaded}
                  className={`py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest border transition-all duration-300 ${autoRotate ? 'bg-amber-500/10 border-amber-500 text-amber-500' : 'bg-white/5 border-white/10 text-gray-400 hover:text-white'}`}
                >
                  {autoRotate ? "Pause Rotation" : "Auto-Rotate"}
                </button>
                <button 
                  onClick={cycleExposure}
                  disabled={!isLoaded}
                  className="py-4 bg-white/5 border border-white/10 hover:border-amber-500/50 hover:bg-white/10 text-gray-400 hover:text-white rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all duration-300"
                >
                  Adjust Exposure
                </button>
              </div>
            </div>
          </div>

          {/* AR Core Instructions Banner */}
          <div className="mt-8 bg-amber-500/5 border border-amber-500/20 p-5 rounded-2xl flex items-start gap-4">
            <span className="text-2xl mt-0.5">📱</span>
            <div>
              <h5 className="text-xs font-black text-white uppercase tracking-wider mb-1">AR Compatibility</h5>
              <p className="text-[10px] text-gray-400 leading-relaxed font-medium">
                Supports Chrome ARCore (Android) and Safari Quick Look (iOS). Open this page on your smartphone to project this weldment model on your shop floor in real size!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
