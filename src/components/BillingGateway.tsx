import React, { useState } from 'react';
import { Receipt, Send, CheckCircle2, AlertCircle, Clock, Smartphone, Plus, X } from 'lucide-react';
import { Invoice } from '../types';

interface BillingGatewayProps {
  invoices: Invoice[];
  onUpdateInvoice: (updated: Invoice) => void;
  onAddInvoice: (newInv: Invoice) => void;
}

export const BillingGateway: React.FC<BillingGatewayProps> = ({ invoices, onUpdateInvoice, onAddInvoice }) => {
  const [successMsg, setSuccessMsg] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Form
  const [custName, setCustName] = useState('');
  const [packageName, setPackageName] = useState('Hachi Fiber 50 Mbps');
  const [amount, setAmount] = useState('250000');
  const [dueDate, setDueDate] = useState('2026-12-30');

  const handleSendWaReminder = (invoice: Invoice, type: 'before' | 'on_due' | 'overdue') => {
    let updated = { ...invoice };
    if (type === 'before') updated.waStatus = 'sent_before_due';
    if (type === 'on_due') updated.waStatus = 'sent_on_due';
    if (type === 'overdue') updated.waStatus = 'sent_overdue';

    onUpdateInvoice(updated);
    setSuccessMsg(`Pesan WhatsApp Gateway berhasil dikirim ke pelanggan ${invoice.customerName} (${type.toUpperCase()} REMINDER)!`);
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  const handleMarkPaid = (invoice: Invoice) => {
    let updated = { ...invoice, status: 'paid' as const, waStatus: 'success_paid' as const };
    onUpdateInvoice(updated);
    setSuccessMsg(`Invoice ${invoice.id} untuk ${invoice.customerName} telah DIBAYAR LUNAS. Notifikasi sukses dikirim via WA!`);
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  const handleAddInvoiceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!custName) return;

    const newInv: Invoice = {
      id: `INV-2026-${Math.floor(Math.random() * 900) + 100}`,
      customerId: `cust-${Date.now()}`,
      customerName: custName,
      package: packageName,
      amount: Number(amount),
      dueDate,
      status: 'unpaid',
      waStatus: 'sent_before_due',
      createdAt: new Date().toISOString().substring(0, 10)
    };

    onAddInvoice(newInv);
    setIsAddModalOpen(false);
    setCustName('');
    setSuccessMsg(`Invoice tagihan untuk ${custName} berhasil ditambahkan!`);
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-slate-900 border border-amber-500/30 p-5 rounded-3xl shadow-xl flex items-center justify-between">
        <div>
          <h3 className="text-xl font-black text-slate-100">Billing & WhatsApp Gateway</h3>
          <p className="text-xs text-slate-400">Kelola tagihan, pengingat otomatis sebelum/saat/lewat jatuh tempo, dan notifikasi lunas</p>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center space-x-1.5 bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-slate-950 font-extrabold px-4 py-2 rounded-xl text-xs shadow-lg"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Tagihan</span>
          </button>
        </div>
      </div>

      {successMsg && (
        <div className="p-4 bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs rounded-2xl flex items-center space-x-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="font-semibold">{successMsg}</span>
        </div>
      )}

      {/* Invoices Table */}
      <div className="bg-slate-900 border border-amber-500/30 rounded-3xl shadow-xl overflow-hidden">
        <div className="p-4 bg-slate-800/80 border-b border-slate-700 font-bold text-xs text-amber-400 uppercase tracking-wider">
          Daftar Tagihan & WhatsApp Gateway Automation
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950 text-slate-400 uppercase font-semibold">
              <tr>
                <th className="p-3.5">ID Invoice & Pelanggan</th>
                <th className="p-3.5">Paket & Nominal</th>
                <th className="p-3.5">Jatuh Tempo</th>
                <th className="p-3.5">Status Pembayaran</th>
                <th className="p-3.5">Status WA Gateway</th>
                <th className="p-3.5">Aksi & Kirim WA</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {invoices.map((inv) => (
                <tr key={inv.id} className="hover:bg-slate-800/50 transition">
                  <td className="p-3.5">
                    <div className="font-mono font-bold text-amber-400">{inv.id}</div>
                    <div className="text-slate-100 font-semibold mt-0.5">{inv.customerName}</div>
                  </td>
                  <td className="p-3.5">
                    <div className="text-slate-200">{inv.package}</div>
                    <div className="font-bold text-emerald-400 mt-0.5">Rp {inv.amount.toLocaleString('id-ID')}</div>
                  </td>
                  <td className="p-3.5 font-mono text-slate-300">{inv.dueDate}</td>
                  <td className="p-3.5">
                    <span className={`px-2.5 py-1 rounded-full font-bold text-[10px] uppercase ${
                      inv.status === 'paid' ? 'bg-emerald-500/20 text-emerald-400' :
                      inv.status === 'overdue' ? 'bg-red-500/20 text-red-400' : 'bg-amber-500/20 text-amber-400'
                    }`}>
                      {inv.status}
                    </span>
                  </td>
                  <td className="p-3.5">
                    <span className="text-[11px] text-slate-300 bg-slate-950 px-2.5 py-1 rounded-lg border border-slate-800">
                      {inv.waStatus.replace(/_/g, ' ').toUpperCase()}
                    </span>
                  </td>
                  <td className="p-3.5">
                    <div className="flex items-center space-x-2">
                      {inv.status !== 'paid' ? (
                        <>
                          <button
                            onClick={() => handleSendWaReminder(inv, 'before')}
                            className="px-2.5 py-1.5 bg-blue-500/20 text-blue-400 hover:bg-blue-500/30 rounded-xl font-bold flex items-center space-x-1 border border-blue-500/30"
                            title="Kirim Pengingat Sebelum Jatuh Tempo"
                          >
                            <Send className="w-3.5 h-3.5" />
                            <span>H-3</span>
                          </button>
                          <button
                            onClick={() => handleSendWaReminder(inv, 'overdue')}
                            className="px-2.5 py-1.5 bg-red-500/20 text-red-400 hover:bg-red-500/30 rounded-xl font-bold flex items-center space-x-1 border border-red-500/30"
                            title="Kirim Peringatan Lewat Jatuh Tempo"
                          >
                            <AlertCircle className="w-3.5 h-3.5" />
                            <span>Lewat</span>
                          </button>
                          <button
                            onClick={() => handleMarkPaid(inv)}
                            className="px-3 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-slate-950 rounded-xl font-bold flex items-center space-x-1 shadow-md"
                            title="Tandai Lunas & Kirim Struk WA"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Lunas</span>
                          </button>
                        </>
                      ) : (
                        <span className="text-emerald-400 font-bold flex items-center space-x-1 text-xs">
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Lunas & Terkirim Struk</span>
                        </span>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ADD INVOICE MODAL */}
      {isAddModalOpen && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-amber-500/40 rounded-3xl w-full max-w-md p-6 shadow-2xl relative text-slate-100">
            <button
              onClick={() => setIsAddModalOpen(false)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white p-1 rounded-full bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-xl font-black text-slate-100 mb-4">Tambah Tagihan Invoice Baru</h3>

            <form onSubmit={handleAddInvoiceSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Nama Pelanggan</label>
                <input
                  type="text"
                  value={custName}
                  onChange={(e) => setCustName(e.target.value)}
                  placeholder="Contoh: Rian Hidayat"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-slate-100 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Paket Layanan</label>
                <input
                  type="text"
                  value={packageName}
                  onChange={(e) => setPackageName(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-slate-100 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Nominal (Rp)</label>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-slate-100 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Jatuh Tempo</label>
                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-slate-100 focus:outline-none"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 font-extrabold py-3 rounded-xl text-xs shadow-lg"
              >
                Simpan & Buat Tagihan
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
