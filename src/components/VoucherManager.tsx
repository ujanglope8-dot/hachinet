import React, { useState } from 'react';
import { Ticket, Plus, CheckCircle2, QrCode, Smartphone, Zap } from 'lucide-react';

interface Voucher {
  id: string;
  code: string;
  profile: string;
  price: number;
  status: 'unused' | 'active' | 'expired';
  createdDate: string;
}

const initialVouchers: Voucher[] = [
  { id: 'VCH-001', code: 'HACHI-5GB-1D', profile: 'Hotspot 5GB / 1 Hari', price: 5000, status: 'unused', createdDate: '2026-12-04' },
  { id: 'VCH-002', code: 'HACHI-15GB-7D', profile: 'Hotspot 15GB / 7 Hari', price: 20000, status: 'active', createdDate: '2026-12-03' },
  { id: 'VCH-003', code: 'HACHI-UNL-30D', profile: 'Hotspot Unlimited / 30 Hari', price: 75000, status: 'unused', createdDate: '2026-12-01' }
];

export const VoucherManager: React.FC = () => {
  const [vouchers, setVouchers] = useState<Voucher[]>(initialVouchers);
  const [profile, setProfile] = useState('Hotspot 5GB / 1 Hari');
  const [price, setPrice] = useState(5000);
  const [count, setCount] = useState(5);
  const [successMsg, setSuccessMsg] = useState('');

  const handleGenerateVouchers = (e: React.FormEvent) => {
    e.preventDefault();
    const newVouchers: Voucher[] = [];
    for (let i = 0; i < count; i++) {
      const code = `HC-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
      newVouchers.push({
        id: `VCH-${Date.now()}-${i}`,
        code,
        profile,
        price,
        status: 'unused',
        createdDate: new Date().toISOString().substring(0, 10)
      });
    }

    setVouchers([...newVouchers, ...vouchers]);
    setSuccessMsg(`Berhasil menghasilkan ${count} voucher hotspot baru untuk RT/RW Net!`);
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-slate-900 border border-amber-500/30 p-5 rounded-3xl shadow-xl flex items-center justify-between">
        <div>
          <h3 className="text-xl font-black text-slate-100">Manajemen Voucher Hotspot & Profil PPPoE RT/RW Net</h3>
          <p className="text-xs text-slate-400">Generate voucher eceran, atur rate limit bandwidth, dan cetak kode QR hotspot</p>
        </div>
        <span className="text-xs bg-amber-500/20 text-amber-400 px-3.5 py-1.5 rounded-2xl border border-amber-500/30 font-bold">
          {vouchers.length} Voucher Aktif
        </span>
      </div>

      {successMsg && (
        <div className="p-4 bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs rounded-2xl flex items-center space-x-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="font-semibold">{successMsg}</span>
        </div>
      )}

      {/* Grid: Generator Form & Voucher Table */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Generator Form */}
        <div className="bg-slate-900 border border-amber-500/30 p-6 rounded-3xl shadow-xl space-y-4">
          <div className="flex items-center space-x-2 pb-3 border-b border-slate-800">
            <Ticket className="w-5 h-5 text-amber-400" />
            <h4 className="font-bold text-base text-slate-100">Generator Voucher Hotspot</h4>
          </div>

          <form onSubmit={handleGenerateVouchers} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Profil Paket Hotspot</label>
              <select
                value={profile}
                onChange={(e) => {
                  setProfile(e.target.value);
                  if (e.target.value.includes('5GB')) setPrice(5000);
                  if (e.target.value.includes('15GB')) setPrice(20000);
                  if (e.target.value.includes('Unlimited')) setPrice(75000);
                }}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-amber-400 font-bold focus:outline-none"
              >
                <option value="Hotspot 5GB / 1 Hari">Hotspot 5GB / 1 Hari (Rp 5.000)</option>
                <option value="Hotspot 15GB / 7 Hari">Hotspot 15GB / 7 Hari (Rp 20.000)</option>
                <option value="Hotspot Unlimited / 30 Hari">Hotspot Unlimited / 30 Hari (Rp 75.000)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Harga Jual (Rp)</label>
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-slate-100 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Jumlah Voucher yang Dibuat</label>
              <input
                type="number"
                value={count}
                onChange={(e) => setCount(Number(e.target.value))}
                min={1}
                max={50}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-slate-100 focus:outline-none"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 font-extrabold py-3 rounded-xl text-xs shadow-lg flex items-center justify-center space-x-2"
            >
              <Zap className="w-4 h-4" />
              <span>Generate Voucher Sekarang</span>
            </button>
          </form>
        </div>

        {/* Voucher Table */}
        <div className="lg:col-span-2 bg-slate-900 border border-amber-500/30 p-6 rounded-3xl shadow-xl space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <h4 className="font-bold text-base text-slate-100">Daftar Kode Voucher Hotspot RT/RW Net</h4>
            <span className="text-xs bg-amber-500/20 text-amber-400 px-3 py-1 rounded-full font-bold">
              Active Pool
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-950 text-slate-400 uppercase font-semibold">
                <tr>
                  <th className="p-3.5">Kode Voucher</th>
                  <th className="p-3.5">Profil Paket</th>
                  <th className="p-3.5">Harga</th>
                  <th className="p-3.5">Status</th>
                  <th className="p-3.5">Tanggal Buat</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {vouchers.map((v) => (
                  <tr key={v.id} className="hover:bg-slate-800/50">
                    <td className="p-3.5 font-mono font-bold text-amber-400">{v.code}</td>
                    <td className="p-3.5 text-slate-200">{v.profile}</td>
                    <td className="p-3.5 font-bold text-emerald-400">Rp {v.price.toLocaleString('id-ID')}</td>
                    <td className="p-3.5">
                      <span className={`px-2.5 py-0.5 rounded-full font-bold text-[10px] uppercase ${
                        v.status === 'unused' ? 'bg-blue-500/20 text-blue-400' :
                        v.status === 'active' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-800 text-slate-400'
                      }`}>
                        {v.status}
                      </span>
                    </td>
                    <td className="p-3.5 font-mono text-slate-400">{v.createdDate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
