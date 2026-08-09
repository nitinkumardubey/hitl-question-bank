import React from 'react';
import { BookOpen, CheckCircle2, FileText, Sparkles, LogOut, ExternalLink } from 'lucide-react';
import { UserProfile } from '../types';

interface NavbarProps {
  currentPaperName?: string;
  onGoHome: () => void;
  currentPage: 'upload' | 'workspace';
  user: UserProfile;
  onLoginGoogle: () => void;
  onLogoutGoogle: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPaperName,
  onGoHome,
  currentPage,
  user,
  onLoginGoogle,
  onLogoutGoogle,
}) => {
  return (
    <header className="bg-slate-950 border-b border-slate-800 sticky top-0 z-30 text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand / Logo */}
        <div 
          onClick={onGoHome} 
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-9 h-9 rounded-lg bg-indigo-600 flex items-center justify-center text-white shadow-xs group-hover:bg-indigo-500 transition-colors">
            <BookOpen className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-white text-base tracking-tight font-display">ExamAnalyst</span>
              <span className="px-2 py-0.5 text-[10px] font-semibold bg-indigo-500/10 text-indigo-300 rounded border border-indigo-500/20 flex items-center gap-1">
                <Sparkles className="w-2.5 h-2.5" /> AI Multimodal
              </span>
            </div>
            <p className="text-[11px] text-slate-400">Bilingual Question Bank Architect</p>
          </div>
        </div>

        {/* Current Active Paper Breadcrumb */}
        {currentPage === 'workspace' && currentPaperName && (
          <div className="hidden lg:flex items-center gap-2 px-3 py-1 bg-slate-900 rounded-lg text-xs font-medium text-slate-300 border border-slate-800">
            <FileText className="w-3.5 h-3.5 text-indigo-400" />
            <span className="max-w-[240px] truncate">{currentPaperName}</span>
          </div>
        )}

        {/* Navigation Actions & Google SSO */}
        <div className="flex items-center gap-3">
          {currentPage === 'workspace' && (
            <button
              onClick={onGoHome}
              className="px-3 py-1.5 text-xs font-semibold text-slate-300 hover:text-white bg-slate-900 hover:bg-slate-800 rounded-lg border border-slate-800 transition-colors flex items-center gap-1"
            >
              ← Dashboard
            </button>
          )}

          {/* Google SSO Login Status */}
          {user.isLoggedIn ? (
            <div className="flex items-center gap-2 bg-slate-900/90 pl-2 pr-1.5 py-1 rounded-full border border-slate-800">
              <img
                src={user.avatarUrl}
                alt={user.name}
                className="w-5 h-5 rounded-full object-cover ring-1 ring-indigo-500/40"
              />
              <div className="hidden sm:block text-left pr-1">
                <div className="text-[11px] font-semibold text-slate-200 leading-none truncate max-w-[120px]">
                  {user.name}
                </div>
                <div className="text-[9px] text-indigo-400 font-medium leading-tight truncate max-w-[120px]">
                  Workspace Connected
                </div>
              </div>
              <button
                onClick={onLogoutGoogle}
                title="Sign out of Google"
                className="p-1 text-slate-400 hover:text-rose-400 rounded-full hover:bg-slate-800 transition-colors"
              >
                <LogOut className="w-3 h-3" />
              </button>
            </div>
          ) : (
            <button
              onClick={onLoginGoogle}
              className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-200 text-xs font-semibold rounded-lg border border-slate-800 shadow-2xs transition-all flex items-center gap-2 hover:border-indigo-500/50"
            >
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                />
              </svg>
              <span>Google SSO</span>
            </button>
          )}

          <div className="hidden sm:flex items-center gap-1.5 text-[11px] text-emerald-400 bg-emerald-950/40 px-2.5 py-1 rounded-full border border-emerald-800/50">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-medium">Audit Active</span>
          </div>
        </div>

      </div>
    </header>
  );
};
