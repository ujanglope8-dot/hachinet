import React, { useState } from 'react';
import { Users, Wifi, Receipt, Headphones, CheckCircle2, AlertTriangle, Send } from 'lucide-react';
import { Customer, Invoice } from '../types';

interface CustomerPortalProps {
  customers: Customer[];
  invoices: Invoice[];
  onAddTicket: (issue: string, customerName: string) => void;
}

export const CustomerPortal: React.FC<CustomerPortalProps> = ({ customers, invoices, onAddTicket }) => {
  const [selectedCustomerId, setSelectedCustomerId] = useState(customers[0]?.id || '');
  const [complaintText, setComplaintText] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const currentCust = customers.find(c => c.id === selectedCustomerId) || customers[0];
  const custInvoice = invoices.find(i => i.customerId === currentCust?.id) || invoices[0];

  const handleSubmitComplaint = (e: React.FormEvent) => {
    e.preventDefault();
    if (!complaintText || !currentCust) return;
    onAddTicket(complaintText, currentCust.name);
    setComplaintText('');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  if (!currentCust) return <div className="p-6 text-slate-300">Belum ada data pelanggan.</div>;

  return (
    <div className="space-y-6">
      {/* Header & Selector */}
      <div className="bg-slate-900 border border-amber-500/30 p-5 rounded-3xl shadow-xl flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h3 className="text-xl font-black text-slate-100">Portal Khusus Pelanggan (Self-Service)</h3>
          <p className="text-xs text-slate-400">Pantau pemakaian internet, status modem, tagihan, dan ajukan komplain secara mandiri</p>
        </div>
        <div className="flex items-center space-x-3 w-full md:w-auto">
          <span className="text-xs text-slate-300 font-semibold">Pilih Akun Pelanggan:</span>
          <select
            value={selectedCustomerId}
            onChange={(e) => setSelectedCustomerId(e.target.value)}
            className="bg-slate-800 border border-slate-700 text-xs rounded-xl px-4 py-2 text-amber-400 font-bold focus:outline-none"
          >
            {customers.map(c => (
              <option key={c.id} value={c.id}>{c.name} ({c.modemSn})</option>
            ))}
          </select>
        </div>
      </div>

      {submitted && (
        <div className="p-4 bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs rounded-2xl flex items-center space-x-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="font-semibold">Komplain atau tiket Anda berhasil dikirim ke teknisi Hachinet!</span>
        </div>
      )}

      {/* Customer Status & Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Profile Card */}
        <div className="bg-slate-900 border border-amber-500/30 p-6 rounded-3xl shadow-xl space-y-4">
          <div className="flex items-center space-x-3 pb-3 border-b border-slate-800">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
              🐝
            </div>
            <div>
              <h4 className="font-bold text-base text-slate-100">{currentCust.name}</h4>
              <p className="text-xs text-amber-400">{currentCust.packageType}</p>
            </div>
          </div>
          <div className="text-xs space-y-2 text-slate-300">
            <div>Alamat: <strong className="text-slate-100">{currentCust.address}</strong></div>
            <div>No WhatsApp: <strong className="text-slate-100">+{currentCust.whatsapp}</strong></div>
            <div>SN Modem: <strong className="text-amber-400 font-mono">{currentCust.modemSn}</strong></div>
            <div>Masa Aktif: <strong className="text-emerald-400">{currentCust.packageExpiry}</strong></div>
          </div>
        </div>

        {/* Real-time Usage & Status */}
        <div className="bg-slate-900 border border-amber-500/30 p-6 rounded-3xl shadow-xl space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <h4 className="font-bold text-base text-slate-100">Status & Pemakaian</h4>
            <span className={`px-2.5 py-0.5 rounded-full font-bold text-[10px] uppercase ${
              currentCust.modemStatus === 'online' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'
            }`}>
              {currentCust.modemStatus}
            </span>
          </div>
          <div className="space-y-3 text-xs">
            <div>
              <span className="text-slate-400">Kecepatan Down / Up:</span>
              <div className="font-bold text-amber-400 text-sm mt-0.5">↓ {currentCust.downloadSpeed} Mbps | ↑ {currentCust.uploadSpeed} Mbps</div>
            </div>
            <div>
              <span className="text-slate-400">Total Akumulasi Pemakaian:</span>
              <div className="font-bold text-blue-400 text-sm mt-0.5">{currentCust.bandwidthUsageGb} GB</div>
            </div>
            <div>
              <span className="text-slate-400">Latensi Jaringan:</span>
              <div className="font-bold text-emerald-400 text-sm mt-0.5">{currentCust.latency} ms</div>
            </div>
          </div>
        </div>

        {/* Billing & Invoice Status */}
        <div className="bg-slate-900 border border-amber-500/30 p-6 rounded-3xl shadow-xl space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <h4 className="font-bold text-base text-slate-100">Status Tagihan</h4>
            <span className="text-xs font-bold text-amber-400">{custInvoice ? custInvoice.id : 'INV-000'}</span>
          </div>
          <div className="space-y-3 text-xs">
            <div>
              <span className="text-slate-400">Nominal Tagihan:</span>
              <div className="font-bold text-emerald-400 text-base mt-0.5">Rp {custInvoice ? custInvoice.amount.toLocaleString('id-ID') : '0'}</div>
            </div>
            <div>
              <span className="text-slate-400">Jatuh Tempo:</span>
              <div className="font-bold text-slate-100 mt-0.5">{custInvoice ? custInvoice.dueDate : '-'}</div>
            </div>
            <div>
              <span className="text-slate-400">Status Pembayaran:</span>
              <div className="font-bold text-amber-400 uppercase mt-0.5">{custInvoice ? custInvoice.status : '-'}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Complaint Form for Customer */}
      <div className="bg-slate-900 border border-amber-500/30 p-6 rounded-3xl shadow-xl space-y-4">
        <h4 className="font-bold text-base text-slate-100">Form Komplain / Pengaduan Kendala Internet</h4>
        <p className="text-xs text-slate-400">Sampaikan kendala koneksi Anda agar langsung diteruskan ke tim teknis Hachinet.</p>

        <form onSubmit={handleSubmitComplaint} className="space-y-4">
          <textarea
            value={complaintText}
            onChange={(e) => setComplaintText(e.target.value)}
            placeholder="Tuliskan kendala Anda di sini (contoh: Lampu LOS modem berkedip merah / internet lambat)..."
            rows={3}
            className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-xs text-slate-100 focus:outline-none focus:border-amber-500"
            required
          />
          <button
            type="submit"
            className="bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-slate-950 font-extrabold px-6 py-3 rounded-xl text-xs shadow-lg flex items-center space-x-2"
          >
            <Send className="w-4 h-4" />
            <span>Kirim Komplain & Tiket</span>
          </button>
        </form>
      </div>
    </div>
  );
};
