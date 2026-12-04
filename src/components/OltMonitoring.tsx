import React, { useState } from 'react';
import { Layers, Thermometer, Cpu, Server, CheckCircle2, AlertTriangle, RefreshCw, Plus, X } from 'lucide-react';
import { OltDevice } from '../types';

interface OltMonitoringProps {
  olts: OltDevice[];
  onAddOlt: (olt: OltDevice) => void;
}

export const OltMonitoring: React.FC<OltMonitoringProps> = ({ olts, onAddOlt }) => {
  const [selectedOlt, setSelectedOlt] = useState<OltDevice>(olts[0]);
  const [refreshing, setRefreshing] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // New OLT Form
  const [name, setName] = useState('');
  const [ip, setIp] = useState('');
  const [model, setModel] = useState('Huawei MA5800 GPON');
  const [oltType, setOltType] = useState<'GPON' | 'EPON'>('GPON');

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  };

  const handleAddOltSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !ip) return;

    const newOlt: OltDevice = {
      id: `OLT-${Date.now()}`,
      name: `${name} (${oltType})`,
      ip,
      model,
      temperature: 39.0,
      cpuUsage: 25.0,
      memoryUsage: 40.0,
      uptime: '1 Hari, 2 Jam',
      totalOnu: 128,
      onlineOnu: 124,
      offlineOnu: 4,
      status: 'online'
    };

    onAddOlt(newOlt);
    setIsModalOpen(false);
    setName('');
    setIp('');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-slate-900 border border-amber-500/30 p-5 rounded-3xl shadow-xl flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h3 className="text-xl font-black text-slate-100">Pemantauan OLT (GPON & EPON Support)</h3>
          <p className="text-xs text-slate-400">Hubungkan dan pantau semua tipe OLT baik GPON (SN) maupun EPON (LLID/MAC)</p>
        </div>
        <div className="flex items-center space-x-3">
          <select
            value={selectedOlt.id}
            onChange={(e) => {
              const found = olts.find(o => o.id === e.target.value);
              if (found) setSelectedOlt(found);
            }}
            className="bg-slate-800 border border-slate-700 text-xs rounded-xl px-4 py-2 text-amber-400 font-bold focus:outline-none"
          >
            {olts.map(o => (
              <option key={o.id} value={o.id}>{o.name}</option>
            ))}
          </select>
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center space-x-1 bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 font-extrabold px-3.5 py-2 rounded-xl text-xs shadow-lg"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah OLT</span>
          </button>
          <button
            onClick={handleRefresh}
            className={`p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-400 border border-slate-700 transition ${refreshing ? 'animate-spin' : ''}`}
            title="Refresh OLT Metrics"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* OLT KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-900 border border-amber-500/30 p-5 rounded-3xl shadow-xl">
          <span className="text-xs text-slate-400">Suhu Temperatur OLT</span>
          <div className="text-3xl font-black text-amber-400 mt-1 flex items-center space-x-2">
            <Thermometer className="w-7 h-7 text-amber-400" />
            <span>{selectedOlt.temperature}°C</span>
          </div>
          <span className="text-[11px] text-emerald-400 mt-2 block">Normal (Optimal &lt; 50°C)</span>
        </div>

        <div className="bg-slate-900 border border-amber-500/30 p-5 rounded-3xl shadow-xl">
          <span className="text-xs text-slate-400">Penggunaan CPU OLT</span>
          <div className="text-3xl font-black text-blue-400 mt-1 flex items-center space-x-2">
            <Cpu className="w-7 h-7 text-blue-400" />
            <span>{selectedOlt.cpuUsage}%</span>
          </div>
          <div className="w-full bg-slate-800 h-1.5 rounded-full mt-2.5 overflow-hidden">
            <div className="bg-blue-400 h-full rounded-full" style={{ width: `${selectedOlt.cpuUsage}%` }}></div>
          </div>
        </div>

        <div className="bg-slate-900 border border-amber-500/30 p-5 rounded-3xl shadow-xl">
          <span className="text-xs text-slate-400">Total ONU / ONU EPON</span>
          <div className="text-3xl font-black text-emerald-400 mt-1 flex items-center space-x-2">
            <Server className="w-7 h-7 text-emerald-400" />
            <span>{selectedOlt.onlineOnu} <span className="text-sm font-normal text-slate-400">/ {selectedOlt.totalOnu}</span></span>
          </div>
          <span className="text-[11px] text-slate-400 mt-2 block">{selectedOlt.offlineOnu} ONU Offline / Loss</span>
        </div>

        <div className="bg-slate-900 border border-amber-500/30 p-5 rounded-3xl shadow-xl">
          <span className="text-xs text-slate-400">Uptime Sistem OLT</span>
          <div className="text-sm font-bold text-slate-100 mt-2">{selectedOlt.uptime}</div>
          <span className="text-[11px] text-amber-400 mt-2 block">Model: {selectedOlt.model}</span>
        </div>
      </div>

      {/* PON Ports Table */}
      <div className="bg-slate-900 border border-amber-500/30 p-6 rounded-3xl shadow-xl space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <h4 className="font-bold text-base text-slate-100">Status Port PON (GPON SN / EPON LLID) - {selectedOlt.name}</h4>
          <span className="text-xs bg-emerald-500/20 text-emerald-400 px-3 py-1 rounded-full font-bold">
            All Ports Active
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((pon) => (
            <div key={pon} className="p-4 bg-slate-950 border border-slate-800 rounded-2xl space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-sm text-slate-200">PON Port {pon}</span>
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
              </div>
              <div className="text-xs text-slate-400 space-y-1">
                <div>Terhubung: <strong className="text-amber-400">64 / 64 ONU</strong></div>
                <div>Redaman RX: <strong className="text-emerald-400">-19.2 dBm</strong></div>
                <div>Protocol: <strong className="text-purple-400">{selectedOlt.name.includes('EPON') ? 'EPON (LLID)' : 'GPON (SN)'}</strong></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ADD OLT MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-amber-500/40 rounded-3xl w-full max-w-md p-6 shadow-2xl relative text-slate-100">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white p-1 rounded-full bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-xl font-black text-slate-100 mb-4">Tambah OLT Baru (GPON / EPON)</h3>

            <form onSubmit={handleAddOltSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Nama OLT</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Contoh: OLT Cileungsi"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-slate-100 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Alamat IP OLT</label>
                <input
                  type="text"
                  value={ip}
                  onChange={(e) => setIp(e.target.value)}
                  placeholder="10.10.100.5"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-slate-100 focus:outline-none font-mono"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Tipe Teknologi</label>
                <select
                  value={oltType}
                  onChange={(e) => setOltType(e.target.value as any)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-amber-400 font-bold focus:outline-none"
                >
                  <option value="GPON">GPON (Huawei / ZTE / Fiberhome)</option>
                  <option value="EPON">EPON (BDCOM / VSOL / C-Data)</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 font-extrabold py-3 rounded-xl text-xs shadow-lg"
              >
                Hubungkan OLT Sekarang
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
