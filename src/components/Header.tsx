import React from 'react';
import { BookOpen, LogOut, User } from 'lucide-react';
import type { AuthUser } from '../services/api';

interface HeaderProps {
  user?: AuthUser | null;
  onLogout?: () => void;
  onLogoClick?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  user,
  onLogout,
  onLogoClick,
}) => {
  return (
    <header className="sticky top-0 z-40 w-full bg-white border-b border-slate-200/80 shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
      <div className="w-full px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Far Left: Framed Logo + System Name outside the frame */}
        <button
          type="button"
          onClick={onLogoClick}
          className="flex items-center gap-3 text-left cursor-pointer group focus:outline-none"
        >
          <div className="p-1 rounded-xl border-2 border-purple-200 bg-purple-50/50 group-hover:border-purple-300 transition-colors">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center text-white shadow-sm">
              <BookOpen className="w-4 h-4 stroke-[2.2]" />
            </div>
          </div>
          <div className="leading-tight">
            <span className="block font-extrabold text-sm sm:text-base text-slate-800 tracking-tight">
              Hệ Thống Ôn Tập
            </span>
            <span className="block text-[10px] text-purple-600 font-semibold uppercase tracking-wider">
              Trực tuyến
            </span>
          </div>
        </button>

        {/* Far Right: Minimal User Name + Logout */}
        {user && (
          <div className="flex items-center gap-2.5 bg-slate-50/80 py-1.5 px-3.5 rounded-full border border-slate-200/80 text-xs sm:text-sm">
            <div className="flex items-center gap-1.5 text-slate-700 font-semibold">
              <User className="w-4 h-4 text-purple-600 shrink-0" />
              <span>{user.fullName || user.username}</span>
            </div>

            <div className="w-[1px] h-4 bg-slate-200" />

            {onLogout && (
              <button
                type="button"
                onClick={onLogout}
                className="text-slate-500 hover:text-rose-600 transition-colors font-medium flex items-center gap-1.5 cursor-pointer"
                title="Đăng xuất khỏi hệ thống"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Đăng xuất</span>
              </button>
            )}
          </div>
        )}
      </div>
    </header>
  );
};
