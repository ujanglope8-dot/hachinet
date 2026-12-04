import React, { useState, useEffect, useRef } from 'react';
import { MapPin, Router, Layers, Users, CheckCircle2, AlertTriangle, Plus, X, ExternalLink } from 'lucide-react';
import { Customer } from '../types';
import L from 'leaflet';

interface NetworkTopologyProps {
  customers: Customer[];
}

interface OdpItem {
  id: string;
  name: string;
  status: 'online' | 'loss';
  capacity: string;
}

interface OdcItem {
  id: string;
  name: string;
  status: 'online' | 'loss';
  coordinates: [number, number]; // [lat, lng]
  odps: OdpItem[];
}

const initialOdcList: OdcItem[] = [
  {
    id: 'ODC-JKT-01',
    name: 'ODC Jakarta Pusat 01',
    status: 'online',
    coordinates: [-6.2088, 106.8456],
    odps: [
      { id: 'ODP-MELATI-01', name: 'ODP-MELATI-01', status: 'online', capacity: '12/16' },
      { id: 'ODP-KENANGA-02', name: 'ODP-KENANGA-02', status: 'online', capacity: '14/16' }
    ]
  },
  {
    id: 'ODC-DEP-02',
    name: 'ODC Depok Margonda 02',
    status: 'online',
    coordinates: [-6.4025, 106.7942],
    odps: [
      { id: 'ODP-PERMATA-03', name: 'ODP-PERMATA-03', status: 'online', capacity: '15/16' },
      { id: 'ODP-ANGGREK-01', name: 'ODP-ANGGREK-01', status: 'loss', capacity: '6/16 (Loss)' }
    ]
  }
];

export const NetworkTopology: React.FC<NetworkTopologyProps> = ({ customers }) => {
  const [odcList, setOdcList] = useState<OdcItem[]>(initialOdcList);
  const [selectedOdc, setSelectedOdc] = useState<OdcItem>(initialOdcList[0]);
  const [selectedOdp, setSelectedOdp] = useState<string>(initialOdcList[0].odps[0].id);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const [newOdpName, setNewOdpName] = useState('');
  const [newOdcId, setNewOdcId] = useState('ODC-JKT-01');

  const mapRef = useRef<HTMLDivElement>(null);
  const leafletMapInstance = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapRef.current) return;

    if (!leafletMapInstance.current) {
      const map = L.map(mapRef.current).setView([-6.2500, 106.8200], 12);
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors'
      }).addTo(map);
      leafletMapInstance.current = map;
    }

    const map = leafletMapInstance.current;

    map.eachLayer((layer) => {
      if (layer instanceof L.Marker) {
        map.removeLayer(layer);
      }
    });

    odcList.forEach((odc) => {
      const marker = L.marker(odc.coordinates).addTo(map);
      marker.bindPopup(`<b>${odc.name}</b><br>GPS: ${odc.coordinates[0]}, ${odc.coordinates[1]}<br><a href="https://maps.google.com/?q=${odc.coordinates[0]},${odc.coordinates[1]}" target="_blank">Buka Google Maps GPS</a>`);
    });

    return () => {};
  }, [odcList]);

  const handleAddOdpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newOdpName) return;

    setOdcList(odcList.map(odc => {
      if (odc.id === newOdcId) {
        return {
          ...odc,
          odps: [...odc.odps, { id: `ODP-${Date.now()}`, name: newOdpName, status: 'online', capacity: '1/16' }]
        };
      }
      return odc;
    }));

    setIsAddModalOpen(false);
    setNewOdpName('');
  };

  const odpCustomers = customers.filter(c => c.odpId === selectedOdp);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-slate-900 border border-amber-500/30 p-5 rounded-3xl shadow-xl flex items-center justify-between">
        <div>
          <h3 className="text-xl font-black text-slate-100">Topologi Jaringan GPS & Peta Fiber Optik Real</h3>
          <p className="text-xs text-slate-400">Semua titik ODC, ODP, dan Tikor rumah pelanggan terhubung langsung ke GPS & Google Maps</p>
        </div>
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="flex items-center space-x-1.5 bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-slate-950 font-extrabold px-4 py-2 rounded-xl text-xs shadow-lg"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah ODP Node</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* ODC / ODP Hierarchy Tree */}
        <div className="bg-slate-900 border border-amber-500/30 p-5 rounded-3xl shadow-xl space-y-4">
          <div className="flex items-center space-x-2 pb-3 border-b border-slate-800">
            <Router className="w-5 h-5 text-amber-400" />
            <h4 className="font-bold text-sm text-slate-100">Mikrotik Core Gateway</h4>
          </div>

          <div className="space-y-3 pt-2">
            <div className="text-xs font-bold text-slate-300 uppercase tracking-wider">Distribusi ODC & ODP (GPS Linked)</div>
            {odcList.map((odc) => (
              <div 
                key={odc.id} 
                className={`p-3.5 rounded-2xl border transition cursor-pointer ${
                  selectedOdc.id === odc.id ? 'bg-amber-500/10 border-amber-500/50' : 'bg-slate-950 border-slate-800'
                }`}
                onClick={() => setSelectedOdc(odc)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Layers className="w-4 h-4 text-amber-400" />
                    <span className="font-bold text-xs text-slate-200">{odc.name}</span>
                  </div>
                  <a
                    href={`https://maps.google.com/?q=${odc.coordinates[0]},${odc.coordinates[1]}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[10px] text-amber-400 hover:underline flex items-center space-x-1"
                  >
                    <span>GPS</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
                <div className="mt-2.5 space-y-1.5 pl-4 border-l-2 border-amber-500/30">
                  {odc.odps.map((odp) => (
                    <div 
                      key={odp.id}
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedOdc(odc);
                        setSelectedOdp(odp.id);
                      }}
                      className={`flex items-center justify-between text-xs p-2 rounded-xl transition ${
                        selectedOdp === odp.id ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-300 hover:bg-slate-900'
                      }`}
                    >
                      <div className="flex items-center space-x-2">
                        <MapPin className="w-3.5 h-3.5" />
                        <span>{odp.name}</span>
                      </div>
                      <span className={`text-[10px] px-1.5 py-0.5 rounded ${
                        selectedOdp === odp.id ? 'bg-slate-950/20 text-slate-950' : 'bg-slate-800 text-amber-400'
                      }`}>
                        {odp.capacity}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Real Leaflet GPS Map & Customers Detail */}
        <div className="lg:col-span-2 bg-slate-900 border border-amber-500/30 p-5 rounded-3xl shadow-xl space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <h4 className="font-bold text-base text-slate-100">Peta GPS Real-Time (OpenStreetMap & Google Maps)</h4>
            <span className="text-xs bg-emerald-500/20 text-emerald-400 px-3 py-1 rounded-full font-bold">
              GPS Linked
            </span>
          </div>

          <div ref={mapRef} className="w-full h-72 rounded-2xl border border-slate-800 shadow-inner z-0"></div>

          {/* ODP Customers Table with GPS Tikor links */}
          <div className="pt-2">
            <h5 className="font-bold text-xs text-slate-300 uppercase tracking-wider mb-3">Pelanggan di ODP: <span className="text-amber-400">{selectedOdp}</span></h5>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="bg-slate-950 text-slate-400 uppercase font-semibold">
                  <tr>
                    <th className="p-3">Nama Pelanggan</th>
                    <th className="p-3">SN Modem</th>
                    <th className="p-3">Tikor GPS Rumah</th>
                    <th className="p-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {odpCustomers.map((cust) => (
                    <tr key={cust.id} className="hover:bg-slate-800/50">
                      <td className="p-3 font-bold text-slate-100">{cust.name}</td>
                      <td className="p-3 font-mono text-amber-400">{cust.modemSn}</td>
                      <td className="p-3 font-mono text-slate-300">
                        <a 
                          href={`https://maps.google.com/?q=${cust.coordinates}`} 
                          target="_blank" 
                          rel="noreferrer"
                          className="text-amber-400 hover:underline flex items-center space-x-1"
                        >
                          <span>{cust.coordinates}</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </td>
                      <td className="p-3">
                        <span className="px-2 py-0.5 rounded-full font-bold text-[10px] bg-emerald-500/20 text-emerald-400 uppercase">
                          {cust.modemStatus}
                        </span>
                      </td>
                    </tr>
                  ))}
                  {odpCustomers.length === 0 && (
                    <tr>
                      <td colSpan={4} className="text-center py-6 text-slate-400">Tidak ada pelanggan di ODP ini.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* ADD ODP MODAL */}
      {isAddModalOpen && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-amber-500/40 rounded-3xl w-full max-w-md p-6 shadow-2xl relative text-slate-100">
            <button
              onClick={() => setIsAddModalOpen(false)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white p-1 rounded-full bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-xl font-black text-slate-100 mb-4">Tambah Node ODP Baru</h3>

            <form onSubmit={handleAddOdpSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Pilih ODC Induk</label>
                <select
                  value={newOdcId}
                  onChange={(e) => setNewOdcId(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-amber-400 font-bold focus:outline-none"
                >
                  {odcList.map(o => (
                    <option key={o.id} value={o.id}>{o.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Nama ODP Baru</label>
                <input
                  type="text"
                  value={newOdpName}
                  onChange={(e) => setNewOdpName(e.target.value)}
                  placeholder="ODP-MANGGIS-05"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-slate-100 focus:outline-none"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 font-extrabold py-3 rounded-xl text-xs shadow-lg"
              >
                Simpan & Tambah ODP
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
