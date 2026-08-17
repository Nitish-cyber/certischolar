// src/components/common/StatusBadge.jsx
import React from 'react';
import { 
  CheckCircle2, 
  AlertTriangle, 
  Clock, 
  XCircle, 
  FileText, 
  CheckCheck,
  ShieldCheck
} from 'lucide-react';

export const StatusBadge = ({ status = 'Pending', size = 'md' }) => {
  let style = 'bg-slate-100 text-slate-700 border-slate-200';
  let icon = <Clock className="w-3.5 h-3.5 mr-1 text-slate-500" />;

  switch (status) {
    case 'Verified':
    case 'Verified by Authorised Source':
    case 'Verified by Authorised Source (Simulated)':
    case 'Simulated Verification Supported':
    case 'Approved':
    case 'Recommended':
    case 'Passed':
    case 'Resolved & Passed':
    case 'Passed (Resolved by Officer)':
    case 'Corrected & Confirmed':
    case 'Completed':
      style = 'bg-emerald-50 text-emerald-800 border-emerald-200 font-medium';
      icon = <CheckCircle2 className="w-3.5 h-3.5 mr-1 text-emerald-600" />;
      break;

    case 'Requires Review':
    case 'Review Required':
    case 'Warning':
    case 'Low Confidence':
    case 'Inconsistency Detected':
    case 'Under Review':
    case 'Manual Review':
    case 'Correction Required':
      style = 'bg-amber-50 text-amber-800 border-amber-200 font-medium';
      icon = <AlertTriangle className="w-3.5 h-3.5 mr-1 text-amber-600" />;
      break;

    case 'Verification Pending':
    case 'Pending':
    case 'Processing':
    case 'Draft':
    case 'Uploading':
    case 'OCR Completed':
    case 'Extracted':
      style = 'bg-blue-50 text-blue-800 border-blue-200';
      icon = <Clock className="w-3.5 h-3.5 mr-1 text-blue-600" />;
      break;

    case 'Rejected':
    case 'Failed':
    case 'Not Recommended':
    case 'Not Eligible':
      style = 'bg-rose-50 text-rose-800 border-rose-200 font-medium';
      icon = <XCircle className="w-3.5 h-3.5 mr-1 text-rose-600" />;
      break;

    default:
      style = 'bg-slate-100 text-slate-700 border-slate-200';
      icon = <FileText className="w-3.5 h-3.5 mr-1 text-slate-500" />;
  }

  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-xs px-2.5 py-1',
    lg: 'text-sm px-3 py-1.5'
  };

  return (
    <span className={`inline-flex items-center border rounded-full font-medium ${sizeClasses[size]} ${style}`}>
      {icon}
      <span>{status}</span>
    </span>
  );
};
