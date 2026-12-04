import React from 'react';
import { History, ShieldAlert, User, Clock } from 'lucide-react';

export interface AuditLogItem {
  id: string;
  timestamp: string;
  adminUser: string;
  action: string;
  targetCustomer: string;
  details: string;
}

interface AuditTrailProps {
  logs: AuditLogItem[];
}

export const AuditTrail: React.FC<AuditTrailProps> = ({ logs }) => {
  return (
    <div className="space-y-6">
      <div className="bg-slate-900 border border-amber-500/30 p-5 rounded-3xl shadow-xl flex items-center justify-between">
        <div>
          <h3 className="text-xl font-black text-slate-100">Riwayat Aktivitas & Log Buka/Tutup Isolir</h3>
          <p className="text-xs text-slate-400">Catatan audit transparan siapa yang melakukan isolir, buka isolir, reboot, dan konfigurasi</p>
        </div>
        <span className="text-xs bg-amber-500/20 text-amber-400 px-3.5 py-1.5 rounded-2xl border border-amber-500/30 font-bold">
          {logs.length} Log Audit
        </span>
      </div>

      <div className="bg-slate-900 border border-amber-500/30 rounded-3xl shadow-xl overflow-hidden">
        <div className="p-4 bg-slate-800/80 border-b border-slate-700 font-bold text-xs text-amber-400 uppercase tracking-wider">
          Tabel Riwayat Aktivitas Admin & Teknisi
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950 text-slate-400 uppercase font-semibold">
              <tr>
                <th className="p-3.5">Waktu (Timestamp)</th>
                <th className="p-3.5">Admin / Petugas</th>
                <th className="p-3.5">Aksi Tindakan</th>
                <th className="p-3.5">Target Pelanggan</th>
                <th className="p-3.5">Detail Catatan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {logs.map((item) => (
                <tr key={item.id} className="hover:bg-slate-800/50 transition">
                  <td className="p-3.5 font-mono text-slate-400 flex items-center space-x-1.5">
                    <Clock className="w-3.5 h-3.5 text-amber-400" />
                    <span>{item.timestamp}</span>
                  </td>
                  <td className="p-3.5 font-bold text-amber-400">{item.adminUser}</td>
                  <td className="p-3.5">
                    <span className="px-2.5 py-1 bg-amber-500/20 text-amber-400 font-bold rounded-lg uppercase text-[10px]">
                      {item.action}
                    </span>
                  </td>
                  <td className="p-3.5 font-semibold text-slate-100">{item.targetCustomer}</td>
                  <td className="p-3.5 text-slate-300">{item.details}</td>
                </tr>
              ))}
              {logs.length === 0 && (
                <tr>
                  <td colSpan={5} className="text-center py-8 text-slate-400">
                    Belum ada riwayat aktivitas tercatat.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
