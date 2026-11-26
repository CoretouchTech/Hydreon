import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, CalendarCheck, Mail, Building2, MapPin, Send } from 'lucide-react';

interface ContactModalProps {
  isOpen: boolean;
  mode: 'demo' | 'contact';
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, mode, onClose }) => {
  const [fullName, setFullName] = useState('');
  const [organization, setOrganization] = useState('');
  const [orgType, setOrgType] = useState('State Disaster Management Authority');
  const [geography, setGeography] = useState('Pan-India / Multi-Basin');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setSubmitted(false);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const isDemo = mode === 'demo';

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
    >
      <div className="bg-white border border-slate-200 rounded-2xl max-w-lg w-full p-6 shadow-2xl relative max-h-[90vh] overflow-y-auto text-slate-900">
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 p-1 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-8 text-center space-y-4">
            <div className="w-14 h-14 bg-emerald-50 border border-emerald-200 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 id="contact-modal-title" className="text-lg font-bold text-slate-900">
              {isDemo ? 'Demo Request Received' : 'Message Sent to Coretouch'}
            </h3>
            <p className="text-xs text-slate-600 max-w-sm mx-auto leading-relaxed">
              Thank you{fullName ? `, ${fullName}` : ''}. The Hydreon solutions team at{' '}
              <span className="font-semibold text-slate-900">Coretouch Technologies</span> will reach out to{' '}
              <span className="font-mono text-cyan-800">{email || 'your email'}</span> within 1 business day to schedule your{' '}
              {isDemo ? 'live platform walkthrough' : 'consultation'}.
            </p>
            <div className="pt-2">
              <button
                onClick={onClose}
                className="bg-[#0a192f] hover:bg-slate-800 text-white px-5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer"
              >
                Return to Hydreon
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-3 mb-5 pr-8">
              <div className="p-2.5 bg-gradient-to-br from-cyan-600 to-blue-700 text-white rounded-xl shadow-sm">
                {isDemo ? <CalendarCheck className="w-5 h-5" /> : <Mail className="w-5 h-5" />}
              </div>
              <div>
                <h3 id="contact-modal-title" className="text-base font-bold text-slate-900">
                  {isDemo ? 'Request a Hydreon Platform Demo' : 'Contact Coretouch Solutions Team'}
                </h3>
                <p className="text-[11px] text-slate-500">
                  A Coretouch Solution • Enterprise &amp; Public Sector Deployments Across India
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="hydreon-name" className="block text-slate-700 font-semibold mb-1">
                    Full Name *
                  </label>
                  <input
                    id="hydreon-name"
                    type="text"
                    required
                    placeholder="e.g., Ananya Sharma"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-slate-900 focus:outline-none focus:border-cyan-600"
                  />
                </div>
                <div>
                  <label htmlFor="hydreon-email" className="block text-slate-700 font-semibold mb-1">
                    Work Email *
                  </label>
                  <input
                    id="hydreon-email"
                    type="email"
                    required
                    placeholder="name@organization.in"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-slate-900 focus:outline-none focus:border-cyan-600"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="hydreon-org" className="block text-slate-700 font-semibold mb-1">
                  Organisation / Department *
                </label>
                <div className="relative">
                  <Building2 className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    id="hydreon-org"
                    type="text"
                    required
                    placeholder="e.g., State Disaster Management Authority / Municipal Corp / Infra Group"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg pl-8 pr-3 py-2 text-slate-900 focus:outline-none focus:border-cyan-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="hydreon-sector" className="block text-slate-700 font-semibold mb-1">
                    Sector / Customer Profile
                  </label>
                  <select
                    id="hydreon-sector"
                    value={orgType}
                    onChange={(e) => setOrgType(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-slate-900 focus:outline-none focus:border-cyan-600"
                  >
                    <option>State Disaster Management Authority</option>
                    <option>Government Water / Irrigation Dept</option>
                    <option>Municipality / Smart City</option>
                    <option>Infrastructure Developer</option>
                    <option>Industrial Establishment / SEZ</option>
                    <option>Climate-Risk / Insurance Organisation</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="hydreon-geo" className="block text-slate-700 font-semibold mb-1">
                    Target Basin / Region
                  </label>
                  <div className="relative">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
                    <select
                      id="hydreon-geo"
                      value={geography}
                      onChange={(e) => setGeography(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-300 rounded-lg pl-7 pr-3 py-2 text-slate-900 focus:outline-none focus:border-cyan-600"
                    >
                      <option>Pan-India / Multi-Basin</option>
                      <option>Ganga-Yamuna Basin</option>
                      <option>Brahmaputra &amp; North-East Basins</option>
                      <option>Godavari &amp; Krishna Basins</option>
                      <option>Mahanadi &amp; East Coast</option>
                      <option>Narmada / Tapi / West Coast</option>
                      <option>Urban Metro / Industrial Corridor</option>
                    </select>
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="hydreon-notes" className="block text-slate-700 font-semibold mb-1">
                  Use Case or Deployment Requirements
                </label>
                <textarea
                  id="hydreon-notes"
                  rows={3}
                  placeholder="Share your target geography, asset portfolio, or early warning integration goals..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-slate-900 focus:outline-none focus:border-cyan-600 resize-none"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 font-semibold hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 bg-gradient-to-r from-cyan-600 to-blue-700 hover:from-cyan-500 hover:to-blue-600 text-white px-5 py-2 rounded-lg font-bold shadow-md transition-all cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{isDemo ? 'Schedule Demo' : 'Send Inquiry'}</span>
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
};
