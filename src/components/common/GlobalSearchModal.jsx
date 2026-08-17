// src/components/common/GlobalSearchModal.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { 
  Search, 
  X, 
  FileText, 
  User, 
  Award, 
  ShieldCheck, 
  ArrowRight,
  Sparkles
} from 'lucide-react';

export const GlobalSearchModal = ({ isOpen, onClose }) => {
  const { students, documents } = useApp();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        onClose ? onClose() : null;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!isOpen) return null;

  const filteredStudents = query.trim()
    ? students.filter(s => 
        s.name.toLowerCase().includes(query.toLowerCase()) ||
        s.registrationNo.toLowerCase().includes(query.toLowerCase()) ||
        s.programme.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 5)
    : [];

  const filteredDocs = query.trim()
    ? documents.filter(d => 
        d.title.toLowerCase().includes(query.toLowerCase()) ||
        d.studentName.toLowerCase().includes(query.toLowerCase()) ||
        d.documentType.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 5)
    : [];

  const handleSelectDoc = (docId) => {
    navigate(`/documents/${docId}`);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-slate-950/60 backdrop-blur-xs animate-in fade-in duration-100">
      <div className="bg-white rounded-xl shadow-2xl border border-slate-200 max-w-xl w-full overflow-hidden animate-in zoom-in-95 duration-100">
        {/* Search Input Bar */}
        <div className="p-4 border-b border-slate-200 flex items-center space-x-3 bg-slate-50">
          <Search className="w-5 h-5 text-slate-400 shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search students, marksheets, registration numbers, scholarships..."
            className="w-full bg-transparent border-none text-slate-900 placeholder-slate-400 text-sm focus:outline-none"
          />
          {query && (
            <button onClick={() => setQuery('')} className="text-slate-400 hover:text-slate-600">
              <X className="w-4 h-4" />
            </button>
          )}
          <kbd className="px-2 py-0.5 text-[10px] font-mono bg-slate-200 text-slate-600 rounded">
            ESC
          </kbd>
        </div>

        {/* Search Results */}
        <div className="max-h-96 overflow-y-auto p-4 text-xs space-y-4">
          {!query.trim() ? (
            <div className="text-center py-8 text-slate-400">
              <Sparkles className="w-6 h-6 mx-auto mb-2 text-slate-300" />
              <p>Type keywords to search institutional repositories</p>
              <p className="text-[11px] text-slate-400 mt-1">
                Try searching "Priya Sharma", "Marksheet", "84.2%", or "CSE2024XX"
              </p>
            </div>
          ) : (
            <>
              {/* Students Result */}
              {filteredStudents.length > 0 && (
                <div>
                  <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2">
                    Students ({filteredStudents.length})
                  </div>
                  <div className="space-y-1">
                    {filteredStudents.map((s) => (
                      <div
                        key={s.id}
                        onClick={() => {
                          navigate('/dashboard');
                          onClose();
                        }}
                        className="p-2.5 rounded-lg hover:bg-slate-100 cursor-pointer flex items-center justify-between group"
                      >
                        <div className="flex items-center space-x-3">
                          <div className="p-1.5 bg-blue-50 text-blue-600 rounded">
                            <User className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="font-semibold text-slate-900 group-hover:text-brand-600">
                              {s.name}
                            </div>
                            <div className="text-[11px] text-slate-500 font-mono">
                              {s.registrationNo} • {s.programme}
                            </div>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-brand-600 group-hover:translate-x-0.5 transition-all" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Documents Result */}
              {filteredDocs.length > 0 && (
                <div>
                  <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2">
                    Documents ({filteredDocs.length})
                  </div>
                  <div className="space-y-1">
                    {filteredDocs.map((d) => (
                      <div
                        key={d.id}
                        onClick={() => handleSelectDoc(d.id)}
                        className="p-2.5 rounded-lg hover:bg-slate-100 cursor-pointer flex items-center justify-between group"
                      >
                        <div className="flex items-center space-x-3">
                          <div className="p-1.5 bg-emerald-50 text-emerald-600 rounded">
                            <FileText className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="font-semibold text-slate-900 group-hover:text-brand-600">
                              {d.title}
                            </div>
                            <div className="text-[11px] text-slate-500 font-mono">
                              {d.documentType} • {d.studentName} ({d.registrationNo})
                            </div>
                          </div>
                        </div>
                        <span className="text-[10px] font-mono px-2 py-0.5 bg-slate-100 text-slate-600 rounded">
                          {d.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {filteredStudents.length === 0 && filteredDocs.length === 0 && (
                <div className="text-center py-6 text-slate-400">
                  No matching student records or documents found for "{query}".
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
