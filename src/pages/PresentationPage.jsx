// src/pages/PresentationPage.jsx
// Dedicated Presentation Hub with speaker notes, 12-step story breakdown, and live walkthrough launcher

import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  Play, 
  Sparkles, 
  CheckCircle2, 
  FileText, 
  ShieldCheck, 
  Award, 
  Scale, 
  History,
  Building,
  UserCheck
} from 'lucide-react';

export const PresentationPage = () => {
  const { setIsPresentationOpen } = useApp();

  const presentationScript = [
    { step: 1, title: 'Upload Marksheet', role: 'Student', desc: 'Priya Sharma submits BTech_Marksheet_2026.pdf via digital intake portal.' },
    { step: 2, title: 'AI Classification', role: 'System', desc: 'Identifies document as "Marksheet" (98% confidence) and attaches schema.' },
    { step: 3, title: 'OCR Extraction', role: 'System', desc: 'Extracts 247 text regions, individual subject marks (CS-601 to CS-605), and metadata.' },
    { step: 4, title: 'Confidence Scoring', role: 'System', desc: 'Calculates probabilistic optical confidence (96.4% mean) per token.' },
    { step: 5, title: 'Academic Calculation', role: 'Validation Engine', desc: 'Sums subject scores (421/500 = 84.2%) and detects mismatch with printed 83.5%.' },
    { step: 6, title: 'Officer Manual Review', role: 'Verification Officer', desc: 'Officer opens case in split-screen review workspace.' },
    { step: 7, title: 'Value Correction', role: 'Verification Officer', desc: 'Officer confirms true 84.2% sum and records mandatory audit reason.' },
    { step: 8, title: 'Simulated Verification', role: 'Provider Gateway', desc: 'Simulated API matches central credential ledger record NIAT-2026-X99.' },
    { step: 9, title: 'Scholarship Rule Evaluation', role: 'Rule Engine', desc: 'Merit criteria evaluated: 84.2% ≥ 80.0% threshold satisfied.' },
    { step: 10, title: 'Explainable Recommendation', role: 'Scholarship Officer', desc: 'Displays transparent 5-point plain-language rationale breakdown.' },
    { step: 11, title: 'Official Report Dossier', role: 'Committee', desc: 'Generates printable Student Assessment Dossier for archival.' },
    { step: 12, title: 'Immutable Audit Trail', role: 'Governance', desc: 'Full lifecycle preserved with cryptographic tamper-evident hashes.' }
  ];

  return (
    <div className="space-y-6 max-w-5xl mx-auto text-xs">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-slate-500 font-mono">
            <span>EXECUTIVE PRESENTATION</span>
            <span>•</span>
            <span>STRUCTURED 12-STEP SCRIPT</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 mt-1">Presentation Mode & Speaker Guide</h1>
          <p className="text-slate-500 mt-0.5">
            Designed for institutional demonstrations to Deans, Scholarship Committees, and University Leadership.
          </p>
        </div>

        <button
          onClick={() => setIsPresentationOpen(true)}
          className="px-6 py-3 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold flex items-center space-x-2 shadow-sm transition-all hover:scale-105"
        >
          <Play className="w-4 h-4 fill-white" />
          <span>Launch Interactive Walkthrough</span>
        </button>
      </div>

      {/* 12-Step Story Grid */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
        <h3 className="font-bold text-slate-900 text-sm">Sequential Authority Presentation Flow (5–10 Minutes)</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {presentationScript.map((s) => (
            <div key={s.step} className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900 flex items-center space-x-2">
                  <span className="w-5 h-5 rounded-full bg-brand-600 text-white flex items-center justify-center text-[10px] font-bold">
                    {s.step}
                  </span>
                  <span>{s.title}</span>
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 bg-slate-200 text-slate-700 rounded">
                  {s.role}
                </span>
              </div>
              <p className="text-slate-600 text-[11px] pl-7">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
