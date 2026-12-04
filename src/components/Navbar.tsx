import React, { useState } from 'react';
import { Bell, ShieldAlert, User, LogOut, Sun, Moon } from 'lucide-react';
import { UserAccount, SystemLog } from '../types';

interface NavbarProps {
  currentUser: UserAccount | null;
  onLogout: () => void;
  logs: SystemLog[];
  onOpenLogin: () => void;
  theme: 'dark' | 'light';
  setTheme: (theme: 'dark' | 'light') => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentUser, onLogout, logs, onOpenLogin, theme, setTheme }) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const unreadAlerts = logs.filter(l => l.level === 'danger' || l.level === 'warning').length;

  return (
    <header className={`${theme === 'dark' ? 'bg-slate-900 border-amber-500/30 text-white' : 'bg-white border-amber-300 text-slate-900 shadow-sm'} border-b px-6 py-3.5 flex items-center justify-between sticky top-0 z-30 transition-colors`}>
      {/* Brand */}
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-yellow-400 flex items-center justify-center shadow-lg shadow-amber-500/30 transform hover:scale-105 transition">
          <span className="text-2xl">🐝</span>
        </div>
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-xl font-black tracking-wider bg-gradient-to-r from-amber-500 to-yellow-500 bg-clip-text text-transparent">
              HACHINET
            </h1>
            <span className={`text-xs px-2 py-0.5 rounded-full font-medium border ${theme === 'dark' ? 'bg-amber-500/20 text-amber-300 border-amber-500/30' : 'bg-amber-100 text-amber-800 border-amber-300'}`}>
              ISP Engine v3.5
            </span>
          </div>
          <p className={`text-xs ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>Bee-Themed Network Monitoring & Management System</p>
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center space-x-4">
        {/* Theme Toggle (Siang / Malam) */}
        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className={`p-2 rounded-xl transition flex items-center space-x-1.5 border ${
            theme === 'dark' ? 'bg-slate-800 hover:bg-slate-700 text-amber-400 border-slate-700' : 'bg-amber-50 hover:bg-amber-100 text-amber-600 border-amber-200'
          }`}
          title="Ganti Tema Siang / Malam"
        >
          {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          <span className="text-xs font-bold hidden sm:inline">{theme === 'dark' ? 'Malam' : 'Siang'}</span>
        </button>

        {/* Network Status Pill */}
        <div className={`hidden md:flex items-center space-x-2 px-3 py-1.5 rounded-full border text-xs ${theme === 'dark' ? 'bg-slate-800/80 border-slate-700 text-slate-300' : 'bg-slate-100 border-slate-200 text-slate-700'}`}>
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
          <span>OLT & Mikrotik: <strong className="text-emerald-500">ONLINE</strong></span>
        </div>

        {/* Notifications Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className={`relative p-2 rounded-xl transition border ${theme === 'dark' ? 'bg-slate-800 hover:bg-slate-700 text-amber-400 border-slate-700' : 'bg-amber-50 hover:bg-amber-100 text-amber-600 border-amber-200'}`}
            title="System Alerts & Logs"
          >
            <Bell className="w-5 h-5" />
            {unreadAlerts > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-slate-900 animate-bounce">
                {unreadAlerts}
              </span>
            )}
          </button>

          {showNotifications && (
            <div className={`absolute right-0 mt-2 w-80 md:w-96 rounded-2xl shadow-2xl p-4 z-50 border ${theme === 'dark' ? 'bg-slate-800 border-amber-500/30 text-slate-200' : 'bg-white border-amber-300 text-slate-800'}`}>
              <div className="flex items-center justify-between pb-3 border-b border-slate-700">
                <div className="flex items-center space-x-2">
                  <ShieldAlert className="w-5 h-5 text-amber-500" />
                  <span className="font-bold text-sm">System Anomaly Alerts</span>
                </div>
                <span className="text-xs bg-red-500/20 text-red-500 px-2 py-0.5 rounded-full font-semibold">
                  {unreadAlerts} Active
                </span>
              </div>
              <div className="mt-3 space-y-2.5 max-h-72 overflow-y-auto pr-1">
                {logs.slice(0, 6).map((log) => (
                  <div key={log.id} className={`p-2.5 rounded-xl border text-xs space-y-1 ${theme === 'dark' ? 'bg-slate-900/80 border-slate-700/60 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-700'}`}>
                    <div className="flex items-center justify-between">
                      <span className={`font-semibold uppercase tracking-wider text-[10px] px-1.5 py-0.5 rounded ${
                        log.level === 'danger' ? 'bg-red-500/20 text-red-500' :
                        log.level === 'warning' ? 'bg-amber-500/20 text-amber-600' : 'bg-blue-500/20 text-blue-500'
                      }`}>
                        {log.source}
                      </span>
                      <span className="text-[10px] opacity-75">{log.timestamp}</span>
                    </div>
                    <p>{log.message}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User Profile / Auth */}
        {currentUser ? (
          <div className={`flex items-center space-x-3 pl-3 pr-2 py-1.5 rounded-xl border ${theme === 'dark' ? 'bg-slate-800/90 border-slate-700 text-slate-200' : 'bg-slate-100 border-slate-200 text-slate-800'}`}>
            <div className="w-8 h-8 rounded-lg bg-amber-500/20 flex items-center justify-center text-amber-500 font-bold border border-amber-500/30">
              {currentUser.name.charAt(0)}
            </div>
            <div className="text-left hidden sm:block">
              <div className="text-xs font-bold">{currentUser.name}</div>
              <div className="text-[10px] text-amber-500 uppercase font-semibold">{currentUser.role}</div>
            </div>
            <button
              onClick={onLogout}
              className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-500/10 transition ml-2"
              title="Logout"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <button
            onClick={onOpenLogin}
            className="flex items-center space-x-2 bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-slate-950 font-bold px-4 py-2 rounded-xl text-xs shadow-lg transition transform hover:scale-105"
          >
            <User className="w-4 h-4" />
            <span>Login Admin</span>
          </button>
        )}
      </div>
    </header>
  );
};
