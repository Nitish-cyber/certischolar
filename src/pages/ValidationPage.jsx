// src/pages/ValidationPage.jsx
// Validation dashboard with arithmetic recalculations, rule checklists, and cross-document consistency

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { validationService } from '../services/validationService';
import { StatusBadge } from '../components/common/StatusBadge';
import { 
  CheckCheck, 
  Scale, 
  AlertTriangle, 
  CheckCircle2, 
  XCircle, 
  FileCheck, 
  ArrowRight,
  Sparkles
} from 'lucide-react';

export const ValidationPage = () => {
  const { addToast } = useApp();
  const navigate = useNavigate();
  const [activeDocId, setActiveDocId] = useState('DOC-2026-001');

  const validation = validationService.getValidationResult(activeDocId);
  const crossChecks = validationService.getCrossDocumentConsistency('STU-2024-001');

  const isResolved = validation.overallStatus.includes('Resolved') || validation.overallStatus.includes('Passed');

  const handleQuickResolve = () => {
    validationService.resolveInconsistency({
      documentId: activeDocId,
      resolvedPercentage: 84.2,
      officerRemarks: 'Recalculated sum verified (421/500 = 84.2%); confirmed typographical discrepancy.',
      officerName: 'Rajesh Verma (Verification Officer)'
    });
    addToast({
      title: 'Arithmetic Inconsistency Resolved',
      message: 'Confirmed 84.2% aggregate percentage for Priya Sharma.',
      type: 'success'
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-xs text-slate-500 font-mono">
            <span>VALIDATION ENGINE</span>
            <span>•</span>
            <span>ARITHMETIC RECALCULATION & RULE ENFORCEMENT</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 mt-1">Data Validation & Consistency Checks</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Automatic verification of subject sums, percentage calculations, date validities, and cross-document coherence.
          </p>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Academic Calculation Check (Section 21) */}
        <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-5 text-xs">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center space-x-2.5">
              <div className="p-1.5 bg-brand-50 text-brand-600 rounded-lg">
                <Scale className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-sm">
                  Academic Subject Recalculation Check (Priya Sharma)
                </h3>
                <p className="text-[11px] text-slate-500 font-mono">Document DOC-2026-001 (Semester VI Marksheet)</p>
              </div>
            </div>
            <StatusBadge status={validation.overallStatus} size="md" />
          </div>

          {/* Subjects Table */}
          <table className="w-full text-left text-xs border border-slate-200 rounded-xl overflow-hidden">
            <thead className="bg-slate-100 text-slate-700 font-semibold border-b border-slate-200">
              <tr>
                <th className="p-2.5 pl-3">Subject Code & Title</th>
                <th className="p-2.5 text-center">Max Marks</th>
                <th className="p-2.5 text-center">Marks Obtained</th>
                <th className="p-2.5 text-center pr-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-mono">
              {validation.academicCalculation?.subjects.map((s, idx) => (
                <tr key={idx} className="hover:bg-slate-50/70">
                  <td className="p-2.5 pl-3 font-sans font-semibold text-slate-900">
                    {s.code} — {s.name}
                  </td>
                  <td className="p-2.5 text-center text-slate-500">100</td>
                  <td className="p-2.5 text-center font-bold text-slate-900">{s.obtainedMarks}</td>
                  <td className="p-2.5 text-center pr-3 font-sans font-semibold text-emerald-700">
                    {s.status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Calculation Diff Box */}
          <div className="p-5 bg-slate-900 text-white rounded-xl space-y-3 font-mono">
            <div className="flex justify-between text-xs">
              <span className="text-slate-400">Sum of 5 Subjects:</span>
              <span className="font-bold text-white">82 + 91 + 76 + 88 + 84 = 421 / 500</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Recalculated True Percentage:</span>
              <span className="font-extrabold text-emerald-400">84.20%</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-slate-400">Printed Percentage on Document:</span>
              <span className="font-bold text-amber-300">83.50%</span>
            </div>
            <div className="pt-2 border-t border-slate-800 flex justify-between items-center text-xs">
              <span className="text-slate-300 font-sans">Detected Anomaly:</span>
              <span className="px-2 py-0.5 bg-amber-500/20 text-amber-300 border border-amber-500/30 rounded font-bold">
                0.70 Percentage Points Typographical Mismatch
              </span>
            </div>
          </div>

          {/* Action Resolution */}
          {!isResolved ? (
            <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl space-y-3 text-amber-950">
              <div className="flex items-center space-x-2 font-bold">
                <AlertTriangle className="w-4 h-4 text-amber-600" />
                <span>Verification Officer Action Required</span>
              </div>
              <p className="text-[11px] text-amber-900 leading-relaxed">
                Confirming the recalculated 84.2% based on subject marks sum will resolve the warning and satisfy the ≥80.0% Merit Scholarship requirement.
              </p>
              <button
                onClick={handleQuickResolve}
                className="w-full py-2.5 bg-brand-600 hover:bg-brand-700 text-white rounded-xl font-bold shadow-xs transition-all"
              >
                Confirm Recalculated 84.2% & Resolve Inconsistency
              </button>
            </div>
          ) : (
            <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center justify-between text-emerald-950">
              <div className="flex items-center space-x-2.5 font-semibold">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>Inconsistency Resolved — Verified aggregate score 84.2% confirmed.</span>
              </div>
              <button
                onClick={() => navigate('/documents/DOC-2026-001')}
                className="px-3 py-1 bg-white border border-emerald-300 text-emerald-800 rounded-lg font-bold"
              >
                View Dossier
              </button>
            </div>
          )}
        </div>

        {/* Right Column: Rule Checks & Consistency Matrix */}
        <div className="lg:col-span-5 space-y-5 text-xs">
          {/* Rule Checks Checklist */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <h3 className="font-bold text-slate-900 text-sm">Automated Rule Checklist</h3>
            <div className="space-y-2">
              {validation.ruleChecks?.map((rc) => (
                <div key={rc.id} className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex items-start justify-between">
                  <div className="space-y-0.5">
                    <div className="font-semibold text-slate-900">{rc.name}</div>
                    <div className="text-[11px] text-slate-500">{rc.description}</div>
                  </div>
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold ${
                    rc.status === 'Pass' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                  }`}>
                    {rc.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Cross-Document Consistency Matrix */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <h3 className="font-bold text-slate-900 text-sm flex items-center">
              <FileCheck className="w-4 h-4 mr-1.5 text-brand-600" />
              Cross-Document Alignment Matrix
            </h3>
            <div className="space-y-2">
              {crossChecks.comparisonMatrix.map((m, idx) => (
                <div key={idx} className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
                  <div className="flex items-center justify-between font-semibold text-slate-900">
                    <span>{m.attribute}</span>
                    <span className="text-[10px] font-mono text-emerald-700 bg-emerald-50 px-1.5 py-0.2 rounded border border-emerald-200">
                      ✓ Consistent
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600 font-mono">
                    Marksheet: {m.marksheet} • ID: {m.identityDoc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
