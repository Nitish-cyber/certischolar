// src/pages/ScholarshipsPage.jsx
// Scholarship programs catalog with quotas, academic criteria, and application metrics

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { scholarshipService } from '../services/scholarshipService';
import { 
  Award, 
  ArrowRight, 
  CheckCircle2, 
  SlidersHorizontal, 
  FileText, 
  Users, 
  IndianRupee,
  Sparkles
} from 'lucide-react';

export const ScholarshipsPage = () => {
  const navigate = useNavigate();
  const scholarships = scholarshipService.getScholarships();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-xs text-slate-500 font-mono">
            <span>SCHOLARSHIP DIRECTORY</span>
            <span>•</span>
            <span>6 ACTIVE INSTITUTIONAL SCHEMES</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 mt-1">Scholarship Programs</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Configured institutional award schemes with automated rule criteria and eligibility thresholds.
          </p>
        </div>
      </div>

      {/* Program Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {scholarships.map((sch) => (
          <div
            key={sch.id}
            className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs hover:shadow-md transition-all flex flex-col justify-between space-y-4 text-xs"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between">
                <div className="p-2.5 rounded-xl bg-brand-50 text-brand-700 border border-brand-200">
                  <Award className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-mono font-bold px-2.5 py-1 bg-slate-100 text-slate-700 rounded-full">
                  {sch.category}
                </span>
              </div>

              <div>
                <h3 className="text-base font-bold text-slate-900">{sch.name}</h3>
                <div className="text-xs font-mono font-bold text-brand-700 mt-0.5">
                  {sch.awardAmount}
                </div>
              </div>

              <p className="text-slate-600 text-xs leading-relaxed line-clamp-3">
                {sch.description}
              </p>

              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1.5 font-mono text-[11px]">
                <div className="flex justify-between">
                  <span className="text-slate-500">Academic Target:</span>
                  <span className="font-bold text-slate-900">{sch.academicRequirement}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Eligible Pool:</span>
                  <span className="font-bold text-emerald-700">{sch.eligibleCount} candidates</span>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
              <span className="text-[10px] text-slate-400 font-mono">CODE: {sch.code}</span>
              <button
                onClick={() => navigate(`/scholarships/${sch.id}`)}
                className="px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg font-semibold text-xs flex items-center space-x-1"
              >
                <span>View Rules</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
