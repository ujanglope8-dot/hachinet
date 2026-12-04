import React, { useState } from 'react';
import { ShieldCheck, Bot, Cpu, AlertTriangle, Send, CheckCircle2, RefreshCw, Check, X } from 'lucide-react';
import { SystemLog } from '../types';

interface AiSecurityAgentProps {
  logs: SystemLog[];
  onReportToDeveloper: (report: string) => void;
}

interface AiFixProposal {
  id: string;
  issue: string;
  proposedFix: string;
  status: 'pending_approval' | 'approved' | 'rejected';
}

const initialProposals: AiFixProposal[] = [
  {
    id: 'FIX-001',
    issue: 'Redaman optik tinggi pada ODP-ANGGREK-01 (Modem SN: HWTC88776655)',
    proposedFix: 'Auto-adjust PON optical transceiver gain & re-authenticate PPPoE session via Mikrotik API',
    status: 'pending_approval'
  },
  {
    id: 'FIX-002',
    issue: 'High CPU load warning (85%) on Core Gateway Router due to streaming spike',
    proposedFix: 'Apply QoS traffic shaping bandwidth rate-limit rule on Mikrotik queue tree',
    status: 'pending_approval'
  }
];

export const AiSecurityAgent: React.FC<AiSecurityAgentProps> = ({ logs, onReportToDeveloper }) => {
  const [scanning, setScanning] = useState(false);
  const [reportSent, setReportSent] = useState(false);
  const [proposals, setProposals] = useState<AiFixProposal[]>(initialProposals);
  const [successMsg, setSuccessMsg] = useState('');

  const [aiAnalysis, setAiAnalysis] = useState<string>(
    'AI Sentinel & Auto-Fix Agent Aktif: Memantau trafik Mikrotik, redaman OLT GPON/EPON, dan anomali keamanan. Mengusulkan tindakan perbaikan otomatis yang memerlukan persetujuan Developer.'
  );

  const handleRunSecurityScan = () => {
    setScanning(true);
    setTimeout(() => {
      setScanning(false);
      setAiAnalysis(
        'Scan selesai: Semua node OLT (GPON & EPON) dan Mikrotik terverifikasi. AI telah mendeteksi 2 potensi masalah dan menyusun resolusi otomatis menunggu persetujuan Developer.'
      );
    }, 1500);
  };

  const handleApproveFix = (id: string) => {
    setProposals(proposals.map(p => p.id === id ? { ...p, status: 'approved' } : p));
    setSuccessMsg(`Resolusi AI #${id} disetujui Developer. Perbaikan otomatis berhasil dieksekusi!`);
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  const handleRejectFix = (id: string) => {
    setProposals(proposals.map(p => p.id === id ? { ...p, status: 'rejected' } : p));
    setSuccessMsg(`Resolusi AI #${id} ditolak oleh Developer.`);
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  const handleSendReport = () => {
    onReportToDeveloper(aiAnalysis);
    setReportSent(true);
    setTimeout(() => setReportSent(false), 4000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-amber-500/20 via-slate-900 to-slate-900 border border-amber-500/40 p-6 rounded-3xl shadow-xl flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-500 via-yellow-400 to-amber-600 flex items-center justify-center text-slate-950 text-2xl font-black shadow-lg shadow-amber-500/30 border border-amber-300">
            🐝
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="text-xl font-black text-slate-100">Karyawan AI Hachibee (Auto-Fix & Sentinel)</h3>
              <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full font-bold">
                AI Agent Active
              </span>
            </div>
            <p className="text-xs text-slate-400">Petugas AI otonom yang mendeteksi masalah dan meminta persetujuan Developer sebelum mengeksekusi perbaikan</p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={handleRunSecurityScan}
            disabled={scanning}
            className="flex items-center space-x-2 bg-slate-800 hover:bg-slate-700 text-amber-400 font-bold px-4 py-2.5 rounded-xl text-xs border border-slate-700 transition"
          >
            <RefreshCw className={`w-4 h-4 ${scanning ? 'animate-spin' : ''}`} />
            <span>{scanning ? 'Menganalisis...' : 'AI Scan & Usulkan Fix'}</span>
          </button>
          <button
            onClick={handleSendReport}
            className="flex items-center space-x-2 bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-slate-950 font-extrabold px-4 py-2.5 rounded-xl text-xs shadow-lg transition"
          >
            <Send className="w-4 h-4" />
            <span>Lapor ke Developer</span>
          </button>
        </div>
      </div>

      {successMsg && (
        <div className="p-4 bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs rounded-2xl flex items-center space-x-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="font-semibold">{successMsg}</span>
        </div>
      )}

      {/* AI Proposed Fixes Requiring Developer Approval */}
      <div className="bg-slate-900 border border-amber-500/30 p-6 rounded-3xl shadow-xl space-y-4">
        <div className="flex items-center space-x-2 pb-3 border-b border-slate-800">
          <Bot className="w-5 h-5 text-amber-400" />
          <h4 className="font-bold text-base text-slate-100">Usulan Resolusi Masalah oleh Karyawan AI (Menunggu Persetujuan Developer)</h4>
        </div>

        <div className="space-y-3">
          {proposals.map((fix) => (
            <div key={fix.id} className="p-4 bg-slate-950 border border-slate-800 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <span className="font-mono font-bold text-amber-400">{fix.id}</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                    fix.status === 'pending_approval' ? 'bg-amber-500/20 text-amber-400' :
                    fix.status === 'approved' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'
                  }`}>
                    {fix.status.replace('_', ' ')}
                  </span>
                </div>
                <div className="text-xs font-semibold text-slate-200">Masalah: {fix.issue}</div>
                <div className="text-xs text-slate-400 font-mono bg-slate-900 p-2 rounded-xl border border-slate-800 mt-1">
                  💡 Solusi AI: {fix.proposedFix}
                </div>
              </div>

              {fix.status === 'pending_approval' ? (
                <div className="flex items-center space-x-2 shrink-0">
                  <button
                    onClick={() => handleApproveFix(fix.id)}
                    className="px-3.5 py-2 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-extrabold rounded-xl text-xs flex items-center space-x-1 shadow-md"
                  >
                    <Check className="w-4 h-4" />
                    <span>Setujui & Eksekusi</span>
                  </button>
                  <button
                    onClick={() => handleRejectFix(fix.id)}
                    className="px-3.5 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 font-bold rounded-xl text-xs border border-red-500/30"
                  >
                    Tolak
                  </button>
                </div>
              ) : (
                <div className={`text-xs font-bold px-3 py-1.5 rounded-xl ${
                  fix.status === 'approved' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'
                }`}>
                  {fix.status === 'approved' ? '✓ Telah Dieksekusi AI' : '✗ Ditolak'}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* AI Analysis Summary */}
      <div className="bg-slate-900 border border-amber-500/30 p-6 rounded-3xl shadow-xl space-y-4">
        <h4 className="font-bold text-base text-slate-100">Status Sentinel & Laporan Sistem</h4>
        <div className="p-4 bg-slate-950 border border-slate-800 rounded-2xl text-xs text-slate-300 leading-relaxed font-mono">
          {aiAnalysis}
        </div>
      </div>
    </div>
  );
};
