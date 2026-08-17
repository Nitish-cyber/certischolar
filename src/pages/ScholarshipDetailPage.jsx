// src/pages/ScholarshipDetailPage.jsx
// Scholarship program details and visual boolean rule engine viewer

import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { scholarshipService } from '../services/scholarshipService';
import { 
  Award, 
  SlidersHorizontal, 
  CheckCircle2, 
  FileText, 
  ArrowLeft, 
  ArrowRight,
  Sparkles,
  ShieldCheck
} from 'lucide-react';

export const ScholarshipDetailPage = () => {
  const { id = 'SCH-001' } = useParams();
  const navigate = useNavigate();

  const scholarship = scholarshipService.getScholarshipById(id) || scholarshipService.getScholarships()[0];
  const rules = scholarshipService.getScholarshipRules(scholarship.id);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <button
            onClick={() => navigate('/scholarships')}
            className="text-xs font-semibold text-slate-500 hover:text-slate-900 flex items-center space-x-1 mb-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Programs</span>
          </button>
          <div className="flex items-center space-x-2 text-xs font-mono">
            <span className="font-bold text-brand-700">{scholarship.code}</span>
            <span className="text-slate-400">•</span>
            <span className="text-slate-500">{scholarship.category}</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 mt-1">{scholarship.name}</h1>
          <p className="text-xs text-slate-500 mt-0.5">{scholarship.description}</p>
        </div>

        <div className="flex items-center space-x-3">
          <div className="text-right font-mono">
            <span className="text-[10px] text-slate-400 block">Annual Award</span>
            <span className="text-base font-extrabold text-brand-700">{scholarship.awardAmount}</span>
          </div>
          <button
            onClick={() => navigate('/eligibility')}
            className="px-4 py-2.5 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold flex items-center space-x-2 shadow-xs"
          >
            <span>Run Student Evaluation</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Visual Rule Engine Diagram (Section 30) */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4 text-xs">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center space-x-2">
            <div className="p-1.5 bg-purple-50 text-purple-600 rounded-lg">
              <SlidersHorizontal className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-sm">
                Configurable Scholarship Rule Engine (Prototype Logic)
              </h3>
              <p className="text-slate-500 text-[11px]">
                Deterministic boolean evaluation tree connecting documents to candidate eligibility.
              </p>
            </div>
          </div>
          <span className="text-[10px] font-mono px-2 py-0.5 bg-purple-100 text-purple-800 rounded font-bold">
            LOGIC OPERATOR: {rules?.logicOperator || 'AND'}
          </span>
        </div>

        <div className="space-y-3">
          {rules?.conditions.map((cond, idx) => (
            <div
              key={cond.id}
              className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-1.5 relative group hover:border-brand-300 transition-colors"
            >
              <div className="flex items-center justify-between font-semibold text-slate-900">
                <span className="flex items-center space-x-2">
                  <span className="w-5 h-5 rounded-full bg-slate-200 text-slate-700 flex items-center justify-center text-[10px] font-mono font-bold">
                    {idx + 1}
                  </span>
                  <span>{cond.label}</span>
                </span>
                <span className="font-mono text-brand-700 font-bold">
                  {cond.operator} {String(cond.targetValue)} {cond.unit || ''}
                </span>
              </div>

              <p className="text-slate-600 text-xs pl-7">{cond.explanation}</p>

              <div className="pl-7 pt-1 flex items-center space-x-3 text-[10px] text-slate-400 font-mono">
                <span>Source Document: <strong className="text-slate-700">{cond.sourceDocument}</strong></span>
                <span>•</span>
                <span>Mandatory Condition: <strong className="text-emerald-700">Yes</strong></span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
