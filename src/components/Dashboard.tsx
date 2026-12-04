import React, { useState, useEffect } from 'react';
import { 
  Activity, 
  Wifi, 
  Server, 
  AlertTriangle, 
  ShieldCheck, 
  ArrowUpRight, 
  ArrowDownRight, 
  Filter, 
  Zap, 
  RefreshCw,
  HardDrive
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, BarChart, Bar, LineChart, Line, RadarChart, Radar, PolarGrid, 
  PolarAngleAxis, PolarRadiusAxis, ScatterChart, Scatter, ZAxis, Legend 
} from 'recharts';
import { SystemLog, Customer } from '../types';

interface DashboardProps {
  logs: SystemLog[];
  customers: Customer[];
}

const trafficTimelineData = [
  { time: '00:00', upload: 120, download: 450, total: 570 },
  { time: '03:00', upload: 80, download: 310, total: 390 },
  { time: '06:00', upload: 150, download: 520, total: 670 },
  { time: '09:00', upload: 420, download: 1250, total: 1670 },
  { time: '12:00', upload: 680, download: 2100, total: 2780 },
  { time: '15:00', upload: 750, download: 2450, total: 3200 },
  { time: '18:00', upload: 980, download: 3100, total: 4080 },
  { time: '21:00', upload: 850, download: 2800, total: 3650 },
];

const protocolData = [
  { name: 'Streaming (YouTube/Netflix)', value: 45, color: '#f59e0b' },
  { name: 'Gaming (Steam/Valorant)', value: 25, color: '#fbbf24' },
  { name: 'Web Browsing (HTTPS)', value: 18, color: '#d97706' },
  { name: 'Social Media', value: 12, color: '#b45309' },
];

const departmentData = [
  { dept: 'Corporate A', usage: 1240 },
  { dept: 'Corporate B', usage: 980 },
  { dept: 'Residensial Timur', usage: 2450 },
  { dept: 'Residensial Barat', usage: 1890 },
  { dept: 'Kawasan Industri', usage: 3100 },
];

const speedFluctuationData = [
  { day: 'Senin', uploadSpeed: 45, downloadSpeed: 95 },
  { day: 'Selasa', uploadSpeed: 48, downloadSpeed: 98 },
  { day: 'Rabu', uploadSpeed: 42, downloadSpeed: 91 },
  { day: 'Kamis', uploadSpeed: 50, downloadSpeed: 100 },
  { day: 'Jumat', uploadSpeed: 47, downloadSpeed: 96 },
  { day: 'Sabtu', uploadSpeed: 55, downloadSpeed: 110 },
  { day: 'Minggu', uploadSpeed: 58, downloadSpeed: 115 },
];

const ispRadarData = [
  { subject: 'Kecepatan', Hachinet: 95, ISP_A: 75, ISP_B: 80 },
  { subject: 'Latensi', Hachinet: 98, ISP_A: 70, ISP_B: 65 },
  { subject: 'Stabilitas', Hachinet: 92, ISP_A: 80, ISP_B: 78 },
  { subject: 'Harga', Hachinet: 90, ISP_A: 60, ISP_B: 70 },
  { subject: 'Dukungan Teknis', Hachinet: 96, ISP_A: 65, ISP_B: 72 },
  { subject: 'Keamanan Node', Hachinet: 94, ISP_A: 70, ISP_B: 80 },
];

const latencyScatterData = [
  { x: 5, y: 12, z: 120, location: 'Jakarta Selatan' },
  { x: 8, y: 15, z: 150, location: 'Depok' },
  { x: 12, y: 22, z: 200, location: 'Bekasi' },
  { x: 14, y: 28, z: 180, location: 'Bogor' },
  { x: 6, y: 10, z: 110, location: 'Tangerang' },
];

const serverStorageData = [
  { server: 'Server OLT Core 1', total: 1000, used: 720 },
  { server: 'Server OLT Core 2', total: 1000, used: 540 },
  { server: 'RADIUS Mikrotik', total: 500, used: 310 },
  { server: 'Database Pelanggan', total: 2000, used: 1250 },
  { server: 'Log & Analytics', total: 4000, used: 3100 },
];

const monthlyAreaTrend = [
  { month: 'Jan', dataGb: 12400 },
  { month: 'Feb', dataGb: 13800 },
  { month: 'Mar', dataGb: 15200 },
  { month: 'Apr', dataGb: 16900 },
  { month: 'Mei', dataGb: 18400 },
  { month: 'Jun', dataGb: 21000 },
];

export const Dashboard: React.FC<DashboardProps> = ({ logs, customers }) => {
  const [protocolFilter, setProtocolFilter] = useState('all');
  const [trafficThreshold, setTrafficThreshold] = useState(3000);
  const [isAlertTriggered, setIsAlertTriggered] = useState(false);

  // Real-time live traffic simulation
  const [liveDownload, setLiveDownload] = useState(2450);
  const [liveUpload, setLiveUpload] = useState(820);

  useEffect(() => {
    const interval = setInterval(() => {
      const randomD = 2400 + Math.floor(Math.random() * 400) - 200;
      const randomU = 800 + Math.floor(Math.random() * 150) - 75;
      setLiveDownload(randomD);
      setLiveUpload(randomU);

      if (randomD > trafficThreshold) {
        setIsAlertTriggered(true);
      } else {
        setIsAlertTriggered(false);
      }
    }, 3000);
    return () => clearInterval(interval);
  }, [trafficThreshold]);

  const onlineCount = customers.filter(c => c.modemStatus === 'online').length;
  const offlineCount = customers.filter(c => c.modemStatus !== 'online').length;

  return (
    <div className="space-y-6">
      {/* Top Banner & Threshold Alert Warning */}
      {isAlertTriggered && (
        <div className="bg-red-500/20 border border-red-500/50 p-4 rounded-2xl flex items-center justify-between text-red-200 animate-pulse">
          <div className="flex items-center space-x-3">
            <AlertTriangle className="w-6 h-6 text-red-400 shrink-0" />
            <div>
              <h4 className="font-bold text-sm">Peringatan Anomali Trafik!</h4>
              <p className="text-xs text-red-300">Trafik download aktual ({liveDownload} Mbps) melampaui batas ambang batas ({trafficThreshold} Mbps).</p>
            </div>
          </div>
          <button 
            onClick={() => setIsAlertTriggered(false)}
            className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white rounded-xl text-xs font-bold"
          >
            Tutup Peringatan
          </button>
        </div>
      )}

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-900 border border-amber-500/30 p-5 rounded-3xl shadow-xl flex items-center justify-between relative overflow-hidden group">
          <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-amber-500/10 rounded-full blur-xl group-hover:bg-amber-500/20 transition"></div>
          <div>
            <p className="text-xs text-slate-400 font-medium">Total Pelanggan Aktif</p>
            <h3 className="text-3xl font-black text-amber-400 mt-1">{customers.length}</h3>
            <p className="text-[11px] text-emerald-400 mt-1 flex items-center">
              <ArrowUpRight className="w-3 h-3 mr-1" /> {onlineCount} Online, {offlineCount} Gangguan
            </p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400 text-xl">
            🐝
          </div>
        </div>

        <div className="bg-slate-900 border border-amber-500/30 p-5 rounded-3xl shadow-xl flex items-center justify-between relative overflow-hidden group">
          <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-blue-500/10 rounded-full blur-xl group-hover:bg-blue-500/20 transition"></div>
          <div>
            <p className="text-xs text-slate-400 font-medium">Trafik Download Real-Time</p>
            <h3 className="text-3xl font-black text-blue-400 mt-1">{liveDownload} <span className="text-sm font-normal text-slate-400">Mbps</span></h3>
            <p className="text-[11px] text-slate-400 mt-1">Filter Protokol: {protocolFilter.toUpperCase()}</p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-blue-500/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
            <Wifi className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-slate-900 border border-amber-500/30 p-5 rounded-3xl shadow-xl flex items-center justify-between relative overflow-hidden group">
          <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-purple-500/10 rounded-full blur-xl group-hover:bg-purple-500/20 transition"></div>
          <div>
            <p className="text-xs text-slate-400 font-medium">Trafik Upload Real-Time</p>
            <h3 className="text-3xl font-black text-purple-400 mt-1">{liveUpload} <span className="text-sm font-normal text-slate-400">Mbps</span></h3>
            <p className="text-[11px] text-purple-400 mt-1 flex items-center">
              <Zap className="w-3 h-3 mr-1" /> Stabil (L2TP/LAN)
            </p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-purple-500/20 border border-purple-500/30 flex items-center justify-center text-purple-400">
            <Activity className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-slate-900 border border-amber-500/30 p-5 rounded-3xl shadow-xl flex items-center justify-between relative overflow-hidden group">
          <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-emerald-500/10 rounded-full blur-xl group-hover:bg-emerald-500/20 transition"></div>
          <div>
            <p className="text-xs text-slate-400 font-medium">Kesehatan Infrastruktur</p>
            <h3 className="text-3xl font-black text-emerald-400 mt-1">98.4%</h3>
            <p className="text-[11px] text-slate-400 mt-1">OLT & ODC Optimal</p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <Server className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Threshold & Protocol Filter Controls */}
      <div className="bg-slate-900 border border-amber-500/20 p-4 rounded-2xl flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <Filter className="w-5 h-5 text-amber-400" />
          <span className="text-sm font-semibold text-slate-200">Filter Trafik & Protokol:</span>
          <select 
            value={protocolFilter} 
            onChange={(e) => setProtocolFilter(e.target.value)}
            className="bg-slate-800 border border-slate-700 text-xs rounded-xl px-3 py-1.5 text-amber-400 font-medium focus:outline-none"
          >
            <option value="all">Semua Protokol</option>
            <option value="streaming">Streaming (YouTube/Netflix)</option>
            <option value="gaming">Gaming</option>
            <option value="https">HTTPS Web</option>
          </select>
        </div>

        <div className="flex items-center space-x-3">
          <span className="text-xs text-slate-300 font-medium">Batas Ambang Alert (Mbps):</span>
          <input 
            type="number" 
            value={trafficThreshold} 
            onChange={(e) => setTrafficThreshold(Number(e.target.value))}
            className="bg-slate-800 border border-slate-700 text-xs rounded-xl px-3 py-1.5 w-24 text-amber-400 font-bold focus:outline-none"
          />
        </div>
      </div>

      {/* Charts Grid 1: Line Chart & Donut Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Line Chart: Tren Pemakaian Bandwidth Harian & Mingguan */}
        <div className="lg:col-span-2 bg-slate-900 border border-amber-500/30 p-5 rounded-3xl shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold text-base text-slate-100">Tren Pemakaian Bandwidth (Harian & Mingguan)</h3>
              <p className="text-xs text-slate-400">Grafik garis fluktuasi unduh dan unggah jaringan Hachinet</p>
            </div>
            <span className="text-xs bg-amber-500/20 text-amber-400 px-3 py-1 rounded-full font-semibold border border-amber-500/30">
              Live Stream
            </span>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trafficTimelineData}>
                <defs>
                  <linearGradient id="colorDownload" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorUpload" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="time" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={12} />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#f59e0b', borderRadius: '12px', color: '#fff' }} />
                <Legend />
                <Area type="monotone" dataKey="download" name="Download (Mbps)" stroke="#f59e0b" fillOpacity={1} fill="url(#colorDownload)" />
                <Area type="monotone" dataKey="upload" name="Upload (Mbps)" stroke="#3b82f6" fillOpacity={1} fill="url(#colorUpload)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Donut Chart: Persentase Penggunaan Bandwidth per Aplikasi & Protokol */}
        <div className="bg-slate-900 border border-amber-500/30 p-5 rounded-3xl shadow-xl flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-base text-slate-100">Distribusi Protokol Aplikasi</h3>
            <p className="text-xs text-slate-400">Grafik donat persentase penggunaan bandwidth</p>
          </div>
          <div className="h-56 w-full my-2 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={protocolData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={85}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {protocolData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#f59e0b', borderRadius: '12px', color: '#fff' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-1.5">
            {protocolData.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between text-xs">
                <div className="flex items-center space-x-2">
                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></span>
                  <span className="text-slate-300 truncate max-w-[160px]">{item.name}</span>
                </div>
                <span className="font-bold text-amber-400">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Charts Grid 2: Bar Chart Departemen & Speed Fluctuation */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bar Chart: Konsumsi Data per Departemen / Perangkat */}
        <div className="bg-slate-900 border border-amber-500/30 p-5 rounded-3xl shadow-xl">
          <h3 className="font-bold text-base text-slate-100 mb-1">Konsumsi Data Tiap Departemen / Kawasan</h3>
          <p className="text-xs text-slate-400 mb-4">Grafik batang perbandingan total konsumsi data real-time (GB)</p>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={departmentData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="dept" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#f59e0b', borderRadius: '12px', color: '#fff' }} />
                <Bar dataKey="usage" name="Konsumsi (GB)" fill="#f59e0b" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Line Chart: Fluktuasi Kecepatan Unduh & Unggah Periode Tertentu */}
        <div className="bg-slate-900 border border-amber-500/30 p-5 rounded-3xl shadow-xl">
          <h3 className="font-bold text-base text-slate-100 mb-1">Fluktuasi Kecepatan Unduh & Unggah</h3>
          <p className="text-xs text-slate-400 mb-4">Analisis kecepatan rata-rata harian</p>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={speedFluctuationData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="day" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#f59e0b', borderRadius: '12px', color: '#fff' }} />
                <Legend />
                <Line type="monotone" dataKey="downloadSpeed" name="Download (Mbps)" stroke="#f59e0b" strokeWidth={3} dot={{ r: 4 }} />
                <Line type="monotone" dataKey="uploadSpeed" name="Upload (Mbps)" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Charts Grid 3: Radar Chart ISP & Scatter Latency */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Radar Chart: Analisis Perbandingan Kinerja ISP */}
        <div className="bg-slate-900 border border-amber-500/30 p-5 rounded-3xl shadow-xl">
          <h3 className="font-bold text-base text-slate-100 mb-1">Analisis Perbandingan Kinerja Penyedia Layanan</h3>
          <p className="text-xs text-slate-400 mb-4">Grafik radar benchmark Hachinet vs ISP Lain</p>
          <div className="h-72 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius={85} data={ispRadarData}>
                <PolarGrid stroke="#334155" />
                <PolarAngleAxis dataKey="subject" stroke="#94a3b8" fontSize={11} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#94a3b8" />
                <Radar name="Hachinet" dataKey="Hachinet" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.6} />
                <Radar name="ISP Alternatif" dataKey="ISP_A" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.3} />
                <Legend />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#f59e0b', borderRadius: '12px', color: '#fff' }} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Scatter Plot: Latensi Berdasarkan Lokasi Geografis Jaringan */}
        <div className="bg-slate-900 border border-amber-500/30 p-5 rounded-3xl shadow-xl">
          <h3 className="font-bold text-base text-slate-100 mb-1">Pemetaan Latensi & Waktu Respons Geografis</h3>
          <p className="text-xs text-slate-400 mb-4">Grafik sebar korelasi latensi (ms) dan wilayah operasional</p>
          <div className="h-72 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis type="number" dataKey="x" name="Latensi (ms)" stroke="#94a3b8" unit=" ms" />
                <YAxis type="number" dataKey="y" name="Respons (ms)" stroke="#94a3b8" unit=" ms" />
                <ZAxis type="number" dataKey="z" range={[60, 200]} name="Volume" />
                <Tooltip cursor={{ strokeDasharray: '3 3' }} contentStyle={{ backgroundColor: '#1e293b', borderColor: '#f59e0b', borderRadius: '12px', color: '#fff' }} />
                <Scatter name="Node Pelanggan" data={latencyScatterData} fill="#f59e0b" />
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Charts Grid 4: Server Storage & Area Monthly Accumulation */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bar Chart: Kapasitas Penyimpanan Server */}
        <div className="bg-slate-900 border border-amber-500/30 p-5 rounded-3xl shadow-xl">
          <h3 className="font-bold text-base text-slate-100 mb-1">Kapasitas Penyimpanan Setiap Server & Node</h3>
          <p className="text-xs text-slate-400 mb-4">Perbandingan total vs kapasitas terpakai (GB)</p>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={serverStorageData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis type="number" stroke="#94a3b8" fontSize={11} />
                <YAxis dataKey="server" type="category" stroke="#94a3b8" fontSize={11} width={130} />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#f59e0b', borderRadius: '12px', color: '#fff' }} />
                <Legend />
                <Bar dataKey="used" name="Terpakai (GB)" fill="#f59e0b" radius={[0, 8, 8, 0]} />
                <Bar dataKey="total" name="Total Kapasitas (GB)" fill="#334155" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Area Chart: Tren Akumulasi Data Bulanan */}
        <div className="bg-slate-900 border border-amber-500/30 p-5 rounded-3xl shadow-xl">
          <h3 className="font-bold text-base text-slate-100 mb-1">Tren Akumulasi Data Bulanan Secara Detil</h3>
          <p className="text-xs text-slate-400 mb-4">Grafik area pertumbuhan trafik jaringan total (TB)</p>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyAreaTrend}>
                <defs>
                  <linearGradient id="colorMonth" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#f59e0b', borderRadius: '12px', color: '#fff' }} />
                <Area type="monotone" dataKey="dataGb" name="Akumulasi (GB)" stroke="#10b981" fillOpacity={1} fill="url(#colorMonth)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* System Activity Logs */}
      <div className="bg-slate-900 border border-amber-500/30 p-5 rounded-3xl shadow-xl">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-bold text-base text-slate-100">Log Aktivitas Sistem & Anomali Real-Time</h3>
            <p className="text-xs text-slate-400">Catatan kejadian penting dari Mikrotik & OLT Gateway</p>
          </div>
          <span className="text-xs bg-slate-800 text-amber-400 px-3 py-1 rounded-xl border border-slate-700">
            {logs.length} Total Logs
          </span>
        </div>
        <div className="space-y-2.5 max-h-72 overflow-y-auto pr-2">
          {logs.map((log) => (
            <div key={log.id} className="p-3 bg-slate-950/60 border border-slate-800 rounded-2xl flex items-center justify-between text-xs">
              <div className="flex items-center space-x-3">
                <span className={`w-2.5 h-2.5 rounded-full ${
                  log.level === 'danger' ? 'bg-red-500 animate-ping' :
                  log.level === 'warning' ? 'bg-amber-400' : 'bg-emerald-400'
                }`}></span>
                <div>
                  <div className="font-semibold text-slate-200">{log.message}</div>
                  <div className="text-[10px] text-slate-400 mt-0.5">Sumber: <strong className="text-amber-400">{log.source}</strong></div>
                </div>
              </div>
              <span className="text-[11px] text-slate-500 bg-slate-900 px-2.5 py-1 rounded-lg border border-slate-800">
                {log.timestamp}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
