// src/pages/RecommendationDetailPage.jsx
// Flagship explainable scholarship recommendation screen with 5-point rationale and officer sign-off

import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import confetti from 'canvas-confetti';
import { useApp } from '../context/AppContext';
import { scholarshipService } from '../services/scholarshipService';
import { StatusBadge } from '../components/common/StatusBadge';
import { EvidenceChain } from '../components/common/EvidenceChain';
import { 
  Sparkles, 
  CheckCircle2, 
  Award, 
  ArrowLeft, 
  FileSpreadsheet, 
  UserCheck, 
  ShieldCheck, 
  XCircle, 
  FileText,
  Clock,
  Printer
} from 'lucide-react';

export const RecommendationDetailPage = () => {
  const { id = 'REC-2026-001' } = useParams();
  const { addToast } = useApp();
  const navigate = useNavigate();

  const [officerRemarks, setOfficerRemarks] = useState(
    'Approved for Merit Scholarship 2026 award disbursement based on verified 84.2% aggregate marks and official institutional registry match.'
  );
  const [isProcessing, setIsProcessing] = useState(false);

  const recommendation = scholarshipService.getRecommendationById(id) || scholarshipService.getRecommendations()[0];

  const handleApprove = () => {
    setIsProcessing(true);
    setTimeout(() => {
      scholarshipService.updateRecommendationStatus({
        recommendationId: recommendation.id,
        newStatus: 'Approved by Committee',
        officerRemarks,
        officerName: 'Dr. Aruna Sengupta (Dean of Student Affairs)'
      });

      // Confetti burst for successful institutional award approval
      try {
        confetti({
          particleCount: 120,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (e) {
        console.log('Confetti triggered');
      }

      setIsProcessing(false);
      addToast({
        title: 'Scholarship Approved & Disbursed',
        message: `Merit Scholarship 2026 officially approved for ${recommendation.studentName} (₹50,000 / year).`,
        type: 'success'
      });
    }, 400);
  };

  const handleReject = () => {
    scholarshipService.updateRecommendationStatus({
      recommendationId: recommendation.id,
      newStatus: 'Rejected by Committee',
      officerRemarks,
      officerName: 'Dr. Aruna Sengupta (Dean of Student Affairs)'
    });
    addToast({
      title: 'Recommendation Status Updated',
      message: 'Decision recorded in audit trail.',
      type: 'info'
    });
  };

  const isApproved = recommendation.status.includes('Approved');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <button
            onClick={() => navigate('/recommendations')}
            className="text-xs font-semibold text-slate-500 hover:text-slate-900 flex items-center space-x-1 mb-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Recommendations</span>
          </button>
          <div className="flex items-center space-x-2 text-xs font-mono">
            <span className="font-bold text-brand-700">{recommendation.id}</span>
            <span className="text-slate-400">•</span>
            <span className="text-slate-500">SCHOLARSHIP DECISION DOSSIER</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 mt-1">
            Why is this Scholarship Recommended?
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Candidate: <span className="font-bold text-slate-900">{recommendation.studentName}</span> • Program: <span className="font-bold text-brand-700">{recommendation.scholarshipName}</span>
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <StatusBadge status={recommendation.status} size="lg" />
          <button
            onClick={() => navigate('/reports')}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold flex items-center space-x-2 shadow-xs"
          >
            <FileSpreadsheet className="w-3.5 h-3.5" />
            <span>Official Dossier</span>
          </button>
        </div>
      </div>

      {/* Flagship 5-Point Explainable Rationale Box (Section 32, 48) */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4 text-xs">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center space-x-2.5">
            <div className="p-2 bg-emerald-50 text-emerald-700 rounded-xl border border-emerald-200">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-base">
                Five-Point Plain-Language Rationale Breakdown
              </h3>
              <p className="text-slate-500 text-xs">
                Auditable criteria and verifiable evidence supporting institutional approval.
              </p>
            </div>
          </div>
          <span className="text-[10px] font-mono px-2.5 py-1 bg-emerald-100 text-emerald-900 rounded-full font-bold">
            100% EXPLAINABLE
          </span>
        </div>

        <div className="space-y-3 pt-1">
          {recommendation.reasons?.map((reason, idx) => (
            <div
              key={idx}
              className="p-4 bg-slate-50 border border-slate-200 rounded-xl flex items-start space-x-3 hover:border-brand-300 transition-colors"
            >
              <div className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                {idx + 1}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-slate-900 font-semibold text-xs leading-relaxed">
                  {reason.text}
                </p>
                <div className="mt-1 flex items-center space-x-3 text-[10px] text-slate-500 font-mono">
                  <span>Impact Weight: <strong className="text-brand-700">{reason.weight}</strong></span>
                  <span>•</span>
                  <span>Verification: <strong className="text-emerald-700">Satisfied & Confirmed</strong></span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Conditions Used Table */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4 text-xs">
        <h3 className="font-bold text-slate-900 text-sm">Conditions Evaluation Matrix</h3>
        <table className="w-full text-left text-xs border border-slate-200 rounded-xl overflow-hidden">
          <thead className="bg-slate-100 text-slate-700 font-semibold border-b border-slate-200">
            <tr>
              <th className="p-2.5 pl-3">Condition Rule</th>
              <th className="p-2.5">Expected Target</th>
              <th className="p-2.5">Candidate Value</th>
              <th className="p-2.5 text-center pr-3">Result</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-mono text-slate-800">
            {recommendation.conditionEvaluations?.map((c, idx) => (
              <tr key={idx} className="hover:bg-slate-50/70">
                <td className="p-2.5 pl-3 font-sans font-semibold text-slate-900">{c.condition}</td>
                <td className="p-2.5 text-slate-500">{c.expected}</td>
                <td className="p-2.5 font-bold text-slate-900">{c.actual}</td>
                <td className="p-2.5 text-center pr-3">
                  <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded font-bold">
                    {c.result}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Traceability Evidence Chain (Section 47) */}
      <EvidenceChain
        documentTitle="BTech_Marksheet_2026.pdf"
        extractedField="Aggregate Percentage = 84.2%"
        validationResult="Subject Recalculation Passed (421/500)"
        verificationSource="Simulated Credential Registry (NIAT-2026-X99)"
        scholarshipRule="Merit Scholarship 2026 (≥ 80.0%)"
        finalOutcome="Recommended for ₹50,000 / year"
      />

      {/* Officer Approval / Review Action Box (Section 11 in 12-step) */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4 text-xs">
        <div className="flex items-center space-x-2 border-b border-slate-100 pb-3">
          <div className="p-1.5 bg-purple-50 text-purple-600 rounded-lg">
            <UserCheck className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900 text-sm">
              Scholarship Committee Review & Official Sign-Off
            </h3>
            <p className="text-slate-500 text-[11px]">
              Active Reviewer: Dr. Aruna Sengupta (Scholarship Committee Dean)
            </p>
          </div>
        </div>

        <div>
          <label className="block font-semibold text-slate-800 mb-1">
            Mandatory Committee Decision Remarks
          </label>
          <textarea
            rows={3}
            value={officerRemarks}
            onChange={(e) => setOfficerRemarks(e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 text-xs"
            placeholder="Official committee endorsement notes..."
          />
        </div>

        <div className="flex items-center justify-end space-x-3 pt-2">
          <button
            onClick={handleReject}
            disabled={isProcessing}
            className="px-4 py-2.5 border border-rose-200 text-rose-700 hover:bg-rose-50 rounded-xl font-semibold text-xs"
          >
            Reject Award
          </button>
          <button
            onClick={handleApprove}
            disabled={isProcessing || isApproved}
            className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-xs flex items-center space-x-2 shadow-sm transition-all"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{isApproved ? 'Approved by Committee ✓' : 'Approve Scholarship Recommendation'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
