import React, { useEffect } from 'react';
import {
  Layers,
  Sliders,
  ShieldAlert,
  Radio,
  Waves,
  BookOpen,
  Activity,
  Cpu,
  Compass,
  X
} from 'lucide-react';

interface TutorialModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TutorialModal: React.FC<TutorialModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const steps = [
    {
      icon: Compass,
      title: '1. Platform Overview',
      desc: 'Explore Hydreon’s Pan-India capabilities and use the interactive basin switcher (Ganga–Yamuna, Urban Metros, Godavari–Krishna, Infra Corridors, Brahmaputra) in the live preview.'
    },
    {
      icon: Activity,
      title: '2. Command Center',
      desc: 'Monitor river-gauge telemetry, submerged area KPIs, district/urban exposure, and active CAP bulletins. Switch View personas in the header to tailor your workspace.'
    },
    {
      icon: Layers,
      title: '3. 4D Digital Twin Map',
      desc: 'Inspect interactive Sentinel-1 C-SAR inundation layers, river gauges, and dyke markers. Filter spatial layers by [OBSERVED], [FORECAST], and [SIMULATED] provenance.'
    },
    {
      icon: Sliders,
      title: '4. Scenario Simulation',
      desc: 'Configure rainfall intensity, upstream dam spillway releases, and embankment breach triggers in the What-If Sandbox to run sub-minute 2D PINN flood simulations.'
    },
    {
      icon: ShieldAlert,
      title: '5. Structural & Dyke Sentinel',
      desc: 'Track Breach Hazard Index (BHI) scores, hydraulic head differentials, and priority inspection alerts for embankments, floodwalls, and linear infrastructure.'
    },
    {
      icon: Radio,
      title: '6. CAP Early Warning',
      desc: 'Compose, preview, and dispatch OASIS CAP v1.2 multilingual alerts across SMS, Cell Broadcast, WhatsApp, and siren networks with 12–36h lead time.'
    },
    {
      icon: Cpu,
      title: '7. Platform Governance',
      desc: 'Sign in via Portal Login (admin@coretouch.in / hydreon2026) to tune hydrodynamic Manning’s roughness, adjust BHI thresholds, and export SHA-256 audit logs.'
    }
  ];

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="user-guidance-title"
    >
      <div className="bg-white border border-slate-200 rounded-2xl max-w-3xl w-full p-6 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto text-slate-900">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-cyan-50 text-cyan-800 rounded-xl border border-cyan-200">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h3 id="user-guidance-title" className="text-base font-bold text-slate-900">
                Hydreon • User Guidance &amp; Platform Overview
              </h3>
              <span className="text-xs text-cyan-800 font-medium">
                A Coretouch Solution • What Hydreon Does &amp; How to Use It
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close user guidance"
            className="p-1 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* What Hydreon Does */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 text-xs text-slate-700 leading-relaxed space-y-2">
          <div className="font-bold text-slate-900 text-sm flex items-center gap-2">
            <Waves className="w-4 h-4 text-cyan-700" />
            <span>What Hydreon Does</span>
          </div>
          <p>
            <b>Hydreon</b> is an AI-powered flood intelligence, 2D hydrodynamic simulation, and early warning platform engineered for river basins, flood-prone districts, urban areas, and critical infrastructure across India. It unifies all-weather satellite radar (Sentinel-1 C-SAR), IMD rainfall grids, and CWC river-gauge telemetry into a single 4D Digital Twin—enabling disaster authorities, municipalities, and enterprise operators to predict inundation, test "what-if" breach scenarios in under 39 seconds, assess structural asset risk, and dispatch CAP-compliant early warnings.
          </p>
        </div>

        {/* How to Use the Application */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
            How to Use the Application
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.title}
                  className="bg-white p-3.5 rounded-xl border border-slate-200 space-y-1.5"
                >
                  <div className="font-bold text-slate-900 flex items-center gap-1.5">
                    <Icon className="w-4 h-4 text-cyan-700 shrink-0" />
                    <span>{step.title}</span>
                  </div>
                  <p className="text-[11px] text-slate-600 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Close Button */}
        <div className="pt-2 flex justify-end">
          <button
            onClick={onClose}
            className="bg-[#0a192f] hover:bg-slate-800 text-white px-5 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer shadow-sm"
          >
            Got It, Explore Hydreon
          </button>
        </div>
      </div>
    </div>
  );
};
