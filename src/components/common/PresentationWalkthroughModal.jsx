// src/components/common/PresentationWalkthroughModal.jsx
// Flagship 12-step structured presentation runner for institutional presentation to Deans & Scholarship committees

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { 
  Play, 
  ChevronRight, 
  ChevronLeft, 
  X, 
  Sparkles, 
  CheckCircle2, 
  FileText, 
  AlertTriangle, 
  ShieldCheck, 
  Award, 
  FileSpreadsheet, 
  History,
  Zap,
  ArrowUpRight
} from 'lucide-react';

export const PresentationWalkthroughModal = ({ isOpen, onClose }) => {
  const { isPresentationOpen, setIsPresentationOpen, addToast } = useApp();
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);

  if (!isOpen && !isPresentationOpen) return null;

  const steps = [
    {
      stepNumber: 1,
      title: 'Step 1: Student Uploads Document',
      targetRoute: '/documents/upload',
      role: 'Student (Priya Sharma)',
      icon: <FileText className="w-5 h-5 text-blue-600" />,
      description: 'Priya Sharma submits her Semester VI Marksheet (BTech_Marksheet_2026.pdf) via the drag-and-drop institutional portal.',
      authorityInsight: 'Eliminates physical document queueing and sets up end-to-end digital tracking.',
      actionLabel: 'Go to Upload Center',
      autoAction: () => {
        navigate('/documents/upload');
      }
    },
    {
      stepNumber: 2,
      title: 'Step 2: AI Document Classification',
      targetRoute: '/documents/DOC-2026-001',
      role: 'System Automated Worker',
      icon: <Zap className="w-5 h-5 text-indigo-600" />,
      description: 'The platform identifies the file type as "Marksheet" with 98% confidence and determines the required schema.',
      authorityInsight: 'Ensures correct validation rules and extraction pipelines are dynamically attached.',
      actionLabel: 'View Classified Document',
      autoAction: () => {
        navigate('/documents/DOC-2026-001');
      }
    },
    {
      stepNumber: 3,
      title: 'Step 3: OCR Text Extraction',
      targetRoute: '/ocr/DOC-2026-001',
      role: 'System Automated Worker',
      icon: <Sparkles className="w-5 h-5 text-purple-600" />,
      description: 'Extracts 247 text regions, student metadata, individual subject marks (CS-601 to CS-605), and institutional signatures.',
      authorityInsight: 'Replaces manual data-entry by college staff, drastically reducing processing time.',
      actionLabel: 'Inspect OCR Bounding Boxes',
      autoAction: () => {
        navigate('/ocr/DOC-2026-001');
      }
    },
    {
      stepNumber: 4,
      title: 'Step 4: Confidence Scoring',
      targetRoute: '/ocr/DOC-2026-001',
      role: 'System Automated Worker',
      icon: <ShieldCheck className="w-5 h-5 text-emerald-600" />,
      description: 'Student Name is 99.2%, Registration is 98.4%. Aggregate Percentage is 94.0% with a review flag.',
      authorityInsight: 'Responsible AI: System never silently guesses low or conflicting values—it displays confidence explicitly.',
      actionLabel: 'Check Confidence Breakdown',
      autoAction: () => {
        navigate('/ocr/DOC-2026-001');
      }
    },
    {
      stepNumber: 5,
      title: 'Step 5: Academic Calculation Verification',
      targetRoute: '/validation/DOC-2026-001',
      role: 'Validation Engine',
      icon: <AlertTriangle className="w-5 h-5 text-amber-600" />,
      description: 'System sums subject marks (82 + 91 + 76 + 88 + 84 = 421 / 500 = 84.2%) and detects mismatch with printed 83.5%.',
      authorityInsight: 'Prevents calculation errors and typographical discrepancies from silently impacting student outcomes.',
      actionLabel: 'View Calculation Mismatch',
      autoAction: () => {
        navigate('/validation/DOC-2026-001');
      }
    },
    {
      stepNumber: 6,
      title: 'Step 6: Officer Manual Review',
      targetRoute: '/review',
      role: 'Verification Officer',
      icon: <ShieldCheck className="w-5 h-5 text-blue-600" />,
      description: 'Verification Officer opens the flagged case in split-screen: document on left, extracted data on right.',
      authorityInsight: 'Human-in-the-loop decision governance: AI supports document review but officer retains authority.',
      actionLabel: 'Open Review Workspace',
      autoAction: () => {
        navigate('/review');
      }
    },
    {
      stepNumber: 7,
      title: 'Step 7: Extracted Value Correction',
      targetRoute: '/documents/DOC-2026-001',
      role: 'Verification Officer',
      icon: <CheckCircle2 className="w-5 h-5 text-emerald-600" />,
      description: 'Officer confirms 84.2% calculated sum and records justification: "Printed value visually confirmed; typographical error on paper."',
      authorityInsight: 'All corrections create an immutable audit record with timestamps, before/after values, and officer ID.',
      actionLabel: 'Inspect Corrected Field',
      autoAction: () => {
        navigate('/documents/DOC-2026-001');
      }
    },
    {
      stepNumber: 8,
      title: 'Step 8: Simulated Provider Verification',
      targetRoute: '/verification/DOC-2026-001',
      role: 'Authorised Provider Gateway',
      icon: <ShieldCheck className="w-5 h-5 text-indigo-600" />,
      description: 'Simulated API query matches institutional credential registry NIAT-2026-X99 and validates SHA-256 hash.',
      authorityInsight: 'Prototype simulates state/national verification APIs without claiming unverified authenticity.',
      actionLabel: 'View Verification Record',
      autoAction: () => {
        navigate('/verification/DOC-2026-001');
      }
    },
    {
      stepNumber: 9,
      title: 'Step 9: Scholarship Rule Evaluation',
      targetRoute: '/scholarships/SCH-001',
      role: 'Scholarship Rule Engine',
      icon: <Award className="w-5 h-5 text-purple-600" />,
      description: 'Merit Scholarship rules evaluated: Percentage (84.2% ≥ 80.0%) AND Marksheet Verified AND Active Enrollment.',
      authorityInsight: 'Configurable institutional rule engine with transparent boolean logic.',
      actionLabel: 'Inspect Scholarship Rules',
      autoAction: () => {
        navigate('/scholarships/SCH-001');
      }
    },
    {
      stepNumber: 10,
      title: 'Step 10: Explainable Recommendation',
      targetRoute: '/recommendations/REC-2026-001',
      role: 'Scholarship Officer',
      icon: <Sparkles className="w-5 h-5 text-emerald-600" />,
      description: 'Displays 5-point plain-language rationale breakdown: "Why is Priya Sharma recommended for Merit Scholarship 2026?"',
      authorityInsight: 'Full transparency: Eliminates "black-box" decisions for scholarship committees and auditing bodies.',
      actionLabel: 'View Explainable Rationale',
      autoAction: () => {
        navigate('/recommendations/REC-2026-001');
      }
    },
    {
      stepNumber: 11,
      title: 'Step 11: Final Institutional Report',
      targetRoute: '/reports',
      role: 'Committee / Administration',
      icon: <FileSpreadsheet className="w-5 h-5 text-slate-700" />,
      description: 'Generates comprehensive printable Student Assessment Dossier & Scholarship Allocation Summary for official archival.',
      authorityInsight: 'Executive-ready reporting ready for committee review, Dean approvals, and CSV exports.',
      actionLabel: 'View Generated Dossier',
      autoAction: () => {
        navigate('/reports');
      }
    },
    {
      stepNumber: 12,
      title: 'Step 12: Immutable Audit Trail',
      targetRoute: '/audit',
      role: 'System Governance / Auditor',
      icon: <History className="w-5 h-5 text-slate-900" />,
      description: 'Complete chronological history of uploads, OCR runs, arithmetic mismatch detections, officer corrections, and approvals.',
      authorityInsight: '100% auditable lifecycle satisfying university compliance and accreditation standards.',
      actionLabel: 'View Full Audit Trail',
      autoAction: () => {
        navigate('/audit');
      }
    }
  ];

  const current = steps[currentStep];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      const nextStepIndex = currentStep + 1;
      setCurrentStep(nextStepIndex);
      steps[nextStepIndex].autoAction();
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      const prevStepIndex = currentStep - 1;
      setCurrentStep(prevStepIndex);
      steps[prevStepIndex].autoAction();
    }
  };

  const handleJumpToStep = (index) => {
    setCurrentStep(index);
    steps[index].autoAction();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-2xl w-full overflow-hidden flex flex-col max-h-[90vh]">
        {/* Top Header */}
        <div className="px-6 py-4 bg-slate-950 text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center space-x-2.5">
            <div className="p-2 bg-brand-600 rounded-xl text-white">
              <Play className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white flex items-center">
                Presentation Mode — 12-Step Authority Walkthrough
              </h2>
              <p className="text-xs text-slate-400">
                AI-Assisted Certificate Verification & Scholarship Decision Support
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              if (onClose) onClose();
              setIsPresentationOpen(false);
            }}
            className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Progress Bar */}
        <div className="px-6 py-2.5 bg-slate-900 text-slate-300 text-xs flex items-center justify-between border-b border-slate-800 overflow-x-auto gap-1">
          {steps.map((s, idx) => (
            <button
              key={idx}
              onClick={() => handleJumpToStep(idx)}
              className={`w-7 h-7 rounded-full text-xs font-semibold shrink-0 transition-all flex items-center justify-center ${
                idx === currentStep
                  ? 'bg-brand-500 text-white ring-2 ring-brand-300 ring-offset-2 ring-offset-slate-900'
                  : idx < currentStep
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
              }`}
              title={s.title}
            >
              {idx + 1}
            </button>
          ))}
        </div>

        {/* Main Step Content */}
        <div className="p-6 space-y-5 overflow-y-auto flex-1 text-xs">
          <div className="flex items-start justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2.5 bg-brand-50 border border-brand-200 rounded-xl">
                {current.icon}
              </div>
              <div>
                <span className="text-[11px] font-mono font-semibold px-2 py-0.5 bg-slate-100 text-slate-700 rounded uppercase">
                  Active Persona: {current.role}
                </span>
                <h3 className="text-lg font-bold text-slate-900 mt-1">
                  {current.title}
                </h3>
              </div>
            </div>
            <span className="text-xs font-mono text-slate-400">
              {currentStep + 1} of {steps.length}
            </span>
          </div>

          <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
            <h4 className="font-semibold text-slate-900 text-xs">Workflow Action:</h4>
            <p className="text-slate-700 text-sm leading-relaxed">
              {current.description}
            </p>
          </div>

          <div className="p-4 bg-blue-50/80 border border-blue-200 rounded-xl flex items-start space-x-3 text-blue-950">
            <Sparkles className="w-5 h-5 text-brand-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-xs uppercase tracking-wide text-brand-800">
                Institutional Authority Insight (Dean / Committee):
              </span>
              <p className="text-xs text-blue-900 mt-1 leading-relaxed">
                {current.authorityInsight}
              </p>
            </div>
          </div>
        </div>

        {/* Modal Controls */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <button
            onClick={handlePrev}
            disabled={currentStep === 0}
            className="px-4 py-2 border border-slate-300 text-slate-700 rounded-xl font-medium hover:bg-white disabled:opacity-40 disabled:cursor-not-allowed flex items-center space-x-1.5"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Previous</span>
          </button>

          <button
            onClick={() => {
              current.autoAction();
              if (onClose) onClose();
              setIsPresentationOpen(false);
            }}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-xl font-medium text-xs flex items-center space-x-1.5"
          >
            <span>{current.actionLabel}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={handleNext}
            disabled={currentStep === steps.length - 1}
            className="px-5 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl font-semibold disabled:opacity-40 disabled:cursor-not-allowed flex items-center space-x-1.5 shadow-sm"
          >
            <span>Next Step</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
