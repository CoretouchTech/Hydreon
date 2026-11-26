import React, { useState } from 'react';
import {
  Waves,
  Satellite,
  CloudRain,
  TrendingUp,
  Layers,
  Sliders,
  ShieldAlert,
  Radio,
  ArrowUpRight,
  CalendarCheck,
  Mail,
  Building2,
  Landmark,
  Factory,
  HardHat,
  Globe2,
  ShieldCheck,
  MapPin,
  Cpu,
  CheckCircle2,
  Activity
} from 'lucide-react';
import { ASSAM_RIVER_STATIONS, DISTRICT_SUMMARIES, CAP_ACTIVE_ALERTS } from '../data/assam_flood_data';

interface LandingPageProps {
  onExplorePlatform: (tab?: string) => void;
  onOpenContact: (mode: 'demo' | 'contact') => void;
}

interface BasinPreview {
  id: string;
  label: string;
  title: string;
  locations: string;
  metric1Label: string;
  metric1Value: string;
  metric2Label: string;
  metric2Value: string;
  metric3Label: string;
  metric3Value: string;
  swathLabel: string;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onExplorePlatform,
  onOpenContact
}) => {
  const criticalStations = ASSAM_RIVER_STATIONS.filter(
    (s) => s.status === 'ABOVE_DANGER_LEVEL'
  ).length;
  const totalSubmerged = DISTRICT_SUMMARIES.reduce(
    (acc, d) => acc + d.submergedAreaSqKm,
    0
  );

  const basinPreviews: BasinPreview[] = [
    {
      id: 'ganga',
      label: 'Ganga–Yamuna',
      title: 'Ganga–Yamuna River Basin',
      locations: 'Patna • Prayagraj • Varanasi • Delhi NCR',
      metric1Label: 'Active Gauges',
      metric1Value: '14 / 42',
      metric2Label: 'Mapped Flood',
      metric2Value: '1,240 km²',
      metric3Label: 'Active CAP',
      metric3Value: '5 Alerts',
      swathLabel: 'GANGA BASIN • SENTINEL-1 SAR'
    },
    {
      id: 'urban',
      label: 'Urban Metros',
      title: 'Urban Pluvial & Coastal Cities',
      locations: 'Mumbai • Chennai • Bengaluru • Kolkata',
      metric1Label: 'Ward Sensors',
      metric1Value: '9 / 28',
      metric2Label: 'Risk Hotspots',
      metric2Value: '84 km²',
      metric3Label: 'Traffic Advisories',
      metric3Value: '6 Active',
      swathLabel: 'URBAN PLUVIAL • DOPPLER + SAR'
    },
    {
      id: 'godavari',
      label: 'Godavari–Krishna',
      title: 'Godavari & Krishna Deltas',
      locations: 'Rajahmundry • Vijayawada • Nashik • Polavaram',
      metric1Label: 'Barrage Gates',
      metric1Value: '6 / 31',
      metric2Label: 'Delta Extent',
      metric2Value: '680 km²',
      metric3Label: 'Active CAP',
      metric3Value: '3 Alerts',
      swathLabel: 'PENINSULAR DELTA • C-SAR'
    },
    {
      id: 'infra',
      label: 'Infra Corridors',
      title: 'Linear Infrastructure & Industrial Zones',
      locations: 'Freight Corridors • Highways • Ports • SEZs',
      metric1Label: 'Assets Watched',
      metric1Value: '184 Sites',
      metric2Label: 'High-BHI Spans',
      metric2Value: '12 Spans',
      metric3Label: 'Ops Alerts',
      metric3Value: '4 Active',
      swathLabel: 'CORRIDOR RISK • 2D PINN MESH'
    },
    {
      id: 'brahmaputra',
      label: 'Brahmaputra',
      title: 'Brahmaputra Basin (Live Dataset)',
      locations: 'Guwahati • Dibrugarh • Majuli • Dhubri',
      metric1Label: 'Critical Gauges',
      metric1Value: `${criticalStations}/${ASSAM_RIVER_STATIONS.length}`,
      metric2Label: 'Mapped Flood',
      metric2Value: `${totalSubmerged.toFixed(0)} km²`,
      metric3Label: 'Active CAP',
      metric3Value: `${CAP_ACTIVE_ALERTS.length} Alerts`,
      swathLabel: 'BRAHMAPUTRA • LIVE SAMPLE'
    }
  ];

  const [selectedBasinId, setSelectedBasinId] = useState<string>('ganga');
  const activePreview =
    basinPreviews.find((b) => b.id === selectedBasinId) || basinPreviews[0];

  const capabilities = [
    {
      icon: Satellite,
      title: 'Satellite-Based Monitoring',
      desc: 'All-weather Copernicus Sentinel-1 C-SAR and optical imagery ingestion to detect surface water extent through dense monsoon cloud cover.',
      badge: 'SAR + Optical',
      color: 'text-cyan-700 bg-cyan-50 border-cyan-200',
      tab: 'map'
    },
    {
      icon: CloudRain,
      title: 'Rainfall & River-Level Intelligence',
      desc: 'Continuous fusion of IMD WRF high-resolution precipitation grids, Doppler radar, and automated river-gauge telemetry across basins.',
      badge: 'Real-Time Telemetry',
      color: 'text-blue-700 bg-blue-50 border-blue-200',
      tab: 'executive'
    },
    {
      icon: TrendingUp,
      title: 'AI Flood Prediction',
      desc: '24h–72h river stage and discharge forecasting combining hydrological routing with Physics-Informed Neural Networks (PINN).',
      badge: '24h–72h Lead Time',
      color: 'text-indigo-700 bg-indigo-50 border-indigo-200',
      tab: 'executive'
    },
    {
      icon: Layers,
      title: '4D Inundation Mapping',
      desc: 'High-resolution depth, velocity, and duration rasters overlaid on DEM terrain meshes with strict [OBSERVED], [FORECAST], and [SIMULATED] provenance.',
      badge: '4D Digital Twin',
      color: 'text-emerald-700 bg-emerald-50 border-emerald-200',
      tab: 'map'
    },
    {
      icon: Sliders,
      title: 'Scenario Simulation',
      desc: 'Interactive What-If Sandbox to model dam spillway releases, extreme cloudbursts, and embankment breaches in under 39 seconds.',
      badge: '< 39s PINN Engine',
      color: 'text-purple-700 bg-purple-50 border-purple-200',
      tab: 'simulation'
    },
    {
      icon: ShieldAlert,
      title: 'Risk Assessment & Structural Sentinel',
      desc: 'Automated Breach Hazard Index (BHI) scoring for embankments, floodwalls, bridges, and linear corridors using hydraulic head and soil saturation.',
      badge: 'Asset & Dyke Risk',
      color: 'text-rose-700 bg-rose-50 border-rose-200',
      tab: 'embankments'
    },
    {
      icon: Radio,
      title: 'Multilingual Early Warning',
      desc: 'OASIS CAP v1.2 compliant alert generation and automated dissemination across SMS, Cell Broadcast, WhatsApp, and siren networks.',
      badge: 'CAP v1.2 Ready',
      color: 'text-amber-700 bg-amber-50 border-amber-200',
      tab: 'alerts'
    }
  ];

  const targetCustomers = [
    {
      icon: ShieldCheck,
      title: 'State Disaster Management Authorities',
      desc: 'Unified SEOC & DEOC situational awareness, relief camp optimization, and CAP-compliant public alerting across entire states.'
    },
    {
      icon: Landmark,
      title: 'Government Water & Irrigation Departments',
      desc: 'Basin-wide river telemetry, reservoir inflow forecasting, and predictive embankment integrity monitoring.'
    },
    {
      icon: Building2,
      title: 'Municipalities & Smart Cities',
      desc: 'Urban pluvial & riverine flood modeling, stormwater drainage stress testing, and ward-level inundation alerts.'
    },
    {
      icon: HardHat,
      title: 'Infrastructure Developers',
      desc: 'Flood-resilient corridor planning and operational risk monitoring for highways, railways, bridges, airports, and ports.'
    },
    {
      icon: Factory,
      title: 'Industrial Establishments & SEZs',
      desc: 'Site-specific inundation early warning, supply-chain disruption alerts, and asset protection for manufacturing & energy plants.'
    },
    {
      icon: Globe2,
      title: 'Climate-Risk & Insurance Organisations',
      desc: 'Parametric flood triggers, probabilistic catastrophe modeling, and rapid post-event satellite damage verification.'
    }
  ];

  const useCases = [
    {
      region: 'Indo-Gangetic & Himalayan Basins',
      examples: 'Ganga • Yamuna • Kosi • Gandak • Brahmaputra',
      summary: 'Multi-state river basin digital twins integrating upstream snowmelt, reservoir releases, tributary confluences, and floodplain inundation.'
    },
    {
      region: 'Peninsular & Coastal Deltas',
      examples: 'Godavari • Krishna • Mahanadi • Kaveri • Narmada',
      summary: 'Cyclone-induced storm surge + riverine backwater modeling, barrage outflow forecasting, and deltaic agriculture protection.'
    },
    {
      region: 'Flood-Prone Districts Across India',
      examples: 'Bihar • UP • Odisha • West Bengal • Assam • Kerala',
      summary: 'District- and panchayat-level exposure analytics, evacuation routing, relief camp capacity tracking, and localized CAP warnings.'
    },
    {
      region: 'Urban Metros & Smart Cities',
      examples: 'Mumbai • Chennai • Bengaluru • Kolkata • Hyderabad',
      summary: 'High-intensity cloudburst runoff simulation, stormwater drain stress testing, and real-time underpass/arterial road flood advisories.'
    },
    {
      region: 'Linear Infrastructure Projects',
      examples: 'National Highways • Rail Corridors • Bridges • Metros',
      summary: 'Alignment flood-risk screening, embankment scour & BHI scoring, and 24h–48h operational safety alerts for transport networks.'
    },
    {
      region: 'Industrial Estates, Ports & Energy',
      examples: 'SEZs • Power Substations • Refineries • Coastal Terminals',
      summary: 'Site-level inundation depth forecasting, supply-chain continuity planning, and parametric climate-risk protection for high-value assets.'
    }
  ];

  return (
    <div className="space-y-12 pb-8 bg-white">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden rounded-2xl bg-white text-slate-900 border border-slate-200 shadow-sm">
        {/* Subtle dot grid background */}
        <div
          className="absolute inset-0 opacity-40 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, rgba(148, 163, 184, 0.35) 1px, transparent 0)',
            backgroundSize: '28px 28px'
          }}
        />

        <div className="relative z-10 p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Hero Copy */}
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-50 border border-cyan-200 text-cyan-800 text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-cyan-600 animate-pulse" />
              <span>A Coretouch Solution • Pan-India ClimateTech Platform</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold tracking-tight leading-[1.15] text-slate-950">
              Hydreon — AI-Powered Flood Intelligence, Simulation &amp; Early Warning Platform
            </h1>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
              Engineered for river basins, flood-prone districts, urban areas, and critical infrastructure projects across India. Hydreon unifies multi-satellite SAR imagery, hydrological telemetry, and physics-informed 2D AI simulation into one operational 4D Digital Twin.
            </p>

            {/* Commercial CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                onClick={() => onOpenContact('demo')}
                className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-600 to-blue-700 hover:from-cyan-500 hover:to-blue-600 text-white px-5 py-3 rounded-xl text-xs sm:text-sm font-bold shadow-md transition-all cursor-pointer"
              >
                <CalendarCheck className="w-4 h-4" />
                <span>Request a Demo</span>
              </button>

              <button
                onClick={() => onExplorePlatform('executive')}
                className="inline-flex items-center gap-2 bg-[#0a192f] hover:bg-slate-800 text-white px-5 py-3 rounded-xl text-xs sm:text-sm font-bold shadow-md transition-all cursor-pointer"
              >
                <span>Explore Platform</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => onOpenContact('contact')}
                className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer shadow-sm"
              >
                <Mail className="w-4 h-4 text-cyan-700" />
                <span>Contact Coretouch</span>
              </button>
            </div>

            {/* Trust / Architecture highlights */}
            <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] text-slate-600 font-medium">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-cyan-700" />
                All Indian River Basins &amp; Urban Metros
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-cyan-700" />
                &lt; 39s 2D PINN Simulation
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-cyan-700" />
                OASIS CAP v1.2 Alerting
              </span>
            </div>
          </div>

          {/* Right Live-Looking Platform Preview */}
          <div className="lg:col-span-5">
            <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-lg space-y-3">
              {/* Preview Header */}
              <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-cyan-700" />
                  <span className="text-xs font-bold text-slate-900">Pan-India Digital Twin Preview</span>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 font-mono text-[10px] font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  SAR + Telemetry Active
                </span>
              </div>

              {/* Interactive Basin / Sector Switcher */}
              <div className="flex flex-wrap gap-1">
                {basinPreviews.map((b) => (
                  <button
                    key={b.id}
                    onClick={() => setSelectedBasinId(b.id)}
                    className={`px-2 py-1 rounded-md text-[10px] font-semibold border transition-all cursor-pointer ${
                      selectedBasinId === b.id
                        ? 'bg-[#0a192f] text-white border-[#0a192f]'
                        : 'bg-white text-slate-600 border-slate-200 hover:border-cyan-400 hover:text-slate-900'
                    }`}
                  >
                    {b.label}
                  </button>
                ))}
              </div>

              {/* Active Workspace Tag */}
              <div className="flex items-center justify-between text-[11px] bg-white px-3 py-1.5 rounded-lg border border-slate-200 gap-2">
                <div className="min-w-0">
                  <div className="text-slate-900 font-bold flex items-center gap-1 truncate">
                    <MapPin className="w-3.5 h-3.5 text-cyan-700 shrink-0" />
                    <span className="truncate">{activePreview.title}</span>
                  </div>
                  <div className="text-[10px] text-slate-500 truncate pl-4">
                    {activePreview.locations}
                  </div>
                </div>
                <button
                  onClick={() => onExplorePlatform('map')}
                  className="text-cyan-700 hover:text-cyan-900 font-semibold cursor-pointer shrink-0"
                >
                  Open 4D Map →
                </button>
              </div>

              {/* Stylized Satellite & Flood Map Visual */}
              <div className="relative rounded-xl overflow-hidden bg-white border border-slate-200 p-3">
                <svg
                  viewBox="0 0 360 145"
                  className="w-full h-32"
                  role="img"
                  aria-label="Satellite flood inundation and river telemetry preview"
                >
                  <defs>
                    <linearGradient id="riverGrad" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#0284c7" stopOpacity="0.9" />
                      <stop offset="50%" stopColor="#0ea5e9" stopOpacity="0.95" />
                      <stop offset="100%" stopColor="#0369a1" stopOpacity="0.9" />
                    </linearGradient>
                    <radialGradient id="floodZone" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.45" />
                      <stop offset="60%" stopColor="#f59e0b" stopOpacity="0.22" />
                      <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0" />
                    </radialGradient>
                  </defs>

                  {/* Terrain contour grid */}
                  <g stroke="#e2e8f0" strokeWidth="0.75">
                    <line x1="0" y1="28" x2="360" y2="28" />
                    <line x1="0" y1="56" x2="360" y2="56" />
                    <line x1="0" y1="84" x2="360" y2="84" />
                    <line x1="0" y1="112" x2="360" y2="112" />
                    <line x1="60" y1="0" x2="60" y2="145" />
                    <line x1="120" y1="0" x2="120" y2="145" />
                    <line x1="180" y1="0" x2="180" y2="145" />
                    <line x1="240" y1="0" x2="240" y2="145" />
                    <line x1="300" y1="0" x2="300" y2="145" />
                  </g>

                  {/* Flood inundation hotspot */}
                  <ellipse cx="195" cy="74" rx="68" ry="32" fill="url(#floodZone)" />
                  <ellipse cx="105" cy="92" rx="42" ry="20" fill="url(#floodZone)" />

                  {/* Main river channel */}
                  <path
                    d="M 0 108 Q 70 100, 120 84 T 230 70 T 360 48"
                    fill="none"
                    stroke="url(#riverGrad)"
                    strokeWidth="9"
                    strokeLinecap="round"
                  />
                  {/* Tributary */}
                  <path
                    d="M 150 14 Q 170 44, 195 72"
                    fill="none"
                    stroke="#0ea5e9"
                    strokeWidth="3.5"
                    strokeOpacity="0.8"
                    strokeLinecap="round"
                  />

                  {/* SAR Swath overlay box */}
                  <rect
                    x="110"
                    y="18"
                    width="165"
                    height="96"
                    fill="none"
                    stroke="#0891b2"
                    strokeWidth="1.25"
                    strokeDasharray="4 3"
                  />
                  <text x="116" y="31" fill="#0e7490" fontSize="8" fontFamily="monospace" fontWeight="bold">
                    {activePreview.swathLabel}
                  </text>

                  {/* Telemetry Nodes */}
                  <circle cx="118" cy="84" r="4.5" fill="#10b981" stroke="#ffffff" strokeWidth="1.5" />
                  <circle cx="195" cy="72" r="5.5" fill="#f43f5e" stroke="#ffffff" strokeWidth="1.5" />
                  <circle cx="282" cy="60" r="4.5" fill="#f59e0b" stroke="#ffffff" strokeWidth="1.5" />
                </svg>

                {/* Provenance pills */}
                <div className="flex flex-wrap gap-1.5 mt-2 text-[10px] font-mono">
                  <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200 font-semibold">
                    [OBSERVED] 96% CI
                  </span>
                  <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200 font-semibold">
                    [FORECAST] 24h–48h
                  </span>
                  <span className="px-2 py-0.5 rounded bg-purple-50 text-purple-800 border border-purple-200 font-semibold">
                    [SIMULATED] 2D PINN
                  </span>
                </div>
              </div>

              {/* Live Metrics Row */}
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="bg-white border border-slate-200 rounded-lg p-2">
                  <div className="text-[10px] text-slate-500">{activePreview.metric1Label}</div>
                  <div className="text-sm font-bold text-rose-600 font-mono">
                    {activePreview.metric1Value}
                  </div>
                </div>
                <div className="bg-white border border-slate-200 rounded-lg p-2">
                  <div className="text-[10px] text-slate-500">{activePreview.metric2Label}</div>
                  <div className="text-sm font-bold text-cyan-700 font-mono">
                    {activePreview.metric2Value}
                  </div>
                </div>
                <div className="bg-white border border-slate-200 rounded-lg p-2">
                  <div className="text-[10px] text-slate-500">{activePreview.metric3Label}</div>
                  <div className="text-sm font-bold text-amber-700 font-mono">
                    {activePreview.metric3Value}
                  </div>
                </div>
              </div>

              {/* Quick Module Launchers */}
              <div className="grid grid-cols-2 gap-2 pt-0.5">
                <button
                  onClick={() => onExplorePlatform('simulation')}
                  className="bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 rounded-lg py-2 px-3 text-[11px] font-semibold flex items-center justify-between transition-colors cursor-pointer"
                >
                  <span>Run What-If Sim</span>
                  <Sliders className="w-3.5 h-3.5 text-purple-600" />
                </button>
                <button
                  onClick={() => onExplorePlatform('embankments')}
                  className="bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 rounded-lg py-2 px-3 text-[11px] font-semibold flex items-center justify-between transition-colors cursor-pointer"
                >
                  <span>Asset &amp; Dyke Risk</span>
                  <ShieldAlert className="w-3.5 h-3.5 text-rose-600" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CORE CAPABILITIES */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-700">
              End-to-End Flood Intelligence Stack
            </span>
            <h2 className="text-2xl font-extrabold text-slate-900 mt-1">
              Core Platform Capabilities
            </h2>
          </div>
          <button
            onClick={() => onExplorePlatform('executive')}
            className="text-xs font-semibold text-cyan-800 hover:text-cyan-950 inline-flex items-center gap-1 cursor-pointer"
          >
            <span>Launch Interactive Command Center</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {capabilities.map((cap) => {
            const Icon = cap.icon;
            return (
              <div
                key={cap.title}
                onClick={() => onExplorePlatform(cap.tab)}
                className="bg-white border border-slate-200 hover:border-cyan-300 rounded-xl p-5 shadow-sm hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className={`p-2 rounded-lg border ${cap.color}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-white text-slate-600 border border-slate-200">
                      {cap.badge}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-cyan-800 transition-colors">
                    {cap.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed mt-1.5">
                    {cap.desc}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-semibold text-cyan-700">
                  <span>Inspect live module</span>
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* PAN-INDIA APPLICABILITY & USE CASES */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
        <div className="max-w-3xl">
          <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-700">
            Geographically Neutral Architecture
          </span>
          <h2 className="text-2xl font-extrabold text-slate-900 mt-1">
            Built for Diverse River Basins, Flood-Prone Districts, Cities &amp; Infrastructure Across India
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
            Hydreon’s terrain-agnostic hydrodynamic engine and modular telemetry connectors deploy rapidly across any Indian watershed—from the Ganga–Yamuna plains and peninsular deltas to coastal metros, industrial corridors, and North-Eastern basins.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {useCases.map((uc) => (
            <div
              key={uc.region}
              className="bg-white border border-slate-200 rounded-xl p-4 space-y-2 shadow-sm"
            >
              <div className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                <Waves className="w-4 h-4 text-cyan-700 shrink-0" />
                <span>{uc.region}</span>
              </div>
              <div className="text-[10px] font-mono font-semibold text-cyan-800 bg-cyan-50 border border-cyan-200 px-2 py-1 rounded">
                {uc.examples}
              </div>
              <p className="text-[11px] text-slate-600 leading-relaxed">{uc.summary}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TARGET CUSTOMERS */}
      <section className="space-y-5">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-700">
            Who Uses Hydreon
          </span>
          <h2 className="text-2xl font-extrabold text-slate-900 mt-1">
            Designed for Public Authorities &amp; Enterprise Risk Teams
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {targetCustomers.map((cust) => {
            const Icon = cust.icon;
            return (
              <div
                key={cust.title}
                className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex items-start gap-3.5"
              >
                <div className="p-2.5 bg-cyan-50 text-cyan-800 rounded-xl border border-cyan-200 shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">{cust.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed mt-1">{cust.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* BOTTOM COMMERCIAL CTA */}
      <section className="bg-white rounded-2xl p-6 sm:p-8 text-slate-900 border border-slate-200 shadow-sm flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-cyan-800">
            <Cpu className="w-3.5 h-3.5" />
            <span>A Coretouch Solution • Cloud, Hybrid &amp; Sovereign Enclave Deployment</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-950">
            Deploy Hydreon for Your Basin, Municipality, or Asset Portfolio
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Schedule a technical walkthrough with Coretouch’s ClimateTech engineering team or explore the live interactive 4D Digital Twin right in your browser.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            onClick={() => onOpenContact('demo')}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-600 to-blue-700 hover:from-cyan-500 hover:to-blue-600 text-white px-5 py-2.5 rounded-xl text-xs font-bold shadow-md transition-colors cursor-pointer"
          >
            <CalendarCheck className="w-4 h-4" />
            <span>Request a Demo</span>
          </button>
          <button
            onClick={() => onExplorePlatform('map')}
            className="inline-flex items-center gap-2 bg-[#0a192f] hover:bg-slate-800 text-white px-4 py-2.5 rounded-xl text-xs font-bold transition-colors cursor-pointer"
          >
            <span>Explore Platform</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => onOpenContact('contact')}
            className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer"
          >
            <Mail className="w-4 h-4 text-cyan-700" />
            <span>Contact Coretouch</span>
          </button>
        </div>
      </section>
    </div>
  );
};
