// src/pages/SecurityPage.jsx
// Security, data governance, and role-based access control matrix (RBAC)

import React from 'react';
import { 
  ShieldCheck, 
  Lock, 
  Key, 
  UserCheck, 
  Check, 
  X, 
  FileText, 
  Eye, 
  Sparkles 
} from 'lucide-react';

export const SecurityPage = () => {
  const permissionsMatrix = [
    { feature: 'Upload Academic Documents', student: true, verOfficer: true, schOfficer: false, admin: true },
    { feature: 'View Own Submitted Documents', student: true, verOfficer: true, schOfficer: true, admin: true },
    { feature: 'Inspect OCR Bounding Boxes & Confidence', student: true, verOfficer: true, schOfficer: true, admin: true },
    { feature: 'Edit Extracted Field (Correction Override)', student: false, verOfficer: true, schOfficer: false, admin: true },
    { feature: 'Trigger Verification Provider Check', student: false, verOfficer: true, schOfficer: true, admin: true },
    { feature: 'Resolve Arithmetic Inconsistencies', student: false, verOfficer: true, schOfficer: false, admin: true },
    { feature: 'Evaluate Scholarship Rule Engines', student: true, verOfficer: true, schOfficer: true, admin: true },
    { feature: 'Approve / Reject Scholarship Recommendations', student: false, verOfficer: false, schOfficer: true, admin: true },
    { feature: 'Configure Confidence Thresholds & Rules', student: false, verOfficer: false, schOfficer: false, admin: true },
    { feature: 'Export Institutional Archival Dossiers', student: true, verOfficer: true, schOfficer: true, admin: true }
  ];

  return (
    <div className="space-y-6 max-w-5xl mx-auto text-xs">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-slate-500 font-mono">
            <span>GOVERNANCE & COMPLIANCE</span>
            <span>•</span>
            <span>DATA PRIVACY & ACCESS POLICIES</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 mt-1">Security & Access Control Matrix</h1>
          <p className="text-slate-500 mt-0.5">
            Role-based segregation of duties protecting student privacy, academic integrity, and auditability.
          </p>
        </div>

        <div className="flex items-center space-x-2 font-mono">
          <span className="px-3 py-1.5 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-xl font-bold flex items-center space-x-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Simulated RBAC Enforced</span>
          </span>
        </div>
      </div>

      {/* Access Control Matrix (Section 51) */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
        <h3 className="font-bold text-slate-900 text-sm">Role-Based Access Control (RBAC) Matrix</h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border border-slate-200 rounded-xl overflow-hidden">
            <thead className="bg-slate-100 text-slate-700 font-semibold border-b border-slate-200">
              <tr>
                <th className="p-3 pl-4">Platform Capability / Action</th>
                <th className="p-3 text-center">Student</th>
                <th className="p-3 text-center">Verification Officer</th>
                <th className="p-3 text-center">Scholarship Officer</th>
                <th className="p-3 text-center pr-4">Administrator</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-800">
              {permissionsMatrix.map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50/70">
                  <td className="p-3 pl-4 font-semibold text-slate-900">{row.feature}</td>
                  
                  <td className="p-3 text-center">
                    {row.student ? (
                      <Check className="w-4 h-4 text-emerald-600 mx-auto" />
                    ) : (
                      <span className="text-slate-300 font-mono">—</span>
                    )}
                  </td>

                  <td className="p-3 text-center">
                    {row.verOfficer ? (
                      <Check className="w-4 h-4 text-emerald-600 mx-auto" />
                    ) : (
                      <span className="text-slate-300 font-mono">—</span>
                    )}
                  </td>

                  <td className="p-3 text-center">
                    {row.schOfficer ? (
                      <Check className="w-4 h-4 text-emerald-600 mx-auto" />
                    ) : (
                      <span className="text-slate-300 font-mono">—</span>
                    )}
                  </td>

                  <td className="p-3 text-center pr-4">
                    {row.admin ? (
                      <Check className="w-4 h-4 text-emerald-600 mx-auto" />
                    ) : (
                      <span className="text-slate-300 font-mono">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
