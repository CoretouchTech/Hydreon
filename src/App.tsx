import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { LandingPage } from './components/LandingPage';
import { ExecutiveCommand } from './components/ExecutiveCommand';
import { DigitalTwinMap } from './components/DigitalTwinMap';
import { ScenarioSimulation } from './components/ScenarioSimulation';
import { EmbankmentSentinel } from './components/EmbankmentSentinel';
import { EarlyWarningConsole } from './components/EarlyWarningConsole';
import { AdminConsole } from './components/AdminConsole';
import { AdminLogin, AdminUser } from './components/AdminLogin';
import { TutorialModal } from './components/TutorialModal';
import { ContactModal } from './components/ContactModal';
import { ShieldCheck } from 'lucide-react';

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [selectedRole, setSelectedRole] = useState<string>('SEOC');
  const [isTutorialOpen, setIsTutorialOpen] = useState<boolean>(false);
  const [isAdminLoginOpen, setIsAdminLoginOpen] = useState<boolean>(false);
  const [adminUser, setAdminUser] = useState<AdminUser | null>(null);
  const [contactModal, setContactModal] = useState<{
    isOpen: boolean;
    mode: 'demo' | 'contact';
  }>({ isOpen: false, mode: 'demo' });

  // Restore previous admin session if exists
  useEffect(() => {
    const saved = localStorage.getItem('hydreon_admin_session');
    if (saved) {
      try {
        setAdminUser(JSON.parse(saved));
      } catch (e) {
        localStorage.removeItem('hydreon_admin_session');
      }
    }
  }, []);

  const handleLoginSuccess = (user: AdminUser) => {
    setAdminUser(user);
    localStorage.setItem('hydreon_admin_session', JSON.stringify(user));
    setActiveTab('admin');
  };

  const handleLogout = () => {
    setAdminUser(null);
    localStorage.removeItem('hydreon_admin_session');
    setActiveTab('executive');
  };

  const handleRoleChange = (role: string) => {
    setSelectedRole(role);
    if (role === 'SEOC') {
      setActiveTab('executive');
    } else if (role === 'DEOC') {
      setActiveTab('map');
    } else if (role === 'WRD') {
      setActiveTab('embankments');
    }
  };

  const openContact = (mode: 'demo' | 'contact') => {
    setContactModal({ isOpen: true, mode });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800 font-sans">
      {/* Top Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        selectedRole={selectedRole}
        setSelectedRole={handleRoleChange}
        onOpenTutorial={() => setIsTutorialOpen(true)}
        onOpenContact={openContact}
        adminUser={adminUser}
        onOpenAdminLogin={() => setIsAdminLoginOpen(true)}
      />

      {/* Workspace Context Banner (shown on live operational tabs) */}
      {activeTab !== 'home' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-4 flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span>Active Workspace:</span>
            <span className="font-bold text-slate-900 bg-white px-2.5 py-1 rounded-md border border-slate-200 shadow-sm flex items-center gap-1.5">
              {activeTab === 'admin' ? (
                <>
                  <ShieldCheck className="w-3.5 h-3.5 text-cyan-700" />
                  <span className="text-slate-900">
                    Hydreon Platform Governance &amp; Spatial Analytics Enclave
                  </span>
                </>
              ) : selectedRole === 'SEOC' ? (
                'State & Basin Command • Pan-India Engine (Sample Dataset: Brahmaputra)'
              ) : selectedRole === 'DEOC' ? (
                'District & Municipal Operations • Relief, Evacuation & Urban Exposure'
              ) : (
                'Infrastructure & Engineering Sentinel • Dyke & Asset Integrity'
              )}
            </span>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-50 border border-emerald-300 text-emerald-800 font-mono text-[11px] shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              Satellite SAR &amp; Telemetry Live
            </span>
          </div>
        </div>
      )}

      {/* Main Dynamic View Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-6 flex-1">
        {activeTab === 'home' && (
          <LandingPage
            onExplorePlatform={(tab = 'executive') => setActiveTab(tab)}
            onOpenContact={openContact}
          />
        )}

        {activeTab === 'executive' && (
          <ExecutiveCommand
            onNavigateToMap={() => setActiveTab('map')}
            onNavigateToSimulation={() => setActiveTab('simulation')}
            onNavigateToAlerts={() => setActiveTab('alerts')}
          />
        )}

        {activeTab === 'map' && <DigitalTwinMap />}

        {activeTab === 'simulation' && (
          <ScenarioSimulation
            onSendAlert={() => setActiveTab('alerts')}
            onViewOnMap={() => setActiveTab('map')}
          />
        )}

        {activeTab === 'embankments' && <EmbankmentSentinel />}

        {activeTab === 'alerts' && <EarlyWarningConsole />}

        {activeTab === 'admin' && (
          <AdminConsole adminUser={adminUser} onLogout={handleLogout} />
        )}
      </main>

      {/* Footer */}
      <Footer onOpenContact={openContact} onNavigate={setActiveTab} />

      {/* Modals */}
      <TutorialModal
        isOpen={isTutorialOpen}
        onClose={() => setIsTutorialOpen(false)}
      />

      <AdminLogin
        isOpen={isAdminLoginOpen}
        onClose={() => setIsAdminLoginOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />

      <ContactModal
        isOpen={contactModal.isOpen}
        mode={contactModal.mode}
        onClose={() => setContactModal((prev) => ({ ...prev, isOpen: false }))}
      />
    </div>
  );
};
