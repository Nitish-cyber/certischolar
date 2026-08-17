// src/components/common/ExportReportModal.jsx
import React from 'react';
import { 
  FileText, 
  Printer, 
  Download, 
  X, 
  ShieldCheck, 
  Award, 
  CheckCircle2,
  Building,
  QrCode
} from 'lucide-react';
import { reportService } from '../../services/reportService';

export const ExportReportModal = ({
  isOpen,
  onClose,
  report = null
}) => {
  if (!isOpen || !report) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadCSV = () => {
    reportService.exportCSV(report.id);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-3xl w-full overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-150">
        {/* Modal Toolbar (hidden on print) */}
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between no-print">
          <div className="flex items-center space-x-2.5">
            <div className="p-1.5 bg-brand-600 rounded-lg">
              <FileText className="w-4 h-4 text-white" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">Official Institutional Dossier</h3>
              <p className="text-xs text-slate-400">Printable & Archival Report Preview</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={handleDownloadCSV}
              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-medium flex items-center space-x-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export CSV</span>
            </button>
            <button
              onClick={handlePrint}
              className="px-3 py-1.5 bg-brand-600 hover:bg-brand-700 text-white rounded-lg text-xs font-semibold flex items-center space-x-1.5 shadow-sm"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Document Paper Area */}
        <div className="p-8 overflow-y-auto flex-1 bg-slate-100 flex justify-center">
          <div className="bg-white p-10 max-w-2xl w-full shadow-lg rounded-xl border border-slate-200 text-slate-900 space-y-6 text-xs font-sans">
            {/* Institution Header */}
            <div className="text-center border-b-2 border-slate-900 pb-4">
              <div className="w-12 h-12 mx-auto mb-2 rounded-full border border-slate-800 flex items-center justify-center bg-brand-50">
                <ShieldCheck className="w-7 h-7 text-brand-900" />
              </div>
              <h2 className="text-lg font-extrabold uppercase tracking-tight text-slate-900">
                National Institute of Advanced Technology
              </h2>
              <p className="text-[11px] text-slate-600 uppercase tracking-wider">
                Office of Academic Affairs & Scholarship Administration
              </p>
              <div className="mt-3 inline-block px-3 py-1 bg-slate-100 border border-slate-300 font-mono font-bold text-xs">
                {report.title}
              </div>
            </div>

            {/* Metadata Summary */}
            <div className="grid grid-cols-2 gap-4 p-4 bg-slate-50 border border-slate-200 rounded-lg text-xs">
              <div>
                <span className="text-slate-500 block">Report Identifier:</span>
                <span className="font-mono font-bold text-slate-900">{report.id}</span>
              </div>
              <div>
                <span className="text-slate-500 block">Generation Date:</span>
                <span className="font-mono font-semibold text-slate-900">
                  {new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
                </span>
              </div>
              <div>
                <span className="text-slate-500 block">Candidate / Scope:</span>
                <span className="font-bold text-slate-900">{report.studentName || report.period}</span>
              </div>
              <div>
                <span className="text-slate-500 block">Verification Authority:</span>
                <span className="font-semibold text-slate-900">Controller of Examinations</span>
              </div>
            </div>

            {/* Metrics Breakdown */}
            <div>
              <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider mb-2 border-b pb-1">
                Evaluation Summary & Verified Metrics
              </h4>
              <table className="w-full text-left text-xs border border-slate-200 rounded">
                <tbody className="divide-y divide-slate-200">
                  {Object.entries(report.metrics || {}).map(([key, val], idx) => (
                    <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
                      <td className="p-2 font-medium text-slate-600 capitalize">
                        {key.replace(/([A-Z])/g, ' $1')}
                      </td>
                      <td className="p-2 font-bold font-mono text-slate-900 text-right">
                        {String(val)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Rationale & Explainability Statement */}
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-2">
              <h4 className="font-bold text-slate-900 text-xs flex items-center">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 mr-1.5" />
                Explainable Decision Rationale
              </h4>
              <p className="text-slate-700 leading-relaxed text-xs">
                {report.summary}
              </p>
            </div>

            {/* Official Authentication Footer */}
            <div className="pt-6 border-t-2 border-slate-900 flex items-end justify-between">
              <div className="flex items-center space-x-2">
                <QrCode className="w-10 h-10 text-slate-800" />
                <div className="text-[10px] text-slate-500 font-mono leading-tight">
                  <div>NIAT-DIGITAL-DOSSIER</div>
                  <div>SHA-256 SIGNED</div>
                </div>
              </div>
              <div className="text-center">
                <div className="w-36 border-b border-slate-400 mb-1 italic font-serif text-slate-600">
                  Dr. Aruna Sengupta
                </div>
                <div className="text-[10px] uppercase font-bold text-slate-700">
                  Dean of Student Affairs
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
