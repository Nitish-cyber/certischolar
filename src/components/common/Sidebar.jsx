// src/components/common/Sidebar.jsx
import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useApp, ROLES } from '../../context/AppContext';
import { 
  LayoutDashboard, 
  Files, 
  UploadCloud, 
  Scan, 
  TableProperties, 
  CheckCheck, 
  ShieldCheck, 
  SlidersHorizontal, 
  Award, 
  FileSpreadsheet, 
  History, 
  Settings, 
  ShieldAlert, 
  Play, 
  UserCheck, 
  Sparkles,
  ChevronRight,
  BookOpen
} from 'lucide-react';

export const Sidebar = () => {
  const { currentRole, setIsPresentationOpen, documents, auditLogs } = useApp();
  const location = useLocation();

  const requiresReviewCount = documents.filter(d => d.status === 'Requires Review' || d.validationStatus === 'Warning').length;
  const verificationPendingCount = documents.filter(d => d.verificationStatus.includes('Pending')).length;

  const navSections = [
    {
      group: 'Core Processing',
      items: [
        { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
        { 
          name: 'Documents', 
          path: '/documents', 
          icon: <Files className="w-4 h-4" />,
          badge: requiresReviewCount > 0 ? `${requiresReviewCount} review` : null,
          badgeColor: 'bg-amber-100 text-amber-800'
        },
        { name: 'Upload Center', path: '/documents/upload', icon: <UploadCloud className="w-4 h-4" /> },
        { name: 'OCR & Bounding Boxes', path: '/ocr', icon: <Scan className="w-4 h-4" /> },
        { name: 'Extracted Fields', path: '/extraction', icon: <TableProperties className="w-4 h-4" /> }
      ]
    },
    {
      group: 'Validation & Authority Check',
      items: [
        { 
          name: 'Validation & Calculations', 
          path: '/validation', 
          icon: <CheckCheck className="w-4 h-4" />,
          badge: '84.2% check',
          badgeColor: 'bg-indigo-100 text-indigo-800'
        },
        { 
          name: 'Simulated Verification', 
          path: '/verification', 
          icon: <ShieldCheck className="w-4 h-4" />,
          badge: verificationPendingCount > 0 ? `${verificationPendingCount} queue` : null,
          badgeColor: 'bg-blue-100 text-blue-800'
        },
        { 
          name: 'Manual Review Center', 
          path: '/review', 
          icon: <UserCheck className="w-4 h-4" />,
          badge: requiresReviewCount > 0 ? `${requiresReviewCount}` : null,
          badgeColor: 'bg-amber-500 text-white'
        }
      ]
    },
    {
      group: 'Scholarship Decision Support',
      items: [
        { name: 'Scholarship Programs', path: '/scholarships', icon: <Award className="w-4 h-4" /> },
        { name: 'Eligibility Analysis', path: '/eligibility', icon: <SlidersHorizontal className="w-4 h-4" /> },
        { 
          name: 'Explainable Recommendations', 
          path: '/recommendations', 
          icon: <Sparkles className="w-4 h-4 text-brand-600" />,
          badge: 'Explainable',
          badgeColor: 'bg-emerald-100 text-emerald-800 font-bold'
        }
      ]
    },
    {
      group: 'Governance & Compliance',
      items: [
        { name: 'Official Dossiers & Reports', path: '/reports', icon: <FileSpreadsheet className="w-4 h-4" /> },
        { name: 'Immutable Audit Trail', path: '/audit', icon: <History className="w-4 h-4" /> },
        { name: 'System Configuration', path: '/configuration', icon: <Settings className="w-4 h-4" /> },
        { name: 'Security & Access Matrix', path: '/security', icon: <ShieldAlert className="w-4 h-4" /> }
      ]
    }
  ];

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col shrink-0 border-r border-slate-800 select-none">
      {/* Brand Header */}
      <div className="p-4 border-b border-slate-800/80 flex items-center justify-between">
        <NavLink to="/dashboard" className="flex items-center space-x-2.5">
          <div className="w-9 h-9 rounded-xl bg-brand-600 flex items-center justify-center text-white shadow-md shadow-brand-600/30">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <div className="font-extrabold text-white text-base tracking-tight leading-none flex items-center">
              CertiScholar
              <span className="ml-1.5 text-[9px] font-mono px-1.5 py-0.5 bg-brand-500/20 text-brand-300 border border-brand-500/30 rounded">
                DEMO
              </span>
            </div>
            <div className="text-[10px] text-slate-400 font-sans tracking-wide mt-1">
              AI Verification & Scholarship Support
            </div>
          </div>
        </NavLink>
      </div>

      {/* Presentation Mode Trigger Banner */}
      <div className="p-3">
        <button
          onClick={() => setIsPresentationOpen(true)}
          className="w-full p-2.5 bg-linear-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 text-white rounded-xl shadow-md text-xs font-semibold flex items-center justify-between transition-all group"
        >
          <div className="flex items-center space-x-2">
            <div className="p-1 rounded-lg bg-white/20">
              <Play className="w-3.5 h-3.5 fill-white" />
            </div>
            <div className="text-left">
              <div className="leading-tight">Presentation Mode</div>
              <div className="text-[10px] text-blue-100 font-normal">12-Step Authority Story</div>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-white/70 group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>

      {/* Nav Items */}
      <div className="flex-1 overflow-y-auto px-3 py-1 space-y-5 text-xs">
        {navSections.map((sec, idx) => (
          <div key={idx}>
            <div className="px-3 mb-1 text-[10px] font-semibold text-slate-500 uppercase tracking-wider">
              {sec.group}
            </div>
            <div className="space-y-0.5">
              {sec.items.map((item) => {
                const isActive = location.pathname === item.path || 
                  (item.path !== '/dashboard' && location.pathname.startsWith(item.path) && location.pathname !== '/');

                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className={`flex items-center justify-between px-3 py-2 rounded-lg font-medium transition-all ${
                      isActive
                        ? 'bg-brand-600 text-white shadow-xs font-semibold'
                        : 'text-slate-400 hover:text-white hover:bg-slate-800/70'
                    }`}
                  >
                    <div className="flex items-center space-x-2.5">
                      <span className={isActive ? 'text-white' : 'text-slate-400'}>
                        {item.icon}
                      </span>
                      <span>{item.name}</span>
                    </div>
                    {item.badge && (
                      <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${item.badgeColor}`}>
                        {item.badge}
                      </span>
                    )}
                  </NavLink>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* User / Scope Footer */}
      <div className="p-3 border-t border-slate-800/80 bg-slate-950/60 text-[11px]">
        <div className="flex items-center justify-between text-slate-400 mb-1">
          <span>Active Role</span>
          <span className="font-semibold text-slate-200">{currentRole}</span>
        </div>
        <div className="text-[10px] text-slate-500 font-mono leading-tight">
          Simulated Institutional Environment
        </div>
      </div>
    </aside>
  );
};
