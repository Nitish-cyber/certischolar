// src/pages/EligibilityPage.jsx
// Student eligibility analysis evaluating candidates against scholarship rule engines

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { scholarshipService } from '../services/scholarshipService';
import { 
  SlidersHorizontal, 
  CheckCircle2, 
  XCircle, 
  Sparkles, 
  User, 
  Award, 
  ArrowRight,
  AlertCircle
} from 'lucide-react';

export const EligibilityPage = () => {
  const { students } = useApp();
  const navigate = useNavigate();

  const [selectedStudentId, setSelectedStudentId] = useState('STU-2024-001'); // Priya Sharma
  const [selectedScholarshipId, setSelectedScholarshipId] = useState('SCH-001'); // Merit Scholarship 2026

  const evalResult = scholarshipService.evaluateEligibility({
    studentId: selectedStudentId,
    scholarshipId: selectedScholarshipId
  });

  const isEligible = evalResult.overallResult.includes('Eligible');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-xs text-slate-500 font-mono">
            <span>DECISION SUPPORT ENGINE</span>
            <span>•</span>
            <span>RULE MATCHING & ELIGIBILITY DIAGNOSTICS</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 mt-1">Scholarship Eligibility Analysis</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Transparent deterministic condition evaluation across academic transcripts and verified records.
          </p>
        </div>

        {/* Persona Selectors */}
        <div className="flex items-center space-x-2 text-xs">
          <select
            value={selectedStudentId}
            onChange={(e) => setSelectedStudentId(e.target.value)}
            className="px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-semibold text-slate-800 focus:outline-none"
          >
            {students.slice(0, 5).map(s => (
              <option key={s.id} value={s.id}>
                {s.name} ({s.percentage}%) {s.percentage < 80 ? '❌ Ineligible' : '✅ Eligible'}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Evaluation Result Banner */}
      <div className={`p-6 rounded-2xl border shadow-xs text-xs space-y-3 ${
        isEligible
          ? 'bg-emerald-50/80 border-emerald-300 text-emerald-950'
          : 'bg-rose-50/80 border-rose-300 text-rose-950'
      }`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className={`p-2 rounded-xl text-white ${isEligible ? 'bg-emerald-600' : 'bg-rose-600'}`}>
              {isEligible ? <CheckCircle2 className="w-5 h-5" /> : <XCircle className="w-5 h-5" />}
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase font-bold text-slate-500">Evaluation Outcome:</span>
              <h2 className="text-xl font-extrabold">{evalResult.overallResult}</h2>
            </div>
          </div>

          <div className="text-right font-mono">
            <span className="text-slate-500 text-[10px] block">Candidate Aggregate Score</span>
            <span className="text-lg font-bold">{evalResult.calculatedPercentage}%</span>
          </div>
        </div>

        <p className="text-slate-700 leading-relaxed text-xs">
          {isEligible
            ? `Candidate satisfies all configured criteria for Merit Scholarship 2026 including the academic percentage threshold (≥ 80.0%) and verified marksheets.`
            : `Candidate does not satisfy the minimum academic threshold of 80.0% (Current aggregate: ${evalResult.calculatedPercentage}%). Evaluation produced an explainable ineligibility rationale.`}
        </p>
      </div>

      {/* Conditions Table */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4 text-xs">
        <h3 className="font-bold text-slate-900 text-sm">Evaluated Rule Conditions</h3>

        <div className="space-y-2">
          {evalResult.conditions.map((cond, idx) => (
            <div
              key={idx}
              className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between"
            >
              <div className="space-y-0.5">
                <div className="font-semibold text-slate-900">{cond.name}</div>
                <div className="text-[11px] text-slate-500 font-mono">
                  Expected: <strong className="text-slate-700">{cond.expected}</strong> • Actual: <strong className="text-slate-900">{cond.actual}</strong>
                </div>
              </div>

              <span className={`px-2.5 py-1 rounded-full text-xs font-bold font-mono ${
                cond.status === 'Passed'
                  ? 'bg-emerald-100 text-emerald-800'
                  : 'bg-rose-100 text-rose-800'
              }`}>
                {cond.status}
              </span>
            </div>
          ))}
        </div>

        <div className="pt-2 flex justify-end">
          <button
            onClick={() => navigate('/recommendations/REC-2026-001')}
            className="px-5 py-2.5 bg-brand-600 hover:bg-brand-700 text-white rounded-xl font-bold flex items-center space-x-2 shadow-xs"
          >
            <span>Proceed to Explainable Recommendation</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
