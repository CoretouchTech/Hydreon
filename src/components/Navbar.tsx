import React from 'react';
import {
  Waves,
  Cpu,
  ShieldAlert,
  Radio,
  Sliders,
  Layers,
  HelpCircle,
  Lock,
  ShieldCheck,
  Activity,
  Compass,
  CalendarCheck,
  Mail
} from 'lucide-react';
import { AdminUser } from './AdminLogin';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  selectedRole: string;
  setSelectedRole: (role: string) => void;
  onOpenTutorial: () => void;
  onOpenContact: (mode: 'demo' | 'contact') => void;
  adminUser: AdminUser | null;
  onOpenAdminLogin: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  selectedRole,
  setSelectedRole,
  onOpenTutorial,
  onOpenContact,
  adminUser,
  onOpenAdminLogin
}) => {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
      {/* Top Enterprise ClimateTech Masthead */}
      <div className="bg-white px-4 py-1.5 text-xs text-slate-600 border-b border-slate-200 flex flex-wrap justify-between items-center gap-2">
        <div className="flex items-center gap-3 flex-wrap">
          <span className="font-bold text-cyan-700 flex items-center gap-1.5 tracking-wide">
            <span className="inline-block w-2 h-2 rounded-full bg-cyan-600 animate-pulse"></span>
            A CORETOUCH SOLUTION
          </span>
          <span className="text-slate-300 hidden sm:inline">|</span>
          <span className="text-slate-700 hidden sm:inline">
            Hydreon Flood Intelligence • Pan-India Multi-Basin &amp; Urban Digital Twin
          </span>
        </div>
        <div className="flex items-center gap-4 text-[11px]">
          <button
            onClick={() => onOpenContact('contact')}
            className="flex items-center gap-1 text-slate-600 hover:text-slate-950 transition-colors font-medium cursor-pointer"
          >
            <Mail className="w-3.5 h-3.5 text-cyan-700" />
            <span>Contact Coretouch</span>
          </button>
          <button
            onClick={onOpenTutorial}
            className="flex items-center gap-1 text-cyan-800 hover:text-slate-950 transition-colors font-medium cursor-pointer"
          >
            <HelpCircle className="w-3.5 h-3.5 text-cyan-700" />
            <span>Platform Architecture</span>
          </button>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap justify-between items-center gap-4">
        {/* Brand */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('home')}>
          <div className="p-2.5 bg-gradient-to-br from-[#071426] via-blue-900 to-cyan-700 rounded-xl shadow-md text-white flex items-center justify-center">
            <Waves className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-extrabold text-slate-900 tracking-tight flex items-center gap-1.5">
                Hydreon
              </h1>
              <span className="bg-cyan-50 text-cyan-900 text-[10px] font-bold px-2 py-0.5 rounded-full border border-cyan-200">
                A Coretouch Solution
              </span>
            </div>
            <p className="text-[11px] text-slate-500">
              AI-Powered Flood Intelligence, Simulation &amp; Early Warning Platform
            </p>
          </div>
        </div>

        {/* Role Selector (visible in workspace tabs or always accessible) */}
        <div className="hidden lg:flex items-center gap-1 bg-slate-100 p-1 rounded-lg border border-slate-200 text-xs shadow-inner">
          <span className="text-slate-500 px-2 font-medium">View:</span>
          <button
            onClick={() => setSelectedRole('SEOC')}
            className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${
              selectedRole === 'SEOC'
                ? 'bg-[#0a192f] text-white font-semibold shadow-sm'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white'
            }`}
          >
            Basin &amp; State Command
          </button>
          <button
            onClick={() => setSelectedRole('DEOC')}
            className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${
              selectedRole === 'DEOC'
                ? 'bg-[#0a192f] text-white font-semibold shadow-sm'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white'
            }`}
          >
            District &amp; Urban Ops
          </button>
          <button
            onClick={() => setSelectedRole('WRD')}
            className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${
              selectedRole === 'WRD'
                ? 'bg-[#0a192f] text-white font-semibold shadow-sm'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white'
            }`}
          >
            Infra &amp; Engineering
          </button>
        </div>

        {/* Actions: Request Demo + Portal Login */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => onOpenContact('demo')}
            className="flex items-center gap-1.5 bg-gradient-to-r from-cyan-600 to-blue-700 hover:from-cyan-500 hover:to-blue-600 text-white px-3.5 py-1.5 rounded-lg text-xs font-semibold shadow-sm transition-all cursor-pointer"
          >
            <CalendarCheck className="w-3.5 h-3.5" />
            <span>Request a Demo</span>
          </button>

          {adminUser ? (
            <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-300 px-3 py-1.5 rounded-lg text-xs shadow-sm">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <div className="text-left">
                <span className="text-emerald-950 font-semibold block leading-tight">{adminUser.name}</span>
                <span className="text-[10px] text-emerald-700 font-mono">{adminUser.role}</span>
              </div>
            </div>
          ) : (
            <button
              onClick={onOpenAdminLogin}
              className="flex items-center gap-1.5 bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 px-3 py-1.5 rounded-lg text-xs font-semibold shadow-sm transition-colors cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5 text-slate-600" />
              <span>Portal Login</span>
            </button>
          )}
        </div>
      </div>

      {/* Navigation Tabs */}
      <nav className="bg-white border-t border-slate-100 px-4 sm:px-6 lg:px-8" aria-label="Primary Navigation">
        <div className="max-w-7xl mx-auto flex space-x-1 sm:space-x-2 overflow-x-auto py-1 scrollbar-none">
          <button
            onClick={() => setActiveTab('home')}
            className={`flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-md whitespace-nowrap transition-all cursor-pointer ${
              activeTab === 'home'
                ? 'bg-cyan-50/80 text-slate-950 border-b-2 border-cyan-600 font-bold'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <Compass className="w-4 h-4 text-cyan-700" />
            <span>Platform Overview</span>
          </button>

          <button
            onClick={() => setActiveTab('executive')}
            className={`flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-md whitespace-nowrap transition-all cursor-pointer ${
              activeTab === 'executive'
                ? 'bg-blue-50/80 text-blue-950 border-b-2 border-blue-900 font-bold'
                : 'text-slate-600 hover:text-blue-900 hover:bg-slate-50'
            }`}
          >
            <Activity className="w-4 h-4 text-blue-800" />
            <span>Command Center</span>
          </button>

          <button
            onClick={() => setActiveTab('map')}
            className={`flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-md whitespace-nowrap transition-all cursor-pointer ${
              activeTab === 'map'
                ? 'bg-blue-50/80 text-blue-950 border-b-2 border-blue-900 font-bold'
                : 'text-slate-600 hover:text-blue-900 hover:bg-slate-50'
            }`}
          >
            <Layers className="w-4 h-4 text-blue-800" />
            <span>4D Digital Twin Map</span>
          </button>

          <button
            onClick={() => setActiveTab('simulation')}
            className={`flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-md whitespace-nowrap transition-all cursor-pointer ${
              activeTab === 'simulation'
                ? 'bg-blue-50/80 text-blue-950 border-b-2 border-blue-900 font-bold'
                : 'text-slate-600 hover:text-blue-900 hover:bg-slate-50'
            }`}
          >
            <Sliders className="w-4 h-4 text-blue-800" />
            <span>Scenario Simulation</span>
          </button>

          <button
            onClick={() => setActiveTab('embankments')}
            className={`flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-md whitespace-nowrap transition-all cursor-pointer ${
              activeTab === 'embankments'
                ? 'bg-blue-50/80 text-blue-950 border-b-2 border-blue-900 font-bold'
                : 'text-slate-600 hover:text-blue-900 hover:bg-slate-50'
            }`}
          >
            <ShieldAlert className="w-4 h-4 text-blue-800" />
            <span>Structural &amp; Dyke Sentinel</span>
          </button>

          <button
            onClick={() => setActiveTab('alerts')}
            className={`flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-md whitespace-nowrap transition-all cursor-pointer ${
              activeTab === 'alerts'
                ? 'bg-blue-50/80 text-blue-950 border-b-2 border-blue-900 font-bold'
                : 'text-slate-600 hover:text-blue-900 hover:bg-slate-50'
            }`}
          >
            <Radio className="w-4 h-4 text-blue-800" />
            <span>CAP Early Warning</span>
          </button>

          <button
            onClick={() => setActiveTab('admin')}
            className={`flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-md whitespace-nowrap transition-all cursor-pointer ${
              activeTab === 'admin'
                ? 'bg-blue-50/80 text-blue-950 border-b-2 border-blue-900 font-bold'
                : 'text-slate-600 hover:text-blue-900 hover:bg-slate-50'
            }`}
          >
            <Cpu className="w-4 h-4 text-blue-800" />
            <span>Platform Governance</span>
          </button>
        </div>
      </nav>
    </header>
  );
};
