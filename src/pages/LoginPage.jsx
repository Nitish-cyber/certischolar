// src/pages/LoginPage.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp, ROLES } from '../context/AppContext';
import { 
  ShieldCheck, 
  User, 
  Award, 
  Settings, 
  ArrowRight, 
  Sparkles,
  CheckCircle2,
  Lock,
  Building
} from 'lucide-react';

export const LoginPage = () => {
  const { currentRole, switchRole } = useApp();
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState(currentRole || ROLES.VERIFICATION_OFFICER);

  const roles = [
    {
      id: ROLES.STUDENT,
      title: 'Student Portal',
      subtitle: 'Priya Sharma (B.Tech CSE)',
      description: 'Upload marksheets and certificates, view OCR extractions, check verification status, and view explainable scholarship recommendations.',
      icon: <User className="w-6 h-6 text-blue-600" />,
      tag: 'Upload & Track'
    },
    {
      id: ROLES.VERIFICATION_OFFICER,
      title: 'Verification Officer',
      subtitle: 'Rajesh Verma (Examination Cell)',
      description: 'Review OCR output, inspect extracted fields, correct paper typographical errors, resolve arithmetic mismatches, and run simulated verification.',
      icon: <ShieldCheck className="w-6 h-6 text-emerald-600" />,
      tag: 'Review & Correct (Recommended)',
      isRecommended: true
    },
    {
      id: ROLES.SCHOLARSHIP_OFFICER,
      title: 'Scholarship Officer',
      subtitle: 'Dr. Aruna Sengupta (Dean Office)',
      description: 'Evaluate student eligibility, review 5-point explainable recommendation rationale, examine evidence chains, and approve/reject scholarship allocations.',
      icon: <Award className="w-6 h-6 text-purple-600" />,
      tag: 'Decision Support'
    },
    {
      id: ROLES.ADMINISTRATOR,
      title: 'System Administrator',
      subtitle: 'Institutional IT Cell',
      description: 'Configure document schemas, adjust OCR confidence thresholds, configure boolean scholarship rules, manage verification providers, and audit logs.',
      icon: <Settings className="w-6 h-6 text-slate-700" />,
      tag: 'Governance'
    }
  ];

  const handleEnterDemo = () => {
    switchRole(selectedRole);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col justify-center items-center p-6 select-none">
      <div className="max-w-4xl w-full space-y-8">
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-brand-600 flex items-center justify-center text-white shadow-xl shadow-brand-600/30">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            CertiScholar
          </h1>
          <p className="text-sm text-slate-400 font-normal max-w-md mx-auto">
            AI-Assisted Document Verification & Scholarship Support System
          </p>
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-slate-800 border border-slate-700 rounded-full text-xs text-brand-300 font-mono">
            <Building className="w-3.5 h-3.5 text-brand-400" />
            <span>National Institute of Advanced Technology</span>
          </div>
        </div>

        {/* Role Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {roles.map((r) => {
            const isSelected = selectedRole === r.id;
            return (
              <div
                key={r.id}
                onClick={() => setSelectedRole(r.id)}
                className={`p-5 rounded-2xl border text-left cursor-pointer transition-all relative ${
                  isSelected
                    ? 'bg-slate-800/90 border-brand-500 ring-2 ring-brand-500/40 shadow-xl shadow-brand-900/20'
                    : 'bg-slate-950/60 border-slate-800 hover:border-slate-700 hover:bg-slate-900/50'
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl">
                    {r.icon}
                  </div>
                  <span className={`text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full ${
                    r.isRecommended 
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' 
                      : 'bg-slate-800 text-slate-400'
                  }`}>
                    {r.tag}
                  </span>
                </div>

                <h3 className="text-base font-bold text-white flex items-center justify-between">
                  <span>{r.title}</span>
                  {isSelected && <CheckCircle2 className="w-4 h-4 text-brand-400 shrink-0 ml-2" />}
                </h3>
                <div className="text-xs text-brand-300 font-medium mb-2">{r.subtitle}</div>
                <p className="text-xs text-slate-400 leading-relaxed">{r.description}</p>
              </div>
            );
          })}
        </div>

        {/* Enter Demo Button */}
        <div className="flex flex-col items-center space-y-4 pt-2">
          <button
            onClick={handleEnterDemo}
            className="w-full max-w-md py-3.5 bg-brand-600 hover:bg-brand-500 text-white rounded-xl font-bold text-sm flex items-center justify-center space-x-2 shadow-lg shadow-brand-600/30 transition-all hover:scale-[1.02]"
          >
            <span>Enter Demo Environment as {selectedRole}</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <div className="text-[11px] text-slate-500 text-center font-mono">
            Prototype Environment — Simulated Institutional Data & Provider Responses
          </div>
        </div>
      </div>
    </div>
  );
};
