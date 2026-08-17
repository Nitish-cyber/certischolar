// src/components/common/Topbar.jsx
import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { RoleSwitcher } from './RoleSwitcher';
import { 
  Search, 
  Bell, 
  Play, 
  RotateCcw, 
  User, 
  ChevronRight, 
  Sparkles,
  HelpCircle
} from 'lucide-react';

export const Topbar = () => {
  const { 
    setIsSearchOpen, 
    setIsNotifOpen, 
    setIsPresentationOpen, 
    unreadCount, 
    activeStudent, 
    students, 
    switchStudent,
    resetToDemo
  } = useApp();
  const location = useLocation();

  // Create friendly path labels
  const pathParts = location.pathname.split('/').filter(Boolean);

  return (
    <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between z-30 select-none">
      {/* Left: Breadcrumbs */}
      <div className="flex items-center space-x-2 text-xs">
        <Link to="/dashboard" className="font-semibold text-slate-500 hover:text-slate-900">
          CertiScholar
        </Link>
        {pathParts.map((part, index) => {
          const isLast = index === pathParts.length - 1;
          const url = `/${pathParts.slice(0, index + 1).join('/')}`;
          return (
            <React.Fragment key={url}>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              <Link
                to={url}
                className={`capitalize ${
                  isLast 
                    ? 'font-bold text-slate-900' 
                    : 'text-slate-500 hover:text-slate-900 font-medium'
                }`}
              >
                {part.replace(/-/g, ' ')}
              </Link>
            </React.Fragment>
          );
        })}
      </div>

      {/* Right: Actions */}
      <div className="flex items-center space-x-3">
        {/* Global Search Button */}
        <button
          onClick={() => setIsSearchOpen(true)}
          className="hidden md:flex items-center space-x-2 px-3 py-1.5 bg-slate-100/80 hover:bg-slate-200/70 border border-slate-200/80 rounded-lg text-xs text-slate-500 transition-colors"
        >
          <Search className="w-3.5 h-3.5 text-slate-400" />
          <span>Quick search...</span>
          <kbd className="px-1.5 py-0.5 text-[10px] font-mono bg-white border border-slate-200 text-slate-500 rounded">
            Ctrl+K
          </kbd>
        </button>

        {/* Demo Student Perspective Switcher */}
        <div className="hidden lg:flex items-center space-x-1.5 bg-slate-50 border border-slate-200 rounded-lg p-1 text-xs">
          <span className="text-[10px] font-semibold text-slate-400 px-1 uppercase">Student:</span>
          <select
            value={activeStudent?.id || 'STU-2024-001'}
            onChange={(e) => switchStudent(e.target.value)}
            className="bg-transparent font-semibold text-slate-800 text-xs focus:outline-none cursor-pointer pr-2"
          >
            {students.slice(0, 5).map(s => (
              <option key={s.id} value={s.id}>
                {s.name} ({s.percentage}%) {s.flag ? '⚠' : ''}
              </option>
            ))}
          </select>
        </div>

        {/* Presentation Button */}
        <button
          onClick={() => setIsPresentationOpen(true)}
          className="px-3 py-1.5 bg-brand-50 text-brand-700 hover:bg-brand-100 border border-brand-200 rounded-lg text-xs font-semibold flex items-center space-x-1.5 transition-colors"
          title="Open Guided Presentation Mode"
        >
          <Play className="w-3.5 h-3.5 fill-brand-600 text-brand-600" />
          <span className="hidden sm:inline">12-Step Demo</span>
        </button>

        {/* Role Switcher */}
        <RoleSwitcher />

        {/* Notifications Bell */}
        <button
          onClick={() => setIsNotifOpen(true)}
          className="relative p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-colors"
          title="View Notifications"
        >
          <Bell className="w-4 h-4" />
          {unreadCount > 0 && (
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full animate-pulse" />
          )}
        </button>

        {/* Reset Demo Data Button */}
        <button
          onClick={() => {
            if (window.confirm('Reset all documents, OCR values, corrections, and recommendations to the pristine initial demo state?')) {
              resetToDemo();
            }
          }}
          className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
          title="Reset Demo Dataset to Pristine Initial State"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
};
