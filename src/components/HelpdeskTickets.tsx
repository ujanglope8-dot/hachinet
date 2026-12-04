import React, { useState } from 'react';
import { Headphones, Plus, CheckCircle2, Clock, AlertTriangle, X, Wrench, UserPlus } from 'lucide-react';

export interface Ticket {
  id: string;
  customerName: string;
  category: 'maintenance' | 'psb' | 'trouble';
  issue: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  status: 'open' | 'in_progress' | 'resolved';
  technician: string;
  createdAt: string;
}

const initialTickets: Ticket[] = [
  {
    id: 'TCK-001',
    customerName: 'Ahmad Fauzi',
    category: 'maintenance',
    issue: 'Koneksi internet sering RTO saat malam hari',
    priority: 'medium',
    status: 'in_progress',
    technician: 'Budi Teknisi',
    createdAt: '2026-12-04 09:30'
  },
  {
    id: 'TCK-002',
    customerName: 'Siti Rahmawati',
    category: 'psb',
    issue: 'Pasang Sambungan Baru (PSB) ODP-ANGGREK-01',
    priority: 'high',
    status: 'open',
    technician: 'Joko Teknisi',
    createdAt: '2026-12-04 11:15'
  }
];

interface HelpdeskTicketsProps {
  tickets: Ticket[];
  onAddTicket: (ticket: Ticket) => void;
  onResolveTicket: (id: string) => void;
}

export const HelpdeskTickets: React.FC<HelpdeskTicketsProps> = ({ tickets, onAddTicket, onResolveTicket }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [category, setCategory] = useState<'maintenance' | 'psb' | 'trouble'>('maintenance');
  const [issue, setIssue] = useState('');
  const [priority, setPriority] = useState<'low' | 'medium' | 'high' | 'critical'>('medium');
  const [successMsg, setSuccessMsg] = useState('');

  const handleAddTicketSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !issue) return;

    const newTicket: Ticket = {
      id: `TCK-${Math.floor(Math.random() * 900) + 100}`,
      customerName,
      category,
      issue,
      priority,
      status: 'open',
      technician: 'Budi Teknisi',
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16)
    };

    onAddTicket(newTicket);
    setIsModalOpen(false);
    setCustomerName('');
    setIssue('');
    setSuccessMsg(`Tiket ${category.toUpperCase()} untuk ${customerName} berhasil dibuat!`);
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-slate-900 border border-amber-500/30 p-5 rounded-3xl shadow-xl flex items-center justify-between">
        <div>
          <h3 className="text-xl font-black text-slate-100">Tiket Maintenance & PSB (Pasang Sambungan Baru)</h3>
          <p className="text-xs text-slate-400">Kelola jadwal perawatan jaringan (maintenance) dan pendaftaran instalasi pelanggan baru (PSB)</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center space-x-1.5 bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-slate-950 font-extrabold px-4 py-2 rounded-xl text-xs shadow-lg"
        >
          <Plus className="w-4 h-4" />
          <span>Buat Tiket Maintenance / PSB</span>
        </button>
      </div>

      {successMsg && (
        <div className="p-4 bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs rounded-2xl flex items-center space-x-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="font-semibold">{successMsg}</span>
        </div>
      )}

      {/* Tickets Table */}
      <div className="bg-slate-900 border border-amber-500/30 rounded-3xl shadow-xl overflow-hidden">
        <div className="p-4 bg-slate-800/80 border-b border-slate-700 font-bold text-xs text-amber-400 uppercase tracking-wider">
          Daftar Tiket Aktif ({tickets.length})
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950 text-slate-400 uppercase font-semibold">
              <tr>
                <th className="p-3.5">ID & Pelanggan</th>
                <th className="p-3.5">Kategori</th>
                <th className="p-3.5">Detail Kendala / PSB</th>
                <th className="p-3.5">Prioritas</th>
                <th className="p-3.5">Status & Teknisi</th>
                <th className="p-3.5">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {tickets.map((t) => (
                <tr key={t.id} className="hover:bg-slate-800/50 transition">
                  <td className="p-3.5">
                    <div className="font-mono font-bold text-amber-400">{t.id}</div>
                    <div className="text-slate-100 font-semibold mt-0.5">{t.customerName}</div>
                  </td>
                  <td className="p-3.5">
                    <span className={`px-2.5 py-1 rounded-full font-extrabold text-[10px] uppercase ${
                      t.category === 'psb' ? 'bg-purple-500/20 text-purple-400' : 'bg-blue-500/20 text-blue-400'
                    }`}>
                      {t.category}
                    </span>
                  </td>
                  <td className="p-3.5 max-w-xs text-slate-200">{t.issue}</td>
                  <td className="p-3.5">
                    <span className={`px-2.5 py-1 rounded-full font-bold text-[10px] uppercase ${
                      t.priority === 'critical' ? 'bg-red-500/20 text-red-400 animate-pulse' :
                      t.priority === 'high' ? 'bg-amber-500/20 text-amber-400' : 'bg-blue-500/20 text-blue-400'
                    }`}>
                      {t.priority}
                    </span>
                  </td>
                  <td className="p-3.5">
                    <div className="font-bold text-slate-200">{t.status.toUpperCase()}</div>
                    <div className="text-[10px] text-amber-400 mt-0.5">Teknisi: {t.technician}</div>
                  </td>
                  <td className="p-3.5">
                    {t.status !== 'resolved' ? (
                      <button
                        onClick={() => onResolveTicket(t.id)}
                        className="px-3 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold rounded-xl shadow-md"
                      >
                        Selesaikan
                      </button>
                    ) : (
                      <span className="text-emerald-400 font-bold text-[11px] flex items-center space-x-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Selesai</span>
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ADD TICKET MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-amber-500/40 rounded-3xl w-full max-w-md p-6 shadow-2xl relative text-slate-100">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white p-1 rounded-full bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-xl font-black text-slate-100 mb-4">Buat Tiket Maintenance / PSB Baru</h3>

            <form onSubmit={handleAddTicketSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Kategori Tiket</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as any)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-amber-400 font-bold focus:outline-none"
                >
                  <option value="maintenance">Maintenance (Perawatan Jaringan / Gangguan)</option>
                  <option value="psb">PSB (Pasang Sambungan Baru Pelanggan)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Nama Pelanggan / Lokasi</label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Contoh: Dewi Lestari"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-slate-100 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Deskripsi & Catatan Pekerjaan</label>
                <textarea
                  value={issue}
                  onChange={(e) => setIssue(e.target.value)}
                  placeholder="Jelaskan detail pekerjaan..."
                  rows={3}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-slate-100 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Prioritas</label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as any)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-amber-400 font-bold focus:outline-none"
                >
                  <option value="low">Rendah (Low)</option>
                  <option value="medium">Sedang (Medium)</option>
                  <option value="high">Tinggi (High)</option>
                  <option value="critical">Kritis (Critical)</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 font-extrabold py-3 rounded-xl text-xs shadow-lg"
              >
                Simpan Tiket
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
