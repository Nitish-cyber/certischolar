// src/components/common/InteractiveDocumentViewer.jsx
// Interactive visual marksheet/certificate viewer with interactive OCR bounding boxes and zoom controls

import React, { useState } from 'react';
import { 
  ZoomIn, 
  ZoomOut, 
  RotateCw, 
  Maximize2, 
  Minimize2, 
  Eye, 
  Layers, 
  ShieldCheck, 
  Sparkles,
  QrCode,
  AlertTriangle
} from 'lucide-react';
import { ConfidenceBadge } from './ConfidenceBadge';

export const InteractiveDocumentViewer = ({
  documentId = 'DOC-2026-001',
  documentTitle = 'BTech_Marksheet_2026.pdf',
  activeFieldKey = null,
  onSelectField = () => {},
  highlightInconsistency = true,
  calculatedPercentage = 84.2,
  printedPercentage = 83.5,
  isResolved = false
}) => {
  const [zoomLevel, setZoomLevel] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [showBoundingBoxes, setShowBoundingBoxes] = useState(true);
  const [hoveredRegion, setHoveredRegion] = useState(null);

  const handleZoomIn = () => setZoomLevel(prev => Math.min(prev + 0.15, 1.6));
  const handleZoomOut = () => setZoomLevel(prev => Math.max(prev - 0.15, 0.75));
  const handleRotate = () => setRotation(prev => (prev + 90) % 360);
  const handleReset = () => {
    setZoomLevel(1);
    setRotation(0);
  };

  const regions = [
    { id: 'institution', key: 'institution', label: 'University Name', text: 'NATIONAL INSTITUTE OF ADVANCED TECHNOLOGY', conf: 97.5, top: '4%', left: '8%', width: '84%', height: '5%' },
    { id: 'docType', key: 'documentType', label: 'Classification', text: 'STATEMENT OF GRADES & MARKS — SEMESTER VI', conf: 99.0, top: '10%', left: '12%', width: '76%', height: '4%' },
    { id: 'studentName', key: 'studentName', label: 'Student Name', text: 'Priya Sharma', conf: 99.2, top: '16.5%', left: '22%', width: '28%', height: '3.5%' },
    { id: 'regNo', key: 'registrationNo', label: 'Registration No.', text: 'CSE2024XX', conf: 98.4, top: '16.5%', left: '66%', width: '24%', height: '3.5%' },
    { id: 'programme', key: 'programme', label: 'Programme', text: 'B.Tech Computer Science & Engineering', conf: 98.0, top: '21%', left: '22%', width: '45%', height: '3.5%' },
    { id: 'marksTable', key: 'subjects', label: 'Subject Breakdown (CS-601 to CS-605)', text: '5 Subjects Total: 421 / 500', conf: 96.8, top: '30%', left: '6%', width: '88%', height: '32%' },
    { id: 'totalMarks', key: 'totalMarks', label: 'Total Marks', text: '421 / 500', conf: 98.0, top: '64%', left: '65%', width: '25%', height: '3.5%' },
    { id: 'percentage', key: 'percentage', label: 'Printed Percentage', text: isResolved ? `${calculatedPercentage}% (Confirmed)` : `${printedPercentage}%`, conf: 94.0, top: '68.5%', left: '65%', width: '25%', height: '3.5%', isFlagged: !isResolved }
  ];

  return (
    <div className="flex flex-col h-full bg-slate-900 rounded-xl overflow-hidden border border-slate-800 shadow-xl">
      {/* Viewer Toolbar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-slate-950/80 border-b border-slate-800/80 text-white text-xs">
        <div className="flex items-center space-x-2 truncate">
          <span className="font-mono text-slate-300 truncate max-w-[200px]">{documentTitle}</span>
          <span className="text-[10px] bg-brand-500/20 text-brand-300 border border-brand-500/30 px-2 py-0.5 rounded font-mono">
            Page 1 / 1
          </span>
        </div>

        <div className="flex items-center space-x-1.5">
          <button
            onClick={() => setShowBoundingBoxes(!showBoundingBoxes)}
            className={`p-1.5 rounded transition-colors ${showBoundingBoxes ? 'bg-brand-600 text-white' : 'bg-slate-800 text-slate-400 hover:text-white'}`}
            title="Toggle OCR text bounding boxes"
          >
            <Layers className="w-3.5 h-3.5" />
          </button>
          <div className="h-4 w-px bg-slate-800 mx-1" />
          <button
            onClick={handleZoomOut}
            className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded transition-colors"
            title="Zoom Out"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <span className="text-[11px] font-mono text-slate-400 w-10 text-center">
            {Math.round(zoomLevel * 100)}%
          </span>
          <button
            onClick={handleZoomIn}
            className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded transition-colors"
            title="Zoom In"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={handleRotate}
            className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded transition-colors"
            title="Rotate Document"
          >
            <RotateCw className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={handleReset}
            className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded transition-colors text-[10px] font-mono"
            title="Reset Zoom"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Document View Area */}
      <div className="flex-1 overflow-auto p-6 flex items-center justify-center bg-slate-900/90 relative min-h-[480px]">
        <div
          className="relative transition-transform duration-200 origin-center bg-white text-slate-900 rounded shadow-2xl overflow-hidden select-none"
          style={{
            transform: `scale(${zoomLevel}) rotate(${rotation}deg)`,
            width: '620px',
            minHeight: '840px',
            fontFamily: 'serif'
          }}
        >
          {/* Authentic Document Watermark */}
          <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none text-9xl font-bold font-sans rotate-[-30deg]">
            NIAT
          </div>

          {/* Document Header */}
          <div className="p-8 pb-4 text-center border-b-2 border-slate-800/80">
            <div className="w-12 h-12 mx-auto mb-2 rounded-full border-2 border-brand-900 flex items-center justify-center bg-brand-50">
              <ShieldCheck className="w-7 h-7 text-brand-900" />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900 uppercase font-sans">
              National Institute of Advanced Technology
            </h1>
            <p className="text-xs text-slate-600 tracking-wider uppercase font-sans mt-0.5">
              (An Institution of National Importance • Established Under Act of Parliament)
            </p>
            <div className="mt-3 py-1 px-4 bg-slate-100 border border-slate-300 inline-block font-sans text-xs font-semibold tracking-wide uppercase">
              Statement of Grades & Marks — Semester VI Examinations (2026)
            </div>
          </div>

          {/* Student Profile Metadata Box */}
          <div className="p-6 pb-4 font-sans text-xs border-b border-slate-200 grid grid-cols-2 gap-y-2 text-slate-800">
            <div>
              <span className="text-slate-500 font-normal">Candidate Name: </span>
              <span className="font-bold text-slate-950">Priya Sharma</span>
            </div>
            <div>
              <span className="text-slate-500 font-normal">Registration No: </span>
              <span className="font-bold text-slate-950 font-mono">CSE2024XX</span>
            </div>
            <div>
              <span className="text-slate-500 font-normal">Academic Programme: </span>
              <span className="font-semibold text-slate-900">B.Tech Computer Science & Engineering</span>
            </div>
            <div>
              <span className="text-slate-500 font-normal">Academic Cycle: </span>
              <span className="font-semibold text-slate-900">2025 – 2026</span>
            </div>
          </div>

          {/* Subject Marks Table */}
          <div className="p-6 font-sans">
            <table className="w-full text-left text-xs border-collapse border border-slate-300">
              <thead>
                <tr className="bg-slate-100 text-slate-700 font-semibold border-b border-slate-300">
                  <th className="p-2 border-r border-slate-300">Code</th>
                  <th className="p-2 border-r border-slate-300">Subject Name</th>
                  <th className="p-2 text-center border-r border-slate-300">Max Marks</th>
                  <th className="p-2 text-center border-r border-slate-300">Marks Obtained</th>
                  <th className="p-2 text-center">Grade / Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-800">
                <tr>
                  <td className="p-2 font-mono border-r border-slate-200">CS-601</td>
                  <td className="p-2 border-r border-slate-200">Advanced Algorithms & Optimization</td>
                  <td className="p-2 text-center font-mono border-r border-slate-200">100</td>
                  <td className="p-2 text-center font-mono font-bold border-r border-slate-200">82</td>
                  <td className="p-2 text-center font-semibold text-emerald-700">A / Pass</td>
                </tr>
                <tr>
                  <td className="p-2 font-mono border-r border-slate-200">CS-602</td>
                  <td className="p-2 border-r border-slate-200">Distributed Systems & Fault Tolerance</td>
                  <td className="p-2 text-center font-mono border-r border-slate-200">100</td>
                  <td className="p-2 text-center font-mono font-bold border-r border-slate-200">91</td>
                  <td className="p-2 text-center font-semibold text-emerald-700">A+ / Pass</td>
                </tr>
                <tr>
                  <td className="p-2 font-mono border-r border-slate-200">CS-603</td>
                  <td className="p-2 border-r border-slate-200">Machine Learning & Artificial Intelligence</td>
                  <td className="p-2 text-center font-mono border-r border-slate-200">100</td>
                  <td className="p-2 text-center font-mono font-bold border-r border-slate-200">76</td>
                  <td className="p-2 text-center font-semibold text-emerald-700">B+ / Pass</td>
                </tr>
                <tr>
                  <td className="p-2 font-mono border-r border-slate-200">CS-604</td>
                  <td className="p-2 border-r border-slate-200">Cloud Computing Architecture</td>
                  <td className="p-2 text-center font-mono border-r border-slate-200">100</td>
                  <td className="p-2 text-center font-mono font-bold border-r border-slate-200">88</td>
                  <td className="p-2 text-center font-semibold text-emerald-700">A / Pass</td>
                </tr>
                <tr>
                  <td className="p-2 font-mono border-r border-slate-200">CS-605</td>
                  <td className="p-2 border-r border-slate-200">Information & Network Security</td>
                  <td className="p-2 text-center font-mono border-r border-slate-200">100</td>
                  <td className="p-2 text-center font-mono font-bold border-r border-slate-200">84</td>
                  <td className="p-2 text-center font-semibold text-emerald-700">A / Pass</td>
                </tr>
              </tbody>
            </table>

            {/* Calculations & Aggregate Summary */}
            <div className="mt-4 pt-3 border-t-2 border-slate-800 flex justify-between items-start text-xs font-sans">
              <div className="text-slate-600 space-y-1">
                <p>Result: <span className="font-bold text-slate-900">First Class with Distinction</span></p>
                <p>Date of Issue: <span className="font-mono text-slate-800">12 August 2026</span></p>
                <p className="text-[10px] text-slate-400 font-mono">Serial No: NIAT-2026-X99-VERIFIED</p>
              </div>

              <div className="w-64 bg-slate-50 border border-slate-300 p-2.5 rounded text-right space-y-1">
                <div className="flex justify-between">
                  <span className="text-slate-600">Total Marks:</span>
                  <span className="font-mono font-bold text-slate-900">421 / 500</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-600">Aggregate Percentage:</span>
                  <span className={`font-mono font-bold px-1.5 py-0.5 rounded text-sm ${!isResolved ? 'bg-amber-100 text-amber-900 border border-amber-300' : 'bg-emerald-100 text-emerald-900'}`}>
                    {isResolved ? `${calculatedPercentage}%` : `${printedPercentage}%`}
                  </span>
                </div>
                {!isResolved && highlightInconsistency && (
                  <div className="text-[10px] text-amber-700 font-sans flex items-center justify-end">
                    <AlertTriangle className="w-3 h-3 mr-0.5 text-amber-600" />
                    Printed value differs from sum (84.2%)
                  </div>
                )}
              </div>
            </div>

            {/* Signatures & Seal */}
            <div className="mt-10 flex justify-between items-end text-xs font-sans text-slate-700 pt-6 border-t border-slate-200">
              <div className="flex items-center space-x-2">
                <div className="w-12 h-12 border border-slate-400 bg-slate-50 p-1 flex items-center justify-center rounded">
                  <QrCode className="w-9 h-9 text-slate-800" />
                </div>
                <div className="text-[10px] leading-tight text-slate-500 font-mono">
                  <div>NIAT SECURE SEAL</div>
                  <div>SHA-256 VERIFIED</div>
                </div>
              </div>

              <div className="text-center">
                <div className="w-28 border-b border-slate-400 mb-1 font-serif italic text-slate-600">
                  R.K. Sengupta
                </div>
                <div className="text-[10px] uppercase font-semibold text-slate-600">
                  Controller of Examinations
                </div>
              </div>
            </div>
          </div>

          {/* Interactive OCR Bounding Boxes Layer */}
          {showBoundingBoxes && (
            <div className="absolute inset-0 pointer-events-none">
              {regions.map((reg) => {
                const isSelected = activeFieldKey === reg.key;
                const isHovered = hoveredRegion === reg.id;
                const isFlagged = reg.isFlagged;

                return (
                  <div
                    key={reg.id}
                    onClick={() => onSelectField(reg.key)}
                    onMouseEnter={() => setHoveredRegion(reg.id)}
                    onMouseLeave={() => setHoveredRegion(null)}
                    className={`absolute pointer-events-auto cursor-pointer transition-all rounded-xs ${
                      isSelected
                        ? 'border-2 border-brand-600 bg-brand-500/20 shadow-md ring-2 ring-brand-500/40'
                        : isFlagged
                        ? 'border-2 border-amber-500 bg-amber-500/15 animate-pulse'
                        : isHovered
                        ? 'border-2 border-indigo-500 bg-indigo-500/20 shadow-sm'
                        : 'border border-blue-400/50 hover:border-brand-500 bg-blue-400/5'
                    }`}
                    style={{
                      top: reg.top,
                      left: reg.left,
                      width: reg.width,
                      height: reg.height
                    }}
                    title={`${reg.label}: ${reg.text} (Confidence: ${reg.conf}%)`}
                  >
                    {(isSelected || isHovered || isFlagged) && (
                      <div className="absolute bottom-full left-0 mb-1 bg-slate-900 text-white text-[10px] font-sans px-2 py-0.5 rounded shadow-lg whitespace-nowrap z-30 flex items-center space-x-1.5 pointer-events-none">
                        <span className="font-semibold">{reg.label}</span>
                        <span className="text-slate-300 font-mono">[{reg.conf}%]</span>
                        {isFlagged && <span className="text-amber-300 font-bold">⚠ REVIEW</span>}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Viewer Footer Status Bar */}
      <div className="px-4 py-2 bg-slate-950 text-slate-400 text-[11px] font-mono flex items-center justify-between border-t border-slate-800">
        <div className="flex items-center space-x-3">
          <span className="flex items-center text-emerald-400">
            <ShieldCheck className="w-3.5 h-3.5 mr-1" />
            247 OCR Regions Extracted
          </span>
          <span className="text-slate-600">•</span>
          <span>Mean Confidence: 96.4%</span>
        </div>
        <div className="text-slate-500 text-[10px]">
          Click any highlighted region on document to inspect field extraction
        </div>
      </div>
    </div>
  );
};
