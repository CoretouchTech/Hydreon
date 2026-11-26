import React, { useState } from 'react';
import { Lock, AlertCircle, Key } from 'lucide-react';

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: 'PLATFORM_ADMIN' | 'BASIN_COMMANDER' | 'HYDRO_SCIENTIST';
}

interface AdminLoginProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (user: AdminUser) => void;
}

export const AdminLogin: React.FC<AdminLoginProps> = ({ isOpen, onClose, onLoginSuccess }) => {
  const [email, setEmail] = useState<string>('admin@coretouch.in');
  const [password, setPassword] = useState<string>('hydreon2026');
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      (email === 'admin@coretouch.in' && password === 'hydreon2026') ||
      (email === 'admin@assac.assam.gov.in' && password === 'dispur2026')
    ) {
      onLoginSuccess({
        id: 'ADM-HYD-001',
        name: 'Hydreon Lead Operator',
        email,
        role: 'HYDRO_SCIENTIST'
      });
      onClose();
    } else {
      setError('Invalid credentials. Use the demo credentials provided below.');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-login-title"
    >
      <div className="bg-white border border-slate-200 rounded-2xl max-w-md w-full p-6 shadow-2xl relative">
        <button
          onClick={onClose}
          aria-label="Close login modal"
          className="absolute right-4 top-4 text-slate-400 hover:text-slate-700 text-lg font-bold cursor-pointer"
        >
          ✕
        </button>

        <div className="flex items-center gap-2.5 mb-4">
          <div className="p-2 bg-cyan-50 text-cyan-900 rounded-lg border border-cyan-200">
            <Lock className="w-5 h-5 text-cyan-800" />
          </div>
          <div>
            <h3 id="admin-login-title" className="text-base font-bold text-slate-900">
              Hydreon Operator Authentication
            </h3>
            <span className="text-[11px] text-slate-500">
              A Coretouch Solution • Governance &amp; Model Tuning Portal
            </span>
          </div>
        </div>

        {error && (
          <div className="mb-4 bg-rose-50 border border-rose-300 text-rose-800 p-3 rounded-lg text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block text-slate-700 font-semibold mb-1">Operator Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-slate-900 focus:outline-none focus:border-cyan-700 font-mono font-medium"
            />
          </div>

          <div>
            <label className="block text-slate-700 font-semibold mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-slate-900 focus:outline-none focus:border-cyan-700 font-mono font-medium"
            />
          </div>

          <div className="bg-cyan-50/70 p-3 rounded-lg border border-cyan-200 text-[11px] space-y-1">
            <div className="text-cyan-950 font-bold flex items-center gap-1">
              <Key className="w-3.5 h-3.5" />
              <span>Interactive Evaluation Credentials:</span>
            </div>
            <div className="text-slate-700 font-mono">Email: <b className="text-slate-950">admin@coretouch.in</b></div>
            <div className="text-slate-700 font-mono">Password: <b className="text-slate-950">hydreon2026</b></div>
          </div>

          <button
            type="submit"
            className="w-full bg-[#0a192f] hover:bg-slate-800 text-white font-bold py-2.5 rounded-lg shadow-md transition-colors cursor-pointer"
          >
            Authenticate Session
          </button>
        </form>
      </div>
    </div>
  );
};
