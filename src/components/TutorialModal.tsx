import React from 'react';
import {
  Layers,
  Sliders,
  ShieldAlert,
  Radio,
  Waves
} from 'lucide-react';

interface TutorialModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TutorialModal: React.FC<TutorialModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tutorial-modal-title"
    >
      <div className="bg-white border border-slate-200 rounded-2xl max-w-3xl w-full p-6 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto text-slate-900">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-cyan-50 text-cyan-900 rounded-xl border border-cyan-200">
              <Waves className="w-5 h-5 text-cyan-700" />
            </div>
            <div>
              <h3 id="tutorial-modal-title" className="text-base font-bold text-slate-900">
                Hydreon • Platform Architecture &amp; Capabilities Guide
              </h3>
              <span className="text-xs text-cyan-800 font-mono font-medium">
                A Coretouch Solution • AI-Powered Flood Intelligence, Simulation &amp; Early Warning
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close guide"
            className="text-slate-400 hover:text-slate-700 text-xl font-bold cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Overview Statement */}
        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs text-slate-700 leading-relaxed space-y-2">
          <div className="font-bold text-slate-900 text-sm">
            Unified Flood Intelligence Across India’s River Basins, Cities &amp; Infrastructure:
          </div>
          <p>
            Fragmented data streams—satellite rasters, river gauges, weather models, and field reports—often operate in disjointed silos. <b>Hydreon</b> unifies these inputs into a cloud-native 4D Digital Twin, fusing all-weather satellite radar with physics-based 2D shallow water simulation for disaster authorities, municipalities, and infrastructure operators across India.
          </p>
        </div>

        {/* 4 Core Pillars */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
            Key Architectural Pillars &amp; Live Capabilities
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div className="bg-slate-50 p-3.5 rounded-lg border border-slate-200 space-y-1.5">
              <div className="font-bold text-blue-950 flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-blue-800" />
                <span>1. Three-Tier Data Provenance Segregation</span>
              </div>
              <p className="text-[11px] text-slate-600 leading-relaxed">
                Strictly distinguishes <b>[OBSERVED]</b> ground truth (Sentinel-1 SAR, CWC gauges), <b>[FORECAST]</b> weather grids (IMD WRF 3km), and <b>[SIMULATED]</b> hydrodynamic wavefronts with explicit confidence intervals.
              </p>
            </div>

            <div className="bg-slate-50 p-3.5 rounded-lg border border-slate-200 space-y-1.5">
              <div className="font-bold text-purple-950 flex items-center gap-1.5">
                <Sliders className="w-4 h-4 text-purple-700" />
                <span>2. 2D Hydrodynamic PINN Sandbox</span>
              </div>
              <p className="text-[11px] text-slate-600 leading-relaxed">
                Couples 2D Saint-Venant shallow water equations with Physics-Informed Neural Networks (PINN). Reduces 48h basin simulation runtimes from 4+ hours to <b>&lt; 39 seconds</b> for rapid scenario planning.
              </p>
            </div>

            <div className="bg-slate-50 p-3.5 rounded-lg border border-slate-200 space-y-1.5">
              <div className="font-bold text-rose-950 flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4 text-rose-600" />
                <span>3. Structural &amp; Embankment Breach Sentinel (BHI)</span>
              </div>
              <p className="text-[11px] text-slate-600 leading-relaxed">
                Monitors critical dykes, floodwalls, and linear assets. Fuses real-time hydraulic head differentials, radar soil moisture, and historical breach loci into an actionable Breach Hazard Index (0–100).
              </p>
            </div>

            <div className="bg-slate-50 p-3.5 rounded-lg border border-slate-200 space-y-1.5">
              <div className="font-bold text-emerald-950 flex items-center gap-1.5">
                <Radio className="w-4 h-4 text-emerald-600" />
                <span>4. CAP Multi-Channel Multilingual Early Warning</span>
              </div>
              <p className="text-[11px] text-slate-600 leading-relaxed">
                OASIS CAP v1.2 compliant engine. Dispatches localized warnings in <b>English and regional Indian languages</b> via Cell Broadcast, bulk SMS, and WhatsApp bots with 12–36 hours of actionable lead time.
              </p>
            </div>
          </div>
        </div>

        {/* Close Button */}
        <div className="pt-2 flex justify-end">
          <button
            onClick={onClose}
            className="bg-[#0a192f] hover:bg-slate-800 text-white px-5 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer shadow-md"
          >
            Explore Hydreon Platform
          </button>
        </div>
      </div>
    </div>
  );
};
