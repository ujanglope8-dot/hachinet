import React, { useState } from 'react';
import { Router, Key, ShieldCheck, RefreshCw, Trash2, Search, CheckCircle2 } from 'lucide-react';
import { MikrotikDevice } from '../types';

interface MikrotikSyncProps {
  mikrotik: MikrotikDevice;
  onUpdateMikrotik: (updated: MikrotikDevice) => void;
}

export const MikrotikSync: React.FC<MikrotikSyncProps> = ({ mikrotik, onUpdateMikrotik }) => {
  const [ipInput, setIpInput] = useState(mikrotik.ip);
  const [passInput, setPassInput] = useState('secret_mkt_2026');
  const [vpnType, setVpnType] = useState<'LAN' | 'L2TP'>(mikrotik.vpnType);
  const [successMsg, setSuccessMsg] = useState('');
  
  // Stuck SNs in Mikrotik DHCP / ARP / PPPoE bindings
  const [stuckSns, setStuckSns] = useState([
    { id: 'stuck-1', sn: 'HWTC99881122', user: 'ahmad_f50', ip: '192.168.100.12', reason: 'Session timeout stuck' },
    { id: 'stuck-2', sn: 'ZTE55443322', user: 'dewi_h20', ip: '192.168.100.15', reason: 'MAC binding conflict' },
    { id: 'stuck-3', sn: 'F66011223344', user: 'rian_g100', ip: '192.168.100.22', reason: 'RADIUS accounting lost' }
  ]);
  const [searchSn, setSearchSn] = useState('');

  const handleConnect = (e: React.FormEvent) => {
    e.preventDefault();
    const updated: MikrotikDevice = {
      ...mikrotik,
      ip: ipInput,
      vpnType,
      status: 'connected'
    };
    onUpdateMikrotik(updated);
    setSuccessMsg(`Berhasil terhubung ke Mikrotik (${ipInput}) via ${vpnType}! Data dan sesi aktif berhasil disinkronkan.`);
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  const handleDeleteStuckSn = (id: string, sn: string) => {
    setStuckSns(stuckSns.filter(s => s.id !== id));
    setSuccessMsg(`Serial Number ${sn} yang tersangkut (stuck) berhasil dihapus dari tabel binding Mikrotik!`);
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  const filteredStuck = stuckSns.filter(s => s.sn.toLowerCase().includes(searchSn.toLowerCase()) || s.user.toLowerCase().includes(searchSn.toLowerCase()));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-slate-900 border border-amber-500/30 p-5 rounded-3xl shadow-xl flex items-center justify-between">
        <div>
          <h3 className="text-xl font-black text-slate-100">Sinkronisasi & Manajemen Mikrotik</h3>
          <p className="text-xs text-slate-400">Hubungkan via kabel LAN atau VPN L2TP, pantau kesehatan router, dan bersihkan SN tersangkut</p>
        </div>
        <div className="flex items-center space-x-2 bg-emerald-500/20 text-emerald-400 px-3.5 py-1.5 rounded-2xl border border-emerald-500/30 text-xs font-bold">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
          <span>Status: {mikrotik.status.toUpperCase()}</span>
        </div>
      </div>

      {successMsg && (
        <div className="p-4 bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs rounded-2xl flex items-center space-x-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="font-semibold">{successMsg}</span>
        </div>
      )}

      {/* Connection & Health Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Connection Form */}
        <div className="bg-slate-900 border border-amber-500/30 p-6 rounded-3xl shadow-xl space-y-4">
          <div className="flex items-center space-x-2 pb-3 border-b border-slate-800">
            <Router className="w-5 h-5 text-amber-400" />
            <h4 className="font-bold text-base text-slate-100">Konfigurasi Koneksi Mikrotik</h4>
          </div>

          <form onSubmit={handleConnect} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Alamat IP Mikrotik / Gateway</label>
              <input
                type="text"
                value={ipInput}
                onChange={(e) => setIpInput(e.target.value)}
                placeholder="192.168.88.1"
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-100 font-mono focus:outline-none focus:border-amber-500"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Password API / Admin Mikrotik</label>
              <input
                type="password"
                value={passInput}
                onChange={(e) => setPassInput(e.target.value)}
                placeholder="Password mikrotik"
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-amber-500"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Metode Koneksi</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setVpnType('LAN')}
                  className={`py-2.5 rounded-xl text-xs font-bold transition border ${
                    vpnType === 'LAN' ? 'bg-amber-500 text-slate-950 border-amber-500' : 'bg-slate-800 text-slate-300 border-slate-700'
                  }`}
                >
                  Kabel LAN Direct
                </button>
                <button
                  type="button"
                  onClick={() => setVpnType('L2TP')}
                  className={`py-2.5 rounded-xl text-xs font-bold transition border ${
                    vpnType === 'L2TP' ? 'bg-amber-500 text-slate-950 border-amber-500' : 'bg-slate-800 text-slate-300 border-slate-700'
                  }`}
                >
                  VPN L2TP Tunnel
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-slate-950 font-extrabold py-3 rounded-xl text-sm shadow-lg shadow-amber-500/20 flex items-center justify-center space-x-2 transition"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Sinkronisasi & Hubungkan Sekarang</span>
            </button>
          </form>
        </div>

        {/* Mikrotik Health Stats */}
        <div className="bg-slate-900 border border-amber-500/30 p-6 rounded-3xl shadow-xl space-y-4">
          <div className="flex items-center space-x-2 pb-3 border-b border-slate-800">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <h4 className="font-bold text-base text-slate-100">Kesehatan & Statistik Mikrotik</h4>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
              <span className="text-xs text-slate-400">CPU Load</span>
              <div className="text-2xl font-black text-amber-400 mt-1">{mikrotik.cpuLoad}%</div>
              <div className="w-full bg-slate-800 h-1.5 rounded-full mt-2 overflow-hidden">
                <div className="bg-amber-400 h-full rounded-full" style={{ width: `${mikrotik.cpuLoad}%` }}></div>
              </div>
            </div>

            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
              <span className="text-xs text-slate-400">Sesi PPPoE Aktif</span>
              <div className="text-2xl font-black text-emerald-400 mt-1">{mikrotik.activeSessions}</div>
              <span className="text-[10px] text-slate-400 mt-1 block">Koneksi stabil</span>
            </div>

            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
              <span className="text-xs text-slate-400">Uptime Router</span>
              <div className="text-sm font-bold text-slate-200 mt-1">{mikrotik.uptime}</div>
            </div>

            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
              <span className="text-xs text-slate-400">WAN IP Public</span>
              <div className="text-sm font-mono font-bold text-amber-400 mt-1">{mikrotik.wanIp}</div>
            </div>
          </div>
        </div>
      </div>

      {/* SN Search & Stuck SN Removal in Mikrotik */}
      <div className="bg-slate-900 border border-amber-500/30 p-6 rounded-3xl shadow-xl space-y-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pb-4 border-b border-slate-800">
          <div>
            <h4 className="font-bold text-base text-slate-100">Pencarian SN & Hapus Serial Number Tersangkut di Mikrotik</h4>
            <p className="text-xs text-slate-400">Bersihkan binding atau sesi PPPoE yang nyangkut karena disconnect tidak normal</p>
          </div>
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3.5 top-3 w-4 h-4 text-amber-400" />
            <input
              type="text"
              value={searchSn}
              onChange={(e) => setSearchSn(e.target.value)}
              placeholder="Cari SN atau Username..."
              className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-10 pr-4 py-2 text-xs text-slate-100 focus:outline-none focus:border-amber-500"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950 text-slate-400 uppercase font-semibold">
              <tr>
                <th className="p-3.5">Serial Number (SN)</th>
                <th className="p-3.5">PPPoE User</th>
                <th className="p-3.5">IP Terikat</th>
                <th className="p-3.5">Alasan Tersangkut</th>
                <th className="p-3.5">Hapus / Reset Sesi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {filteredStuck.map((st) => (
                <tr key={st.id} className="hover:bg-slate-800/50 transition">
                  <td className="p-3.5 font-mono text-amber-400 font-bold">{st.sn}</td>
                  <td className="p-3.5 font-mono text-slate-200">{st.user}</td>
                  <td className="p-3.5 font-mono text-slate-400">{st.ip}</td>
                  <td className="p-3.5 text-red-400 font-medium">{st.reason}</td>
                  <td className="p-3.5">
                    <button
                      onClick={() => handleDeleteStuckSn(st.id, st.sn)}
                      className="px-3 py-1.5 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-xl font-bold flex items-center space-x-1 border border-red-500/30"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Hapus Sesi Nyangkut</span>
                    </button>
                  </td>
                </tr>
              ))}
              {filteredStuck.length === 0 && (
                <tr>
                  <td colSpan={5} className="text-center py-8 text-slate-400">
                    Tidak ada Serial Number yang tersangkut di Mikrotik. Semua bersih.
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
