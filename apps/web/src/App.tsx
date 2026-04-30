import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import DashboardLayout from './layouts/DashboardLayout';
import PrivacyDashboard from './pages/PrivacyDashboard';

const Placeholder = ({ name }: { name: string }) => (
  <div className="bg-slate-900 border border-slate-800 p-8 rounded-2xl">
    <h2 className="text-xl font-bold text-white mb-2">{name}</h2>
    <p className="text-slate-400">The privacy enforcement engine is currently synchronizing with the global consent ledger. This module will be available shortly.</p>
  </div>
);

function App() {
  return (
    <Router>
      <DashboardLayout>
        <Routes>
          <Route path="/" element={<PrivacyDashboard />} />
          <Route path="/classification" element={<Placeholder name="Automated PII Classification" />} />
          <Route path="/consent" element={<Placeholder name="Granular Consent Orchestration" />} />
          <Route path="/anonymization" element={<Placeholder name="Data Anonymization Sandbox" />} />
          <Route path="/dsar" element={<Placeholder name="DSAR Lifecycle Management" />} />
          <Route path="/risk" element={<Placeholder name="Privacy Risk Scoring" />} />
          <Route path="/policy" element={<Placeholder name="Privacy-as-Code Policy Engine" />} />
          <Route path="/audit" element={<Placeholder name="Immutable Privacy Audit Trail" />} />
          <Route path="/settings" element={<Placeholder name="Platform Privacy Settings" />} />
        </Routes>
      </DashboardLayout>
    </Router>
  );
}

export default App;
