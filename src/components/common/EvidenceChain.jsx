// src/components/common/EvidenceChain.jsx
import React from 'react';
import { 
  FileText, 
  Binary, 
  CheckCheck, 
  ShieldCheck, 
  SlidersHorizontal, 
  Award,
  ArrowRight,
  Sparkles
} from 'lucide-react';

export const EvidenceChain = ({ 
  documentTitle = 'BTech_Marksheet_2026.pdf',
  extractedField = 'Percentage = 84.2%',
  validationResult = 'Calculation Passed',
  verificationSource = 'Simulated Registry Match',
  scholarshipRule = 'Merit Criteria ≥ 80.0%',
  finalOutcome = 'Recommended & Approved'
}) => {
  const steps = [
    {
      label: '1. Source Document',
      value: documentTitle,
      icon: <FileText className="w-4 h-4 text-blue-600" />,
      color: 'border-blue-200 bg-blue-50/50'
    },
    {
      label: '2. Extracted Token',
      value: extractedField,
      icon: <Binary className="w-4 h-4 text-indigo-600" />,
      color: 'border-indigo-200 bg-indigo-50/50'
    },
    {
      label: '3. Data Validation',
      value: validationResult,
      icon: <CheckCheck className="w-4 h-4 text-amber-600" />,
      color: 'border-amber-200 bg-amber-50/50'
    },
    {
      label: '4. Verified Record',
      value: verificationSource,
      icon: <ShieldCheck className="w-4 h-4 text-emerald-600" />,
      color: 'border-emerald-200 bg-emerald-50/50'
    },
    {
      label: '5. Evaluated Rule',
      value: scholarshipRule,
      icon: <SlidersHorizontal className="w-4 h-4 text-purple-600" />,
      color: 'border-purple-200 bg-purple-50/50'
    },
    {
      label: '6. Decision Output',
      value: finalOutcome,
      icon: <Award className="w-4 h-4 text-emerald-700" />,
      color: 'border-emerald-300 bg-emerald-100/60 font-semibold'
    }
  ];

  return (
    <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-subtle">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h4 className="text-sm font-semibold text-slate-900 flex items-center">
            <Sparkles className="w-4 h-4 mr-1.5 text-brand-600" />
            Decision Lineage & Traceability Chain
          </h4>
          <p className="text-xs text-slate-500 mt-0.5">
            Transparent mapping from raw document submission to explainable scholarship recommendation
          </p>
        </div>
        <span className="text-[11px] font-mono px-2 py-0.5 bg-slate-100 text-slate-600 rounded">
          AUDITABLE LINEAGE
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-6 gap-2 relative">
        {steps.map((step, index) => (
          <div key={index} className="flex flex-col relative group">
            <div className={`p-3 rounded-lg border text-left h-full transition-all hover:shadow-sm ${step.color}`}>
              <div className="flex items-center space-x-1.5 mb-1.5">
                {step.icon}
                <span className="text-[11px] font-medium text-slate-600">{step.label}</span>
              </div>
              <p className="text-xs font-semibold text-slate-900 line-clamp-2 leading-tight">
                {step.value}
              </p>
            </div>
            {index < steps.length - 1 && (
              <div className="hidden md:flex absolute -right-2.5 top-1/2 -translate-y-1/2 z-10 w-5 h-5 bg-white border border-slate-200 rounded-full items-center justify-center text-slate-400">
                <ArrowRight className="w-3 h-3" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
