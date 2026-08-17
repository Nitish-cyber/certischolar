// src/pages/LandingPage.jsx
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { 
  ShieldCheck, 
  Sparkles, 
  ArrowRight, 
  Play, 
  Zap, 
  CheckCircle2, 
  Award, 
  FileText, 
  SlidersHorizontal, 
  History, 
  Layers, 
  Lock, 
  BarChart3, 
  Users,
  ChevronRight,
  Eye
} from 'lucide-react';

export const LandingPage = () => {
  const { setIsPresentationOpen } = useApp();
  const navigate = useNavigate();

  const workflowSteps = [
    { title: 'Upload', desc: 'Student uploads marksheet or certificate', icon: <FileText className="w-4 h-4" /> },
    { title: 'OCR', desc: 'Optical text & region detection', icon: <Zap className="w-4 h-4" /> },
    { title: 'Extract', desc: 'Candidate tokens & subject marks', icon: <Layers className="w-4 h-4" /> },
    { title: 'Validate', desc: 'Arithmetic & cross-check recalculation', icon: <CheckCircle2 className="w-4 h-4" /> },
    { title: 'Verify', desc: 'Simulated registry credential match', icon: <ShieldCheck className="w-4 h-4" /> },
    { title: 'Calculate', desc: 'Aggregate score & criteria matching', icon: <SlidersHorizontal className="w-4 h-4" /> },
    { title: 'Recommend', desc: 'Explainable eligibility rationale', icon: <Sparkles className="w-4 h-4" /> },
    { title: 'Report', desc: 'Archival dossier & immutable audit', icon: <History className="w-4 h-4" /> }
  ];

  const pillars = [
    {
      title: 'Automate',
      desc: 'Eliminate repetitive physical queues, manual transcript typing, and paper handling through intelligent OCR field extraction.',
      icon: <Zap className="w-6 h-6 text-blue-600" />,
      color: 'bg-blue-50 border-blue-200'
    },
    {
      title: 'Validate',
      desc: 'Automatically recalculate subject sums and percentages, catching typographical paper errors (e.g. 84.2% vs printed 83.5%) before awards are issued.',
      icon: <CheckCircle2 className="w-6 h-6 text-emerald-600" />,
      color: 'bg-emerald-50 border-emerald-200'
    },
    {
      title: 'Explain',
      desc: 'Provide complete 5-point plain-language rationale breakdown showing exactly why a student qualifies, backed by an auditable evidence chain.',
      icon: <Sparkles className="w-6 h-6 text-purple-600" />,
      color: 'bg-purple-50 border-purple-200'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 selection:bg-brand-500 selection:text-white flex flex-col">
      {/* Top Brand Header */}
      <header className="border-b border-slate-800 px-6 py-4 flex items-center justify-between max-w-7xl mx-auto w-full">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-brand-600 flex items-center justify-center text-white shadow-lg shadow-brand-600/30">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <span className="font-extrabold text-lg text-white tracking-tight">CertiScholar</span>
            <span className="ml-2 text-[10px] font-mono px-2 py-0.5 bg-brand-500/20 text-brand-300 border border-brand-500/30 rounded">
              INSTITUTIONAL PROTOTYPE
            </span>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => setIsPresentationOpen(true)}
            className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-semibold flex items-center space-x-2 transition-colors border border-slate-700"
          >
            <Play className="w-3.5 h-3.5 fill-brand-400 text-brand-400" />
            <span>12-Step Walkthrough</span>
          </button>
          <Link
            to="/login"
            className="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-brand-600/30"
          >
            Enter Demo Workspace
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 max-w-7xl mx-auto px-6 py-16 flex flex-col items-center text-center space-y-12">
        <div className="space-y-4 max-w-4xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/30 text-brand-300 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Document Processing • Transparent Verification • Explainable Scholarship Decisions</span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight">
            From Document Upload to <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400">
              Explainable Scholarship Recommendation
            </span>
          </h1>

          <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed font-normal">
            An AI-assisted platform for extracting, validating, and reviewing student academic documents while making scholarship eligibility transparent, explainable, and auditable for university administration.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/dashboard"
            className="px-6 py-3.5 bg-brand-600 hover:bg-brand-500 text-white rounded-xl font-bold text-sm flex items-center space-x-2.5 transition-all shadow-lg shadow-brand-600/30 hover:scale-105"
          >
            <span>Explore Interactive Dashboard</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <button
            onClick={() => setIsPresentationOpen(true)}
            className="px-6 py-3.5 bg-slate-800/90 hover:bg-slate-700 text-white border border-slate-700 rounded-xl font-semibold text-sm flex items-center space-x-2.5 transition-all hover:scale-105"
          >
            <Play className="w-4 h-4 fill-white" />
            <span>Launch Authority Presentation</span>
          </button>
        </div>

        {/* 8-Step Core Workflow Banner */}
        <div className="w-full max-w-6xl bg-slate-950/80 p-6 rounded-2xl border border-slate-800/80 shadow-2xl">
          <div className="text-left mb-4 flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Complete End-to-End Workflow Pipeline
            </span>
            <span className="text-[11px] font-mono text-brand-400">P12 System Architecture</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
            {workflowSteps.map((s, idx) => (
              <div key={idx} className="p-3 bg-slate-900/90 border border-slate-800 rounded-xl text-left space-y-1 hover:border-brand-500/50 transition-colors">
                <div className="flex items-center justify-between text-slate-500">
                  <div className="p-1 rounded bg-slate-800 text-brand-400">{s.icon}</div>
                  <span className="text-[10px] font-mono font-bold">0{idx + 1}</span>
                </div>
                <div className="text-xs font-bold text-white pt-1">{s.title}</div>
                <p className="text-[10px] text-slate-400 leading-tight line-clamp-2">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Three Core Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-6xl text-left">
          {pillars.map((p, idx) => (
            <div key={idx} className="p-6 bg-slate-950/70 border border-slate-800 rounded-2xl space-y-3">
              <div className="p-2.5 rounded-xl bg-slate-900 w-fit border border-slate-800">
                {p.icon}
              </div>
              <h3 className="text-lg font-bold text-white">{p.title}</h3>
              <p className="text-slate-400 text-xs leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>

        {/* Regulatory Scope & Positioning Notice */}
        <div className="max-w-4xl p-5 bg-slate-950/90 border border-slate-800 rounded-xl text-left text-xs text-slate-400 space-y-1.5">
          <div className="flex items-center space-x-2 text-slate-300 font-semibold">
            <ShieldCheck className="w-4 h-4 text-brand-400" />
            <span>Product Positioning & Institutional Scope</span>
          </div>
          <p className="text-[11px] leading-relaxed">
            "OCR and consistency checks support document review but do not independently establish document authenticity. This demonstration prototype uses simulated OCR, simulated verification, and mock institutional data. Production implementation connects the same workflow to authorised state credential registries, examination boards, and verified identity providers."
          </p>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-6 px-6 text-center text-xs text-slate-500 max-w-7xl mx-auto w-full flex flex-col sm:flex-row items-center justify-between">
        <div>CertiScholar Prototype • National Institute of Advanced Technology</div>
        <div className="mt-2 sm:mt-0 font-mono text-[11px]">Academic Cycle 2025–2026</div>
      </footer>
    </div>
  );
};
