// src/pages/DashboardPage.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp, ROLES } from '../context/AppContext';
import { 
  Files, 
  CheckCircle2, 
  AlertTriangle, 
  ShieldCheck, 
  Award, 
  Clock, 
  TrendingUp, 
  ArrowRight, 
  Sparkles, 
  AlertCircle,
  FileText,
  UserCheck,
  CheckCheck
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  PieChart, 
  Pie, 
  Cell, 
  XAxis, 
  YAxis, 
  Tooltip, 
  Legend 
} from 'recharts';

export const DashboardPage = () => {
  const { currentRole, activeStudent, documents, setIsPresentationOpen } = useApp();
  const navigate = useNavigate();

  const isStudent = currentRole === ROLES.STUDENT;

  // Chart Mock Data
  const processingTrendData = [
    { day: 'Mon', uploaded: 180, processed: 174, autoVerified: 155 },
    { day: 'Tue', uploaded: 230, processed: 220, autoVerified: 198 },
    { day: 'Wed', uploaded: 290, processed: 282, autoVerified: 254 },
    { day: 'Thu', uploaded: 310, processed: 301, autoVerified: 275 },
    { day: 'Fri', uploaded: 235, processed: 225, autoVerified: 201 }
  ];

  const confidenceData = [
    { name: 'High Confidence (≥90%)', value: 1145, color: '#10b981' },
    { name: 'Medium Confidence (70-89%)', value: 76, color: '#f59e0b' },
    { name: 'Low Confidence (<70%)', value: 24, color: '#f43f5e' }
  ];

  const scholarshipBreakdown = [
    { name: 'Merit Scholarship', eligible: 782, approved: 603 },
    { name: 'Excellence Award', eligible: 148, approved: 124 },
    { name: 'Need-Based Aid', eligible: 512, approved: 440 },
    { name: 'Women in Tech', eligible: 290, approved: 260 },
    { name: 'Research Support', eligible: 95, approved: 80 }
  ];

  return (
    <div className="space-y-6">
      {/* Top Welcome & Mode Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-xs font-mono font-bold px-2 py-0.5 bg-brand-50 text-brand-700 border border-brand-200 rounded">
              {currentRole} Dashboard
            </span>
            <span className="text-xs text-slate-400">•</span>
            <span className="text-xs text-slate-500 font-mono">Academic Cycle 2025–2026</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 mt-1">
            {isStudent ? `Welcome, ${activeStudent?.name}` : 'Institutional Document & Scholarship Overview'}
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            {isStudent 
              ? `Tracking ${activeStudent?.programme} document processing and scholarship recommendations.` 
              : 'Real-time processing metrics, OCR confidence monitoring, and decision governance.'}
          </p>
        </div>

        <div className="flex items-center space-x-2 shrink-0">
          <button
            onClick={() => setIsPresentationOpen(true)}
            className="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold flex items-center space-x-2 shadow-sm transition-all"
          >
            <Sparkles className="w-4 h-4" />
            <span>Launch Authority Presentation</span>
          </button>
        </div>
      </div>

      {/* Student Specific "My Document Journey" Stepper */}
      {isStudent && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-900 flex items-center">
                <FileText className="w-4 h-4 mr-1.5 text-brand-600" />
                My Document Journey & Decision Status
              </h3>
              <p className="text-xs text-slate-500">Live progression for Semester VI Marksheet (DOC-2026-001)</p>
            </div>
            <span className="text-xs font-mono font-bold px-2.5 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full">
              Recommended for Merit Scholarship 2026
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-6 gap-2 pt-2">
            {[
              { step: '1. Submitted', status: 'Passed', desc: '12 Aug 2026', done: true },
              { step: '2. OCR Extracted', status: '96.4% Conf', desc: '32 tokens detected', done: true },
              { step: '3. Validation', status: 'Resolved', desc: '84.2% confirmed', done: true },
              { step: '4. Verification', status: 'Supported', desc: 'NIAT-2026-X99 match', done: true },
              { step: '5. Rules Evaluated', status: 'Passed (≥80%)', desc: '84.2% > 80.0%', done: true },
              { step: '6. Recommended', status: 'Approved', desc: '₹50,000 / year', done: true, highlight: true }
            ].map((st, idx) => (
              <div
                key={idx}
                className={`p-3 rounded-xl border text-left ${
                  st.highlight 
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-950 font-semibold' 
                    : 'bg-slate-50 border-slate-200 text-slate-800'
                }`}
              >
                <div className="text-[11px] font-bold">{st.step}</div>
                <div className="text-xs font-extrabold text-brand-700 mt-1">{st.status}</div>
                <div className="text-[10px] text-slate-500 font-mono mt-0.5">{st.desc}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Main KPI Cards Grid (Section 77) */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {[
          { title: 'Total Documents', value: '1,245', sub: '+18% this month', icon: <Files className="w-5 h-5 text-blue-600" />, bg: 'bg-blue-50/60' },
          { title: 'Fully Processed', value: '1,102', sub: '91.8% success', icon: <CheckCircle2 className="w-5 h-5 text-emerald-600" />, bg: 'bg-emerald-50/60' },
          { title: 'Manual Review Queue', value: '64', sub: 'Flagged exceptions', icon: <AlertTriangle className="w-5 h-5 text-amber-600" />, bg: 'bg-amber-50/60', highlight: true },
          { title: 'Verification Pending', value: '37', sub: 'Awaiting provider', icon: <Clock className="w-5 h-5 text-indigo-600" />, bg: 'bg-indigo-50/60' },
          { title: 'Simulated Verified', value: '1,001', sub: 'Ledger matched', icon: <ShieldCheck className="w-5 h-5 text-emerald-700" />, bg: 'bg-emerald-50/60' },
          { title: 'Scholarship Recs', value: '782', sub: 'Explainable trees', icon: <Award className="w-5 h-5 text-purple-600" />, bg: 'bg-purple-50/60' }
        ].map((kpi, idx) => (
          <div
            key={idx}
            className={`p-4 bg-white rounded-2xl border ${
              kpi.highlight ? 'border-amber-300 ring-2 ring-amber-100 shadow-sm' : 'border-slate-200'
            } shadow-xs text-left`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-slate-600">{kpi.title}</span>
              <div className={`p-1.5 rounded-lg ${kpi.bg}`}>{kpi.icon}</div>
            </div>
            <div className="text-2xl font-extrabold text-slate-900 tracking-tight">{kpi.value}</div>
            <div className="text-[11px] text-slate-400 font-mono mt-1">{kpi.sub}</div>
          </div>
        ))}
      </div>

      {/* Institutional Insights Demo Notice (Section 71) */}
      <div className="bg-slate-900 text-white p-5 rounded-2xl border border-slate-800 shadow-lg space-y-3">
        <div className="flex items-center justify-between border-b border-slate-800 pb-2">
          <div className="flex items-center space-x-2 text-xs font-bold text-brand-400 uppercase tracking-wider">
            <Sparkles className="w-4 h-4" />
            <span>Institutional Demo Insights — Automated Quality Diagnostics</span>
          </div>
          <span className="text-[10px] font-mono bg-slate-800 px-2 py-0.5 rounded text-slate-400">
            Real-time Telemetry
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs">
          <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700/60">
            <span className="text-slate-400 block text-[10px] uppercase font-mono">Processing Velocity</span>
            <p className="font-semibold text-slate-200 mt-0.5">
              Average processing duration decreased by 31% during current cycle (1.4s mean OCR latency).
            </p>
          </div>
          <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700/60">
            <span className="text-slate-400 block text-[10px] uppercase font-mono">Quality Assurance</span>
            <p className="font-semibold text-slate-200 mt-0.5">
              6.8% of documents routed to manual review queue due to low optical clarity (&lt;70% confidence).
            </p>
          </div>
          <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700/60">
            <span className="text-slate-400 block text-[10px] uppercase font-mono">Validation Exceptions</span>
            <p className="font-semibold text-slate-200 mt-0.5">
              Subject recalculation vs printed percentage is the most frequent exception caught by validation engine.
            </p>
          </div>
          <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700/60">
            <span className="text-slate-400 block text-[10px] uppercase font-mono">Scholarship Matching</span>
            <p className="font-semibold text-slate-200 mt-0.5">
              74% of verified dossiers satisfy configured academic & document criteria for automatic award recommendation.
            </p>
          </div>
        </div>
      </div>

      {/* Visual Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart 1: Processing Velocity */}
        <div className="lg:col-span-2 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Document Processing & Auto-Verification Velocity</h3>
              <p className="text-xs text-slate-500">Weekly throughput across institutional intake channels</p>
            </div>
            <span className="text-xs font-mono px-2 py-0.5 bg-slate-100 rounded text-slate-600">Weekly Aggregation</span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={processingTrendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorUpload" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorVerified" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Area type="monotone" dataKey="uploaded" stroke="#3b82f6" fillOpacity={1} fill="url(#colorUpload)" name="Documents Uploaded" />
                <Area type="monotone" dataKey="autoVerified" stroke="#10b981" fillOpacity={1} fill="url(#colorVerified)" name="Simulated Auto-Verified" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: OCR Confidence Breakdown */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <div className="mb-4">
            <h3 className="text-sm font-bold text-slate-900">OCR Extraction Confidence Distribution</h3>
            <p className="text-xs text-slate-500">Confidence band distribution across 1,245 documents</p>
          </div>

          <div className="h-48 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={confidenceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={70}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {confidenceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-1.5 pt-2 border-t border-slate-100 text-xs">
            {confidenceData.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between text-[11px]">
                <div className="flex items-center space-x-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-slate-600">{item.name}</span>
                </div>
                <span className="font-mono font-bold text-slate-900">{item.value} docs</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Priority Action Queue Widget */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-bold text-slate-900 flex items-center">
              <AlertTriangle className="w-4 h-4 mr-1.5 text-amber-600" />
              High Priority Verification & Review Queue
            </h3>
            <p className="text-xs text-slate-500">Documents requiring manual inspection before scholarship rule evaluation</p>
          </div>
          <button 
            onClick={() => navigate('/review')}
            className="text-xs font-semibold text-brand-600 hover:text-brand-700 flex items-center"
          >
            Open Review Center <ArrowRight className="w-3.5 h-3.5 ml-1" />
          </button>
        </div>

        <div className="space-y-2">
          {/* Priya Sharma Inconsistency Flag */}
          <div className="p-3.5 bg-amber-50/70 border border-amber-200 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
            <div className="flex items-start space-x-3">
              <div className="p-2 bg-amber-100 text-amber-800 rounded-lg shrink-0 mt-0.5">
                <AlertTriangle className="w-4 h-4 text-amber-700" />
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <span className="font-bold text-slate-900">Priya Sharma — BTech_Marksheet_2026.pdf</span>
                  <span className="px-2 py-0.2 bg-amber-200/80 text-amber-900 font-mono text-[10px] rounded font-bold">
                    Arithmetic Inconsistency
                  </span>
                </div>
                <p className="text-slate-600 text-[11px] mt-0.5">
                  Calculated percentage (421/500 = 84.2%) differs from printed paper percentage (83.5%) by 0.7%.
                </p>
              </div>
            </div>
            <button
              onClick={() => navigate('/documents/DOC-2026-001')}
              className="px-3 py-1.5 bg-brand-600 hover:bg-brand-700 text-white rounded-lg font-semibold text-xs shrink-0 self-start md:self-center shadow-xs"
            >
              Review & Correct Discrepancy
            </button>
          </div>

          {/* Ananya Sharma Low Confidence Flag */}
          <div className="p-3.5 bg-rose-50/70 border border-rose-200 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
            <div className="flex items-start space-x-3">
              <div className="p-2 bg-rose-100 text-rose-800 rounded-lg shrink-0 mt-0.5">
                <AlertCircle className="w-4 h-4 text-rose-700" />
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <span className="font-bold text-slate-900">Ananya Sharma — Marksheet_Sem4.pdf</span>
                  <span className="px-2 py-0.2 bg-rose-200/80 text-rose-900 font-mono text-[10px] rounded font-bold">
                    Low OCR Confidence (58%)
                  </span>
                </div>
                <p className="text-slate-600 text-[11px] mt-0.5">
                  Extracted student name "Ananya Sh..." has 58% confidence. Automatic acceptance blocked.
                </p>
              </div>
            </div>
            <button
              onClick={() => navigate('/ocr/DOC-2026-006')}
              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-900 text-white rounded-lg font-semibold text-xs shrink-0 self-start md:self-center"
            >
              Inspect OCR Bounding Box
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
