import React, { useState } from 'react';
import { UserPlus, Cpu, CheckCircle2, ShieldCheck, MapPin, Smartphone, Zap } from 'lucide-react';
import { Customer, DetectedModem } from '../types';

interface RegistrationActivationProps {
  customers: Customer[];
  onAddCustomer: (newCustomer: Customer) => void;
  detectedModems: DetectedModem[];
  onActivateDetectedModem: (modem: DetectedModem) => void;
}

export const RegistrationActivation: React.FC<RegistrationActivationProps> = ({
  customers,
  onAddCustomer,
  detectedModems,
  onActivateDetectedModem
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'registration' | 'activation'>('registration');

  // Form State
  const [name, setName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [address, setAddress] = useState('');
  const [nikKtp, setNikKtp] = useState('');
  const [coordinates, setCoordinates] = useState('-6.2146, 106.8451');
  const [odpId, setOdpId] = useState('ODP-MELATI-01');
  const [modemSn, setModemSn] = useState('');
  const [packageType, setPackageType] = useState('Hachi Fiber 50 Mbps');
  const [successMsg, setSuccessMsg] = useState('');

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !whatsapp || !nikKtp || !modemSn) {
      alert('Mohon isi semua data registrasi utama!');
      return;
    }

    const newCust: Customer = {
      id: `cust-${Date.now()}`,
      name,
      whatsapp,
      address,
      nikKtp,
      coordinates,
      odpId,
      odcId: 'ODC-JKT-01',
      modemSn,
      modemIp: `192.168.100.${Math.floor(Math.random() * 150) + 50}`,
      modemStatus: 'online',
      modemHealth: 'excellent',
      modemTemp: 40.0,
      oltTemp: 38.5,
      latency: 5.2,
      uploadSpeed: packageType.includes('100') ? 100 : packageType.includes('50') ? 50 : 30,
      downloadSpeed: packageType.includes('100') ? 100 : packageType.includes('50') ? 50 : 30,
      packageType,
      packageExpiry: '2027-01-01',
      pppoeUser: `${name.toLowerCase().split(' ')[0]}_${Math.floor(Math.random() * 900) + 100}`,
      pppoePass: Math.random().toString(36).substring(2, 10),
      bandwidthUsageGb: 12.4
    };

    onAddCustomer(newCust);
    setSuccessMsg(`Pelanggan ${name} berhasil diregistrasikan ke sistem Hachinet!`);
    setName('');
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  return (
    <div className="space-y-6">
      {/* Sub Tabs Header */}
      <div className="flex items-center space-x-3 bg-slate-900 p-2 rounded-2xl border border-amber-500/30 w-fit">
        <button
          onClick={() => setActiveSubTab('registration')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold transition ${
            activeSubTab === 'registration'
              ? 'bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 shadow-md'
              : 'text-slate-300 hover:text-amber-400'
          }`}
        >
          <UserPlus className="w-4 h-4" />
          <span>Form Registrasi Pelanggan</span>
        </button>
        <button
          onClick={() => setActiveSubTab('activation')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold transition ${
            activeSubTab === 'activation'
              ? 'bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 shadow-md'
              : 'text-slate-300 hover:text-amber-400'
          }`}
        >
          <Cpu className="w-4 h-4" />
          <span>Aktivasi OLT Modem Detected ({detectedModems.length})</span>
        </button>
      </div>

      {successMsg && (
        <div className="p-4 bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs rounded-2xl flex items-center space-x-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="font-semibold">{successMsg}</span>
        </div>
      )}

      {/* REGISTRATION FORM */}
      {activeSubTab === 'registration' ? (
        <div className="bg-slate-900 border border-amber-500/30 p-6 rounded-3xl shadow-xl">
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-800">
            <div>
              <h3 className="text-lg font-black text-slate-100">Registrasi Pelanggan & Modem Baru</h3>
              <p className="text-xs text-slate-400">Masukkan data lengkap pelanggan dan Serial Number (SN) modem GPON/ONU</p>
            </div>
            <span className="text-xs bg-amber-500/20 text-amber-400 px-3 py-1 rounded-full border border-amber-500/30 font-semibold">
              Hachinet Provisioning
            </span>
          </div>

          <form onSubmit={handleRegisterSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1.5">Nama Lengkap Pelanggan</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Contoh: Budi Santoso"
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-amber-500"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1.5">Nomor WhatsApp (WhatsApp Gateway)</label>
              <input
                type="text"
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder="Contoh: 6281234567890"
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-amber-500"
                required
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-slate-300 mb-1.5">Alamat Lengkap</label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Contoh: Jl. Merdeka No. 45, RT 02/04, Jakarta"
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-amber-500"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1.5">NIK KTP</label>
              <input
                type="text"
                value={nikKtp}
                onChange={(e) => setNikKtp(e.target.value)}
                placeholder="3171012345670001"
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-amber-500"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1.5">Serial Number (SN) Modem</label>
              <input
                type="text"
                value={modemSn}
                onChange={(e) => setModemSn(e.target.value)}
                placeholder="Contoh: HWTC12345678 atau ZTE998877"
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-amber-500"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1.5">Titik Koordinat Rumah (Tikor)</label>
              <div className="relative">
                <MapPin className="absolute left-3.5 top-3 w-4 h-4 text-amber-400" />
                <input
                  type="text"
                  value={coordinates}
                  onChange={(e) => setCoordinates(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-amber-500"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1.5">Penempatan ODP (Optical Distribution Point)</label>
              <select
                value={odpId}
                onChange={(e) => setOdpId(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-amber-400 font-semibold focus:outline-none focus:border-amber-500"
              >
                <option value="ODP-MELATI-01">ODP-MELATI-01 (Kapasitas 8/16)</option>
                <option value="ODP-KENANGA-02">ODP-KENANGA-02 (Kapasitas 12/16)</option>
                <option value="ODP-PERMATA-03">ODP-PERMATA-03 (Kapasitas 15/16)</option>
                <option value="ODP-ANGGREK-01">ODP-ANGGREK-01 (Kapasitas 6/16)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1.5">Pilih Paket Layanan Internet</label>
              <select
                value={packageType}
                onChange={(e) => setPackageType(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-amber-400 font-semibold focus:outline-none focus:border-amber-500"
              >
                <option value="Hachi Home 20 Mbps">Hachi Home 20 Mbps (Rp 150k/bln)</option>
                <option value="Hachi Home 30 Mbps">Hachi Home 30 Mbps (Rp 200k/bln)</option>
                <option value="Hachi Fiber 50 Mbps">Hachi Fiber 50 Mbps (Rp 250k/bln)</option>
                <option value="Hachi Gamer 100 Mbps">Hachi Gamer 100 Mbps (Rp 450k/bln)</option>
              </select>
            </div>

            <div className="md:col-span-2 pt-4">
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-slate-950 font-extrabold py-3.5 rounded-xl text-sm shadow-xl shadow-amber-500/20 flex items-center justify-center space-x-2 transition transform hover:scale-[1.01]"
              >
                <UserPlus className="w-5 h-5" />
                <span>Simpan & Daftarkan Pelanggan Baru</span>
              </button>
            </div>
          </form>
        </div>
      ) : (
        /* ACTIVATION MENU (DETECTED MODEMS AT OLT) */
        <div className="bg-slate-900 border border-amber-500/30 p-6 rounded-3xl shadow-xl space-y-4">
          <div className="flex items-center justify-between pb-4 border-b border-slate-800">
            <div>
              <h3 className="text-lg font-black text-slate-100">Menu Aktivasi Modem Terdeteksi di OLT</h3>
              <p className="text-xs text-slate-400">Modem baru yang mencolokkan kabel fiber ke ODP akan otomatis terdeteksi di OLT port. Aktivasi di sini secara aman.</p>
            </div>
            <span className="text-xs bg-emerald-500/20 text-emerald-400 px-3 py-1 rounded-full font-bold border border-emerald-500/30">
              {detectedModems.length} Detected in OLT
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {detectedModems.map((modem) => (
              <div key={modem.id} className="p-4 bg-slate-950 border border-slate-800 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400 font-bold">
                    <Smartphone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-bold text-slate-100 text-sm">SN: {modem.sn}</span>
                      <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                        modem.status === 'detected' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'
                      }`}>
                        {modem.status.toUpperCase()}
                      </span>
                    </div>
                    <div className="text-xs text-slate-400 mt-1 flex items-center space-x-3">
                      <span>MAC: <strong className="text-slate-300">{modem.macAddress}</strong></span>
                      <span>OLT Port: <strong className="text-amber-400">{modem.oltPort}</strong></span>
                      <span>Optical RX: <strong className="text-emerald-400">{modem.opticalPower} dBm</strong></span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => {
                    onActivateDetectedModem(modem);
                    setSuccessMsg(`Modem SN ${modem.sn} berhasil diaktifkan dan diprovisioning ke Mikrotik!`);
                    setTimeout(() => setSuccessMsg(''), 4000);
                  }}
                  className="bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-slate-950 px-4 py-2 rounded-xl text-xs font-extrabold shadow-lg shadow-amber-500/20 flex items-center space-x-2 transition transform hover:scale-105"
                >
                  <Zap className="w-4 h-4" />
                  <span>Aktivasi Aman Sekarang</span>
                </button>
              </div>
            ))}

            {detectedModems.length === 0 && (
              <div className="text-center py-10 text-slate-400 text-sm">
                Tidak ada modem baru yang menunggu aktivasi di port OLT saat ini.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
