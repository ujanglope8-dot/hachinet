import React, { useState } from 'react';
import { X, ShieldCheck, Key, User, Lock, ArrowRight } from 'lucide-react';
import { UserAccount } from '../types';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (user: UserAccount) => void;
  users: UserAccount[];
}

export const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose, onLogin, users }) => {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('admin');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const found = users.find(u => u.username.toLowerCase() === username.toLowerCase());
    if (found && (password === 'admin' || password === '123456')) {
      onLogin(found);
      onClose();
    } else {
      setError('Username atau Password salah! (Default: admin / admin)');
    }
  };

  const handleQuickLogin = (user: UserAccount) => {
    onLogin(user);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-slate-950/85 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-hidden">
      {/* Floating Bees & Golden Honeycomb Background Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30">
        <div className="absolute top-10 left-10 text-4xl animate-bounce">🐝</div>
        <div className="absolute bottom-16 right-20 text-5xl animate-pulse">🐝</div>
        <div className="absolute top-1/3 right-1/4 text-3xl animate-bounce">🍯</div>
        <div className="absolute bottom-1/4 left-1/4 text-4xl animate-pulse">🍯</div>
      </div>

      <div className="bg-gradient-to-b from-slate-900 to-slate-950 border-2 border-amber-500/60 rounded-3xl w-full max-w-md p-7 shadow-2xl shadow-amber-500/20 relative text-slate-100 z-10">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-white p-1 rounded-full bg-slate-800"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex flex-col items-center text-center mb-6">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-amber-500 via-yellow-400 to-amber-600 flex items-center justify-center shadow-lg shadow-amber-500/40 mb-3 border border-amber-300">
            <span className="text-3xl animate-bounce">🐝</span>
          </div>
          <h2 className="text-2xl font-black bg-gradient-to-r from-amber-400 via-yellow-200 to-amber-500 bg-clip-text text-transparent">
            Hachinet Honeycomb Login
          </h2>
          <p className="text-xs text-amber-300/80 mt-1 font-medium">Sistem Monitoring & Manajemen Jaringan ISP</p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-500/20 border border-red-500/40 text-red-300 text-xs rounded-xl flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 shrink-0 text-red-400" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-amber-200/90 mb-1">Username</label>
            <div className="relative">
              <User className="absolute left-3.5 top-3 w-4 h-4 text-amber-400" />
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-slate-800/90 border border-amber-500/40 rounded-xl px-10 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-amber-400"
                placeholder="admin"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-amber-200/90 mb-1">Password</label>
            <div className="relative">
              <Key className="absolute left-3.5 top-3 w-4 h-4 text-amber-400" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-slate-800/90 border border-amber-500/40 rounded-xl px-10 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-amber-400"
                placeholder="admin"
                required
              />
            </div>
          </div>

          <div className="text-[11px] text-amber-300/90 bg-amber-500/10 p-3 rounded-xl border border-amber-500/30">
            🍯 Default Login: Username <strong className="text-amber-300">admin</strong>, Password <strong className="text-amber-300">admin</strong>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 hover:from-amber-600 hover:to-yellow-500 text-slate-950 font-black py-3 rounded-xl text-sm shadow-xl shadow-amber-500/30 flex items-center justify-center space-x-2 transition transform hover:scale-[1.02]"
          >
            <span>Masuk Dashboard</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Quick Demo Accounts */}
        <div className="mt-6 pt-4 border-t border-slate-800">
          <div className="text-xs font-semibold text-amber-200/80 mb-2">Akses Cepat Akun Demo:</div>
          <div className="grid grid-cols-2 gap-2">
            {users.map(u => (
              <button
                key={u.id}
                onClick={() => handleQuickLogin(u)}
                className="text-left p-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-amber-500/20 hover:border-amber-500/50 text-xs transition flex flex-col justify-between"
              >
                <span className="font-bold text-amber-400">{u.name}</span>
                <span className="text-[10px] text-amber-200/60 uppercase">{u.role}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
