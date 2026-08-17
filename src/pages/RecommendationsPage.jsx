// src/pages/RecommendationsPage.jsx
// Recommendations catalog with status filters and explainability shortcuts

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { scholarshipService } from '../services/scholarshipService';
import { StatusBadge } from '../components/common/StatusBadge';
import { 
  Sparkles, 
  Award, 
  ArrowUpRight, 
  User, 
  CheckCircle2,
  FileText
} from 'lucide-react';

export const RecommendationsPage = () => {
  const navigate = useNavigate();
  const recs = scholarshipService.getRecommendations();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-xs text-slate-500 font-mono">
            <span>EXPLAINABLE DECISION ENGINE</span>
            <span>•</span>
            <span>EVIDENCE-BACKED SCHOLARSHIP RECOMMENDATIONS</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 mt-1">Scholarship Recommendations</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Clear, transparent rationale breakdowns for committee reviews and administrative sign-offs.
          </p>
        </div>
      </div>

      {/* Recommendations Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {recs.map((r) => (
          <div
            key={r.id}
            className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4 text-xs hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between">
                <div className="p-2.5 rounded-xl bg-purple-50 text-purple-700 border border-purple-200">
                  <Sparkles className="w-5 h-5" />
                </div>
                <StatusBadge status={r.status} size="md" />
              </div>

              <div>
                <span className="text-[10px] font-mono text-slate-400 block">{r.id}</span>
                <h3 className="text-base font-bold text-slate-900">{r.studentName}</h3>
                <div className="text-xs font-semibold text-brand-700 mt-0.5">{r.scholarshipName}</div>
              </div>

              <p className="text-slate-600 text-xs leading-relaxed">
                {r.decisionSummary}
              </p>

              {/* Rationale bullet preview */}
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Core Rationale Points:
                </span>
                {r.reasons?.slice(0, 2).map((rs, idx) => (
                  <div key={idx} className="flex items-start space-x-1.5 text-slate-700">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span className="line-clamp-1">{rs.text}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
              <span className="text-[10px] font-mono text-slate-400">Officer: {r.reviewedBy}</span>
              <button
                onClick={() => navigate(`/recommendations/${r.id}`)}
                className="px-3.5 py-1.5 bg-brand-600 hover:bg-brand-700 text-white rounded-lg font-semibold text-xs flex items-center space-x-1 shadow-xs"
              >
                <span>Explain Decision</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
