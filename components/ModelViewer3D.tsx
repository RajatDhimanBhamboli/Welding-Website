"use client";

import { useEffect, useState, useRef } from "react";

export default function ModelViewer3D() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const [exposure, setExposure] = useState("1.0");
  const modelRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    import("@google/model-viewer")
      .then(() => setIsLoaded(true))
      .catch((err) => console.error("Failed to load 3D model-viewer script:", err));
  }, []);

  const toggleRotation = () => setAutoRotate(!autoRotate);
  const cycleExposure = () => {
    const next = exposure === "1.0" ? "1.5" : exposure === "1.5" ? "0.6" : "1.0";
    setExposure(next);
  };

  const ModelViewerElement = "model-viewer" as React.ElementType;

  return (
    <div className="w-full rounded-2xl sm:rounded-3xl p-4 sm:p-10 border border-border bg-steel text-steel-foreground shadow-xl relative overflow-hidden steel-grid">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 relative z-10">
        <div className="lg:col-span-7 flex flex-col items-center justify-center relative min-h-[280px] sm:min-h-[450px] bg-steel-2 rounded-2xl border border-white/10 overflow-hidden shadow-inner">
          <div className="absolute top-3 left-3 sm:top-4 sm:left-4 flex items-center gap-2 pointer-events-none z-20">
            <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 bg-whatsapp rounded-full animate-ping shrink-0" />
            <span className="text-[9px] sm:text-[10px] font-bold text-emerald-300 tracking-[0.14em] sm:tracking-[0.2em] uppercase">SYSTEM ONLINE // PBR ACTIVE</span>
          </div>

          <div className="hidden min-[440px]:block absolute top-3 right-3 sm:top-4 sm:right-4 text-[10px] font-mono font-bold text-slate-400 pointer-events-none z-20">
            EXP: {exposure} {"//"} CAM: AUTO_LOCK
          </div>

          {!isLoaded ? (
            <div className="flex flex-col items-center gap-4 text-center z-10">
              <div className="w-12 h-12 border-4 border-fire border-t-transparent rounded-full animate-spin" />
              <p className="text-xs text-slate-300 font-bold uppercase tracking-widest animate-pulse">Initializing 3D Engine...</p>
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
              className="w-full h-[260px] sm:h-[420px] z-10 cursor-grab active:cursor-grabbing bg-transparent"
            >
              <button
                slot="ar-button"
                className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-fire hover:bg-fire-dark text-white px-6 py-3 rounded-full font-bold text-xs uppercase tracking-widest shadow-fire active:scale-95 transition-all flex items-center gap-2"
              >
                Project in AR Room
              </button>
            </ModelViewerElement>
          )}
        </div>

        <div className="lg:col-span-5 flex flex-col justify-between">
          <div className="space-y-6">
            <div>
              <span className="text-fire-glow font-bold tracking-widest uppercase text-xs">Technical Lab</span>
              <h3 className="font-display text-3xl sm:text-4xl font-bold text-white uppercase mt-2 leading-none">
                3D CAD TESTING
              </h3>
              <p className="text-slate-300 text-sm mt-3 leading-relaxed">
                Inspect structural fabrications and weldments in interactive 3D. Drag to rotate or zoom.
              </p>
            </div>

            <div className="border-y border-white/10 py-5 space-y-3 text-xs">
              <div className="flex justify-between"><span className="text-slate-400 uppercase font-bold">Specimen Code:</span><span className="text-white font-mono font-bold">VW-WELD-01</span></div>
              <div className="flex justify-between"><span className="text-slate-400 uppercase font-bold">Material:</span><span className="text-white font-bold">ANSI 1045 Carbon Steel</span></div>
              <div className="flex justify-between"><span className="text-slate-400 uppercase font-bold">Weld Class:</span><span className="text-white font-bold">AWS D1.1 Heavy Duty</span></div>
              <div className="flex justify-between"><span className="text-slate-400 uppercase font-bold">Yield Limit:</span><span className="text-emerald-300 font-bold">310 MPa</span></div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={toggleRotation}
                disabled={!isLoaded}
                className={`py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider border transition-all cursor-pointer ${
                  autoRotate ? "bg-fire text-white border-fire" : "bg-white/5 border-white/15 text-slate-300 hover:text-white"
                }`}
              >
                {autoRotate ? "Pause Rotation" : "Auto-Rotate"}
              </button>
              <button
                onClick={cycleExposure}
                disabled={!isLoaded}
                className="py-3.5 bg-white/5 border border-white/15 hover:bg-white/10 text-slate-200 rounded-xl font-bold text-xs uppercase tracking-wider transition-all cursor-pointer"
              >
                Adjust Exposure
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
