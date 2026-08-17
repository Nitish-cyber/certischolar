// src/pages/ReportsPage.jsx
// Official Institutional Dossiers and PDF/CSV Export Hub

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { reportService } from '../services/reportService';
import { ExportReportModal } from '../components/common/ExportReportModal';
import { 
  FileSpreadsheet, 
  Printer, 
  Download, 
  Eye, 
  ShieldCheck, 
  Award, 
  Building,
  Sparkles
} from 'lucide-react';

export const ReportsPage = () => {
  const reports = reportService.getReports();
  const [selectedReport, setSelectedReport] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenPreview = (report) => {
    setSelectedReport(report);
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-xs text-slate-500 font-mono">
            <span>INSTITUTIONAL ARCHIVES</span>
            <span>•</span>
            <span>COMMITTEE & AUDIT DOSSIERS</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 mt-1">Official Institutional Reports</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Print-ready student assessment dossiers, verification audit summaries, and scholarship disbursement reports.
          </p>
        </div>
      </div>

      {/* Reports Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reports.map((rep) => (
          <div
            key={rep.id}
            className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between space-y-4 text-xs hover:shadow-md transition-all"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between">
                <div className="p-2.5 bg-slate-900 text-white rounded-xl">
                  <FileSpreadsheet className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-mono font-bold px-2.5 py-1 bg-slate-100 text-slate-700 rounded-full">
                  {rep.type}
                </span>
              </div>

              <div>
                <span className="text-[10px] font-mono text-slate-400 block">{rep.id}</span>
                <h3 className="text-base font-bold text-slate-900">{rep.title}</h3>
                <div className="text-xs font-semibold text-brand-700 mt-0.5">
                  Scope: {rep.studentName || rep.period}
                </div>
              </div>

              <p className="text-slate-600 text-xs leading-relaxed">
                {rep.summary}
              </p>

              {/* Metrics Summary */}
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1 font-mono text-[11px]">
                {Object.entries(rep.metrics || {}).slice(0, 3).map(([k, v], idx) => (
                  <div key={idx} className="flex justify-between">
                    <span className="text-slate-500 capitalize">{k.replace(/([A-Z])/g, ' $1')}:</span>
                    <span className="font-bold text-slate-900">{String(v)}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
              <button
                onClick={() => reportService.exportCSV(rep.id)}
                className="px-3 py-1.5 border border-slate-300 text-slate-700 hover:bg-slate-50 rounded-lg font-semibold text-xs flex items-center space-x-1"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export CSV</span>
              </button>

              <button
                onClick={() => handleOpenPreview(rep)}
                className="px-4 py-1.5 bg-brand-600 hover:bg-brand-700 text-white rounded-lg font-bold text-xs flex items-center space-x-1.5 shadow-xs"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Preview & Print PDF</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      <ExportReportModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        report={selectedReport}
      />
    </div>
  );
};
