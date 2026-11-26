import React from 'react';
import { Waves, ShieldCheck, Database, Satellite, ArrowUpRight } from 'lucide-react';

interface FooterProps {
  onOpenContact?: (mode: 'demo' | 'contact') => void;
  onNavigate?: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenContact, onNavigate }) => {
  return (
    <footer className="bg-white border-t border-slate-200 text-slate-600 text-xs py-10 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand Info */}
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="p-1.5 bg-gradient-to-br from-cyan-600 to-blue-700 rounded-lg text-white">
                <Waves className="w-4 h-4" />
              </div>
              <div>
                <span className="font-bold text-slate-900 text-sm block leading-tight">Hydreon</span>
                <span className="text-[10px] text-cyan-700 font-semibold">A Coretouch Solution</span>
              </div>
            </div>
            <p className="text-slate-600 text-[11px] leading-relaxed">
              AI-Powered Flood Intelligence, Hydrodynamic Simulation &amp; Early Warning Platform engineered for river basins, urban corridors, and critical infrastructure across India.
            </p>
            <div className="flex items-center gap-1.5 text-[10px] text-cyan-800 font-mono">
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-700" />
              <span>Enterprise ClimateTech • Cloud &amp; On-Premise</span>
            </div>
          </div>

          {/* Target Sectors */}
          <div>
            <h4 className="font-semibold text-slate-900 mb-2.5 text-xs uppercase tracking-wider">Built For</h4>
            <ul className="space-y-1.5 text-[11px] text-slate-600">
              <li>State Disaster Management Authorities</li>
              <li>Water Resources &amp; Irrigation Departments</li>
              <li>Municipal Corporations &amp; Smart Cities</li>
              <li>Infrastructure Developers &amp; Industrial Parks</li>
              <li>Climate-Risk &amp; Insurance Organisations</li>
            </ul>
          </div>

          {/* Data Infrastructure */}
          <div>
            <h4 className="font-semibold text-slate-900 mb-2.5 text-xs uppercase tracking-wider">Multi-Source Telemetry</h4>
            <ul className="space-y-1.5 text-[11px] text-slate-600">
              <li className="flex items-center gap-1.5">
                <Satellite className="w-3 h-3 text-cyan-700 shrink-0" />
                <span>Copernicus Sentinel-1 C-SAR &amp; ISRO Bhuvan</span>
              </li>
              <li className="flex items-center gap-1.5">
                <Database className="w-3 h-3 text-blue-700 shrink-0" />
                <span>Central Water Commission (CWC) Gauges</span>
              </li>
              <li className="flex items-center gap-1.5">
                <Database className="w-3 h-3 text-indigo-700 shrink-0" />
                <span>IMD WRF Precipitation &amp; Doppler Radar</span>
              </li>
              <li className="flex items-center gap-1.5">
                <Database className="w-3 h-3 text-emerald-700 shrink-0" />
                <span>High-Res LiDAR &amp; CartoDEM Terrain Meshes</span>
              </li>
            </ul>
          </div>

          {/* Provenance & Commercial CTA */}
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm space-y-3">
            <h4 className="font-semibold text-slate-900 text-xs flex items-center gap-1">
              <span>Three-Tier Data Provenance</span>
            </h4>
            <p className="text-[10px] text-slate-600 leading-normal">
              All spatial layers strictly segregate <span className="text-emerald-700 font-semibold">[OBSERVED]</span> satellite &amp; gauge truth, <span className="text-amber-700 font-semibold">[FORECAST]</span> weather models, and <span className="text-purple-700 font-semibold">[SIMULATED]</span> 2D hydrodynamic breach footprints.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {onOpenContact && (
                <button
                  onClick={() => onOpenContact('demo')}
                  className="inline-flex items-center gap-1 bg-cyan-600 hover:bg-cyan-500 text-white px-2.5 py-1.5 rounded-md text-[11px] font-semibold transition-colors cursor-pointer"
                >
                  <span>Request a Demo</span>
                  <ArrowUpRight className="w-3 h-3" />
                </button>
              )}
              {onNavigate && (
                <button
                  onClick={() => onNavigate('map')}
                  className="inline-flex items-center gap-1 bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 px-2.5 py-1.5 rounded-md text-[11px] font-medium transition-colors cursor-pointer"
                >
                  <span>Explore Platform</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-200 pt-5 flex flex-wrap justify-between items-center gap-3 text-[11px] text-slate-500">
          <div className="space-y-1">
            <div className="font-semibold text-slate-900 tracking-wide">
              Copyright © 2026 Coretouch Technologies Pvt Ltd. All rights reserved.
            </div>
            <div className="text-[10px] text-slate-500">
              Hydreon — AI-Powered Flood Intelligence, Simulation &amp; Early Warning Platform • A Coretouch Solution
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="font-mono text-[10px] text-slate-500">Multi-Region Cloud &amp; Sovereign Enclave Ready</span>
            <span className="text-slate-300">•</span>
            <span className="text-cyan-800 font-medium">DPDPA 2023 &amp; CAP v1.2 Compliant</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
