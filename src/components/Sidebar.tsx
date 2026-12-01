import React from 'react';
import type { AuthUser } from '../services/api';

interface SidebarProps {
  user: AuthUser;
  currentView: string;
  onNavigate: (view: 'subjects' | 'history' | 'admin') => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  user,
  currentView,
  onNavigate,
}) => {
  const isSubjectsActive = currentView === 'subjects' || currentView === 'lessons' || currentView === 'quiz';
  const isHistoryActive = currentView === 'history';
  const isAdminActive = currentView === 'admin';

  return (
    <>
      {/* Desktop Sidebar: Flush to left edge below Top Navbar */}
      <aside className="hidden md:flex flex-col w-56 shrink-0 bg-white border-r border-slate-200/80 sticky top-16 h-[calc(100vh-4rem)] px-3 py-5">
        <nav className="flex flex-col gap-1.5">
          <button
            onClick={() => onNavigate('subjects')}
            className={`w-full px-4 py-2.5 rounded-xl font-semibold text-sm transition-all cursor-pointer text-left ${
              isSubjectsActive
                ? 'bg-purple-600 text-white shadow-sm shadow-purple-500/20'
                : 'text-slate-600 hover:text-purple-700 hover:bg-purple-50/80'
            }`}
          >
            Môn học
          </button>

          <button
            onClick={() => onNavigate('history')}
            className={`w-full px-4 py-2.5 rounded-xl font-semibold text-sm transition-all cursor-pointer text-left ${
              isHistoryActive
                ? 'bg-purple-600 text-white shadow-sm shadow-purple-500/20'
                : 'text-slate-600 hover:text-purple-700 hover:bg-purple-50/80'
            }`}
          >
            Lịch sử làm bài
          </button>

          {user.role === 'ADMIN' && (
            <button
              onClick={() => onNavigate('admin')}
              className={`w-full px-4 py-2.5 rounded-xl font-bold text-sm transition-all cursor-pointer text-left ${
                isAdminActive
                  ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-sm shadow-orange-500/20'
                  : 'text-amber-800 bg-amber-50/80 hover:bg-amber-100 border border-amber-200/80'
              }`}
            >
              Quản trị Admin
            </button>
          )}
        </nav>
      </aside>

      {/* Mobile Navigation Bar */}
      <nav className="md:hidden flex items-center gap-1.5 bg-white border-b border-slate-200/80 px-3 py-2 overflow-x-auto">
        <button
          onClick={() => onNavigate('subjects')}
          className={`px-3.5 py-1.5 rounded-xl font-semibold text-xs transition-all whitespace-nowrap cursor-pointer ${
            isSubjectsActive
              ? 'bg-purple-600 text-white shadow-sm'
              : 'text-slate-600 hover:text-purple-700 hover:bg-purple-50'
          }`}
        >
          Môn học
        </button>

        <button
          onClick={() => onNavigate('history')}
          className={`px-3.5 py-1.5 rounded-xl font-semibold text-xs transition-all whitespace-nowrap cursor-pointer ${
            isHistoryActive
              ? 'bg-purple-600 text-white shadow-sm'
              : 'text-slate-600 hover:text-purple-700 hover:bg-purple-50'
          }`}
        >
          Lịch sử làm bài
        </button>

        {user.role === 'ADMIN' && (
          <button
            onClick={() => onNavigate('admin')}
            className={`px-3.5 py-1.5 rounded-xl font-bold text-xs transition-all whitespace-nowrap cursor-pointer ${
              isAdminActive
                ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-sm'
                : 'text-amber-800 bg-amber-50 hover:bg-amber-100 border border-amber-200'
            }`}
          >
            Quản trị Admin
          </button>
        )}
      </nav>
    </>
  );
};
