import React, { useState } from 'react';
import { 
  Users, 
  MessageSquare, 
  Power, 
  Lock, 
  Unlock, 
  RefreshCw, 
  Settings, 
  ExternalLink, 
  Thermometer, 
  Wifi, 
  Key, 
  Search,
  ShieldCheck,
  Eye,
  X,
  UserPlus,
  Activity,
  Zap
} from 'lucide-react';
import { Customer } from '../types';

interface CustomerDataProps {
  customers: Customer[];
  onUpdateCustomer: (updated: Customer) => void;
  onAddCustomer: (newCust: Customer) => void;
}

export const CustomerData: React.FC<CustomerDataProps> = ({ customers, onUpdateCustomer, onAddCustomer }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [actionMsg, setActionMsg] = useState('');
  const [selectedViewCustomer, setSelectedViewCustomer] = useState<Customer | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Add Customer Form state
  const [newName, setNewName] = useState('');
  const [newWa, setNewWa] = useState('');
  const [newAddress, setNewAddress] = useState('');
  const [newNik, setNewNik] = useState('');
  const [newSn, setNewSn] = useState('');

  const filteredCustomers = customers.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.modemSn.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.whatsapp.includes(searchTerm)
  );

  const handleAction = (customer: Customer, actionType: string) => {
    let updated = { ...customer };
    let msg = '';

    if (actionType === 'isolir') {
      updated.modemStatus = updated.modemStatus === 'isolir' ? 'online' : 'isolir';
      updated.uploadSpeed = updated.modemStatus === 'isolir' ? 0 : 50;
      updated.downloadSpeed = updated.modemStatus === 'isolir' ? 0 : 50;
      msg = `Status pelanggan ${customer.name} berhasil diubah menjadi: ${updated.modemStatus.toUpperCase()}`;
    } else if (actionType === 'reboot') {
      msg = `Perintah REBOOT dikirim ke modem ${customer.modemSn} (${customer.name})`;
    } else if (actionType === 'reset') {
      msg = `Modem ${customer.modemSn} berhasil di-RESET ke pengaturan pabrik.`;
    } else if (actionType === 'unconfig') {
      msg = `Konfigurasi TR-069 pada modem ${customer.modemSn} telah dihapus (Unconfigured).`;
    } else if (actionType === 'mikrotik_sync') {
      msg = `PPPoE user ${customer.pppoeUser} berhasil disinkronkan ulang ke Mikrotik L2TP/RADIUS.`;
    } else if (actionType === 'change_package') {
      updated.packageType = updated.packageType.includes('100') ? 'Hachi Fiber 50 Mbps' : 'Hachi Gamer 100 Mbps';
      msg = `Paket layanan ${customer.name} berhasil diubah ke ${updated.packageType}`;
    }

    onUpdateCustomer(updated);
    if (selectedViewCustomer && selectedViewCustomer.id === updated.id) {
      setSelectedViewCustomer(updated);
    }
    setActionMsg(msg);
    setTimeout(() => setActionMsg(''), 4000);
  };

  const handleCreateCustomerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newWa || !newSn) return;

    const newCust: Customer = {
      id: `cust-${Date.now()}`,
      name: newName,
      whatsapp: newWa,
      address: newAddress || 'Jl. Jenderal Sudirman No. 10, Jakarta',
      nikKtp: newNik || '3171012345670099',
      coordinates: '-6.2088, 106.8456',
      odpId: 'ODP-MELATI-01',
      odcId: 'ODC-JKT-01',
      modemSn: newSn,
      modemIp: `192.168.100.${Math.floor(Math.random() * 150) + 50}`,
      modemStatus: 'online',
      modemHealth: 'excellent',
      modemTemp: 41.2,
      oltTemp: 38.2,
      latency: 5.5,
      uploadSpeed: 50,
      downloadSpeed: 50,
      packageType: 'Hachi Fiber 50 Mbps',
      packageExpiry: '2027-01-15',
      pppoeUser: `${newName.toLowerCase().split(' ')[0]}_${Math.floor(Math.random() * 900) + 100}`,
      pppoePass: Math.random().toString(36).substring(2, 10),
      bandwidthUsageGb: 45.2
    };

    onAddCustomer(newCust);
    setIsAddModalOpen(false);
    setNewName('');
    setNewWa('');
    setNewAddress('');
    setNewNik('');
    setNewSn('');
    setActionMsg(`Pelanggan baru ${newName} berhasil ditambahkan!`);
    setTimeout(() => setActionMsg(''), 4000);
  };

  return (
    <div className="space-y-6">
      {/* Header & Search */}
      <div className="bg-slate-900 border border-amber-500/30 p-5 rounded-3xl shadow-xl flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h3 className="text-xl font-black text-slate-100">Data Pelanggan & Menu View Pelanggan</h3>
          <p className="text-xs text-slate-400">Tabel 1 utama dengan tombol View Pelanggan untuk melihat detail PPPoE, kesehatan, suhu, & redaman optik</p>
        </div>
        <div className="flex items-center space-x-3 w-full md:w-auto">
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3.5 top-3 w-4 h-4 text-amber-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Cari nama, SN modem, No WA..."
              className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-10 pr-4 py-2 text-xs text-slate-100 focus:outline-none focus:border-amber-500"
            />
          </div>
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center space-x-1.5 bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-slate-950 font-extrabold px-4 py-2 rounded-xl text-xs shadow-lg shrink-0"
          >
            <UserPlus className="w-4 h-4" />
            <span>Tambah Pelanggan</span>
          </button>
        </div>
      </div>

      {actionMsg && (
        <div className="p-4 bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs rounded-2xl flex items-center space-x-2">
          <ShieldCheck className="w-5 h-5 text-amber-400 shrink-0" />
          <span className="font-semibold">{actionMsg}</span>
        </div>
      )}

      {/* TABLE 1: Main Customer Table */}
      <div className="bg-slate-900 border border-amber-500/30 rounded-3xl shadow-xl overflow-hidden">
        <div className="p-4 bg-slate-800/80 border-b border-slate-700 font-bold text-xs text-amber-400 uppercase tracking-wider flex items-center justify-between">
          <span>Tabel 1: Data Pelanggan Utama & Konsol Modem</span>
          <span className="text-slate-400 font-normal">{filteredCustomers.length} Pelanggan Ditemukan</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950 text-slate-400 uppercase font-semibold">
              <tr>
                <th className="p-3.5">Nama & No WA</th>
                <th className="p-3.5">SN & IP Modem (Console Link)</th>
                <th className="p-3.5">NIK KTP</th>
                <th className="p-3.5">Alamat & Tikor Rumah</th>
                <th className="p-3.5 text-center">View Pelanggan (Detail Lengkap)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {filteredCustomers.map((cust) => (
                <tr key={cust.id} className="hover:bg-slate-800/50 transition">
                  <td className="p-3.5">
                    <div className="font-bold text-slate-100 text-sm">{cust.name}</div>
                    <a 
                      href={`https://wa.me/${cust.whatsapp}`} 
                      target="_blank" 
                      rel="noreferrer"
                      className="text-emerald-400 font-medium hover:underline flex items-center mt-1 space-x-1"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>+{cust.whatsapp}</span>
                    </a>
                  </td>
                  <td className="p-3.5">
                    <div className="font-mono text-amber-400 font-bold">{cust.modemSn}</div>
                    <a 
                      href={`http://${cust.modemIp}`} 
                      target="_blank" 
                      rel="noreferrer"
                      className="text-blue-400 font-mono hover:underline flex items-center mt-1 space-x-1"
                    >
                      <ExternalLink className="w-3 h-3" />
                      <span>{cust.modemIp} (Console)</span>
                    </a>
                  </td>
                  <td className="p-3.5 font-mono text-slate-300">{cust.nikKtp}</td>
                  <td className="p-3.5">
                    <div className="text-slate-200">{cust.address}</div>
                    <div className="text-[10px] text-amber-500/80 font-mono mt-0.5">Tikor: {cust.coordinates}</div>
                  </td>
                  <td className="p-3.5 text-center">
                    <button
                      onClick={() => setSelectedViewCustomer(cust)}
                      className="px-3.5 py-2 bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-slate-950 font-extrabold rounded-xl shadow-md inline-flex items-center space-x-1.5 transition transform hover:scale-105"
                    >
                      <Eye className="w-4 h-4" />
                      <span>View Pelanggan</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* VIEW PELANGGAN MODAL (Contains PPPoE, Secret, Attenuation / Redaman, Temperatures, & Actions) */}
      {selectedViewCustomer && (
        <div className="fixed inset-0 bg-slate-950/85 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-amber-500/50 rounded-3xl w-full max-w-2xl p-6 shadow-2xl relative text-slate-100 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedViewCustomer(null)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white p-1 rounded-full bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center space-x-3 mb-6 pb-4 border-b border-slate-800">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400 font-bold text-xl">
                🐝
              </div>
              <div>
                <h3 className="text-xl font-black text-slate-100">Detail View Pelanggan: {selectedViewCustomer.name}</h3>
                <p className="text-xs text-amber-300">PPPoE, Secret Password, Redaman Modem & OLT, Suhu, & Status Jaringan</p>
              </div>
            </div>

            <div className="space-y-5">
              {/* Status, Attenuation (Redaman), & Health Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <div className="bg-slate-950 p-3 rounded-2xl border border-slate-800">
                  <span className="text-[11px] text-slate-400">Status Modem</span>
                  <div className={`mt-1 font-bold text-xs uppercase ${
                    selectedViewCustomer.modemStatus === 'online' ? 'text-emerald-400' : 'text-red-400'
                  }`}>
                    {selectedViewCustomer.modemStatus}
                  </div>
                </div>

                <div className="bg-slate-950 p-3 rounded-2xl border border-slate-800">
                  <span className="text-[11px] text-slate-400">Redaman Modem (RX)</span>
                  <div className="mt-1 font-bold text-xs text-emerald-400 font-mono">
                    -19.4 dBm
                  </div>
                </div>

                <div className="bg-slate-950 p-3 rounded-2xl border border-slate-800">
                  <span className="text-[11px] text-slate-400">Redaman OLT Port</span>
                  <div className="mt-1 font-bold text-xs text-amber-400 font-mono">
                    -18.8 dBm
                  </div>
                </div>

                <div className="bg-slate-950 p-3 rounded-2xl border border-slate-800">
                  <span className="text-[11px] text-slate-400">Suhu Modem / OLT</span>
                  <div className="mt-1 font-bold text-xs text-amber-400">
                    {selectedViewCustomer.modemTemp}°C / {selectedViewCustomer.oltTemp}°C
                  </div>
                </div>
              </div>

              {/* PPPoE & Secret Password Card */}
              <div className="bg-slate-950 p-4 rounded-2xl border border-amber-500/30 space-y-2">
                <div className="text-xs font-bold text-amber-400 flex items-center space-x-1.5">
                  <Key className="w-4 h-4" />
                  <span>PPPoE Username & Secret Password (Mikrotik)</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs pt-1">
                  <div>
                    <span className="text-slate-400">PPPoE Username:</span>
                    <div className="font-mono font-bold text-slate-100">{selectedViewCustomer.pppoeUser}</div>
                  </div>
                  <div>
                    <span className="text-slate-400">PPPoE Secret (Password):</span>
                    <div className="font-mono font-bold text-purple-400 bg-slate-900 px-2.5 py-1 rounded-lg border border-slate-800 w-fit">
                      {selectedViewCustomer.pppoePass}
                    </div>
                  </div>
                </div>
              </div>

              {/* Package & Usage */}
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2">
                <div className="text-xs font-bold text-amber-400 flex items-center space-x-1.5">
                  <Activity className="w-4 h-4" />
                  <span>Paket Layanan & Pemakaian Bandwidth</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs pt-1">
                  <div>
                    <span className="text-slate-400">Paket:</span>
                    <div className="font-bold text-slate-100">{selectedViewCustomer.packageType}</div>
                  </div>
                  <div>
                    <span className="text-slate-400">Masa Aktif:</span>
                    <div className="font-bold text-emerald-400">{selectedViewCustomer.packageExpiry}</div>
                  </div>
                  <div>
                    <span className="text-slate-400">Total Pemakaian:</span>
                    <div className="font-bold text-amber-400">{selectedViewCustomer.bandwidthUsageGb} GB</div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 border-t border-slate-800">
                <div className="text-xs font-bold text-slate-300 mb-2.5">Aksi Manajemen & Troubleshooting:</div>
                <div className="flex flex-wrap gap-2.5">
                  <button
                    onClick={() => handleAction(selectedViewCustomer, 'isolir')}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center space-x-1.5 ${
                      selectedViewCustomer.modemStatus === 'isolir' ? 'bg-emerald-500 text-slate-950' : 'bg-red-500/20 text-red-400 border border-red-500/30'
                    }`}
                  >
                    {selectedViewCustomer.modemStatus === 'isolir' ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                    <span>{selectedViewCustomer.modemStatus === 'isolir' ? 'Buka Isolir' : 'Isolir Pelanggan'}</span>
                  </button>
                  <button
                    onClick={() => handleAction(selectedViewCustomer, 'reboot')}
                    className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-amber-400 rounded-xl text-xs font-bold flex items-center space-x-1.5 border border-slate-700"
                  >
                    <RefreshCw className="w-4 h-4" />
                    <span>Reboot Modem</span>
                  </button>
                  <button
                    onClick={() => handleAction(selectedViewCustomer, 'reset')}
                    className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-amber-400 rounded-xl text-xs font-bold border border-slate-700"
                  >
                    Reset Pabrik
                  </button>
                  <button
                    onClick={() => handleAction(selectedViewCustomer, 'unconfig')}
                    className="px-3.5 py-2 bg-red-500/20 text-red-400 hover:bg-red-500/30 rounded-xl text-xs font-bold border border-red-500/30"
                  >
                    Unconfigur
                  </button>
                  <button
                    onClick={() => handleAction(selectedViewCustomer, 'mikrotik_sync')}
                    className="px-3.5 py-2 bg-amber-500/20 text-amber-400 hover:bg-amber-500/30 rounded-xl text-xs font-bold border border-amber-500/30"
                  >
                    Re-config Mikrotik
                  </button>
                  <button
                    onClick={() => handleAction(selectedViewCustomer, 'change_package')}
                    className="px-3.5 py-2 bg-amber-500 text-slate-950 rounded-xl text-xs font-extrabold"
                  >
                    Rubah Paket
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ADD CUSTOMER MODAL */}
      {isAddModalOpen && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-amber-500/40 rounded-3xl w-full max-w-md p-6 shadow-2xl relative text-slate-100">
            <button
              onClick={() => setIsAddModalOpen(false)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white p-1 rounded-full bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-xl font-black text-slate-100 mb-4">Tambah Pelanggan Baru</h3>

            <form onSubmit={handleCreateCustomerSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Nama Lengkap</label>
                <input
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="Contoh: Joko Widodo"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-slate-100 focus:outline-none focus:border-amber-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Nomor WhatsApp</label>
                <input
                  type="text"
                  value={newWa}
                  onChange={(e) => setNewWa(e.target.value)}
                  placeholder="6281234567890"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-slate-100 focus:outline-none focus:border-amber-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Serial Number (SN) Modem</label>
                <input
                  type="text"
                  value={newSn}
                  onChange={(e) => setNewSn(e.target.value)}
                  placeholder="HWTC99887766"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-slate-100 focus:outline-none focus:border-amber-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Alamat Rumah</label>
                <input
                  type="text"
                  value={newAddress}
                  onChange={(e) => setNewAddress(e.target.value)}
                  placeholder="Jl. Melati No. 5, Jakarta"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-slate-100 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">NIK KTP</label>
                <input
                  type="text"
                  value={newNik}
                  onChange={(e) => setNewNik(e.target.value)}
                  placeholder="3171012345670001"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-slate-100 focus:outline-none focus:border-amber-500"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-slate-950 font-extrabold py-3 rounded-xl text-xs shadow-lg"
              >
                Simpan & Tambah Pelanggan
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
