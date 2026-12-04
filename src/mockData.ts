import { Customer, DetectedModem, Invoice, OltDevice, MikrotikDevice, UserAccount, SystemLog } from './types';

export const initialUsers: UserAccount[] = [
  {
    id: 'u-1',
    username: 'admin',
    role: 'developer',
    name: 'Super Admin Hachinet',
    email: 'admin@hachinet.id',
    status: 'active',
    permissions: ['all', 'developer_menu', 'rbc_manage', 'mikrotik_sync', 'olt_manage']
  },
  {
    id: 'u-2',
    username: 'technician',
    role: 'technician',
    name: 'Budi Teknisi',
    email: 'budi@hachinet.id',
    status: 'active',
    permissions: ['customers_view', 'modem_reboot', 'isolir', 'activation']
  },
  {
    id: 'u-3',
    username: 'billing',
    role: 'billing',
    name: 'Siti Kasir',
    email: 'billing@hachinet.id',
    status: 'active',
    permissions: ['billing_view', 'whatsapp_gateway', 'invoices']
  }
];

export const initialCustomers: Customer[] = [
  {
    id: 'cust-1',
    name: 'Ahmad Fauzi',
    whatsapp: '6281234567890',
    address: 'Jl. Melati No. 12, RT 03/05, Jakarta Selatan',
    nikKtp: '3171012345670001',
    coordinates: '-6.2088, 106.8456',
    odpId: 'ODP-MELATI-01',
    odcId: 'ODC-JKT-01',
    modemSn: 'HWTC12345678',
    modemIp: '192.168.100.12',
    modemStatus: 'online',
    modemHealth: 'excellent',
    modemTemp: 42.5,
    oltTemp: 38.2,
    latency: 6.4,
    uploadSpeed: 50,
    downloadSpeed: 50,
    packageType: 'Hachi Fiber 50 Mbps',
    packageExpiry: '2026-12-25',
    pppoeUser: 'ahmad_f50',
    pppoePass: 'h8x9k2p1',
    bandwidthUsageGb: 345.8
  },
  {
    id: 'cust-2',
    name: 'Dewi Lestari',
    whatsapp: '6281987654321',
    address: 'Jl. Kenanga Blok B4 No. 8, Depok',
    nikKtp: '3276029876540002',
    coordinates: '-6.4025, 106.7942',
    odpId: 'ODP-KENANGA-02',
    odcId: 'ODC-DEP-02',
    modemSn: 'ZTE87654321',
    modemIp: '192.168.100.15',
    modemStatus: 'online',
    modemHealth: 'good',
    modemTemp: 45.1,
    oltTemp: 38.2,
    latency: 12.1,
    uploadSpeed: 20,
    downloadSpeed: 20,
    packageType: 'Hachi Home 20 Mbps',
    packageExpiry: '2026-12-10',
    pppoeUser: 'dewi_h20',
    pppoePass: 'm4n7q3w5',
    bandwidthUsageGb: 189.2
  },
  {
    id: 'cust-3',
    name: 'Rian Hidayat',
    whatsapp: '6281122334455',
    address: 'Komplek Permata Indah Blok C2, Bekasi',
    nikKtp: '3275034567890003',
    coordinates: '-6.2383, 106.9756',
    odpId: 'ODP-PERMATA-03',
    odcId: 'ODC-BKS-01',
    modemSn: 'F66099887766',
    modemIp: '192.168.100.22',
    modemStatus: 'isolir',
    modemHealth: 'warning',
    modemTemp: 51.0,
    oltTemp: 39.0,
    latency: 24.5,
    uploadSpeed: 0,
    downloadSpeed: 0,
    packageType: 'Hachi Gamer 100 Mbps',
    packageExpiry: '2026-11-20',
    pppoeUser: 'rian_g100',
    pppoePass: 'k9p2x1z8',
    bandwidthUsageGb: 612.4
  },
  {
    id: 'cust-4',
    name: 'Siti Rahmawati',
    whatsapp: '6285678901234',
    address: 'Jl. Anggrek Raya No. 45, Bogor',
    nikKtp: '3271045678900004',
    coordinates: '-6.5950, 106.8166',
    odpId: 'ODP-ANGGREK-01',
    odcId: 'ODC-BGR-01',
    modemSn: 'HWTC88776655',
    modemIp: '192.168.100.30',
    modemStatus: 'loss',
    modemHealth: 'critical',
    modemTemp: 55.8,
    oltTemp: 40.5,
    latency: 0,
    uploadSpeed: 0,
    downloadSpeed: 0,
    packageType: 'Hachi Fiber 50 Mbps',
    packageExpiry: '2026-12-30',
    pppoeUser: 'siti_f50',
    pppoePass: 'r3t6y8u9',
    bandwidthUsageGb: 95.1
  },
  {
    id: 'cust-5',
    name: 'Bambang Sudibyo',
    whatsapp: '6281357924680',
    address: 'Jl. Diponegoro No. 88, Tangerang',
    nikKtp: '3671056789010005',
    coordinates: '-6.1783, 106.6318',
    odpId: 'ODP-DIPONEGORO-04',
    odcId: 'ODC-TNG-02',
    modemSn: 'ZTE11223344',
    modemIp: '192.168.100.45',
    modemStatus: 'no_electricity',
    modemHealth: 'warning',
    modemTemp: 38.0,
    oltTemp: 39.0,
    latency: 0,
    uploadSpeed: 0,
    downloadSpeed: 0,
    packageType: 'Hachi Home 30 Mbps',
    packageExpiry: '2026-12-18',
    pppoeUser: 'bambang_h30',
    pppoePass: 'b5v2c1x4',
    bandwidthUsageGb: 210.5
  }
];

export const initialDetectedModems: DetectedModem[] = [
  {
    id: 'det-1',
    macAddress: '44:D4:35:67:89:A1',
    sn: 'HWTC99881122',
    oltPort: 'PON 1 / Slot 2',
    opticalPower: -18.4,
    status: 'detected',
    signalQuality: 'Sangat Baik'
  },
  {
    id: 'det-2',
    macAddress: 'CC:2D:E0:44:55:66',
    sn: 'ZTE55443322',
    oltPort: 'PON 1 / Slot 3',
    opticalPower: -22.1,
    status: 'detected',
    signalQuality: 'Baik'
  },
  {
    id: 'det-3',
    macAddress: '10:FE:ED:CC:BA:98',
    sn: 'F66011223344',
    oltPort: 'PON 2 / Slot 1',
    opticalPower: -26.8,
    status: 'stuck',
    signalQuality: 'Lemah (Redaman Tinggi)'
  }
];

export const initialInvoices: Invoice[] = [
  {
    id: 'INV-2026-001',
    customerId: 'cust-1',
    customerName: 'Ahmad Fauzi',
    package: 'Hachi Fiber 50 Mbps',
    amount: 250000,
    dueDate: '2026-12-25',
    status: 'unpaid',
    waStatus: 'sent_before_due',
    createdAt: '2026-12-01'
  },
  {
    id: 'INV-2026-002',
    customerId: 'cust-2',
    customerName: 'Dewi Lestari',
    package: 'Hachi Home 20 Mbps',
    amount: 150000,
    dueDate: '2026-12-10',
    status: 'unpaid',
    waStatus: 'sent_on_due',
    createdAt: '2026-11-25'
  },
  {
    id: 'INV-2026-003',
    customerId: 'cust-3',
    customerName: 'Rian Hidayat',
    package: 'Hachi Gamer 100 Mbps',
    amount: 450000,
    dueDate: '2026-11-20',
    status: 'overdue',
    waStatus: 'sent_overdue',
    createdAt: '2026-11-01'
  },
  {
    id: 'INV-2026-004',
    customerId: 'cust-4',
    customerName: 'Siti Rahmawati',
    package: 'Hachi Fiber 50 Mbps',
    amount: 250000,
    dueDate: '2026-12-30',
    status: 'paid',
    waStatus: 'success_paid',
    createdAt: '2026-12-02'
  }
];

export const initialOlts: OltDevice[] = [
  {
    id: 'OLT-01',
    name: 'OLT Central Jakarta (Huawei MA5800)',
    ip: '10.10.100.1',
    model: 'Huawei SmartAX MA5800-X7',
    temperature: 38.2,
    cpuUsage: 28.4,
    memoryUsage: 45.1,
    uptime: '142 Hari, 8 Jam',
    totalOnu: 512,
    onlineOnu: 498,
    offlineOnu: 14,
    status: 'online'
  },
  {
    id: 'OLT-02',
    name: 'OLT Depok Edge (ZTE C320)',
    ip: '10.10.100.2',
    model: 'ZTE ZXA10 C320 GPON',
    temperature: 41.5,
    cpuUsage: 42.0,
    memoryUsage: 61.3,
    uptime: '65 Hari, 12 Jam',
    totalOnu: 256,
    onlineOnu: 240,
    offlineOnu: 16,
    status: 'online'
  }
];

export const initialMikrotik: MikrotikDevice = {
  ip: '192.168.88.1',
  status: 'connected',
  uptime: '88 Hari, 19 Jam',
  cpuLoad: 18.2,
  activeSessions: 754,
  wanIp: '103.150.21.99',
  vpnType: 'L2TP'
};

export const initialLogs: SystemLog[] = [
  {
    id: 'log-1',
    timestamp: '2026-12-04 11:20:15',
    level: 'info',
    message: 'PPPoE Client ahmad_f50 successfully authenticated from IP 192.168.100.12',
    source: 'Mikrotik-Radius'
  },
  {
    id: 'log-2',
    timestamp: '2026-12-04 11:15:02',
    level: 'danger',
    message: 'Optical signal loss detected on ODP-ANGGREK-01 (Modem SN: HWTC88776655)',
    source: 'OLT-Central'
  },
  {
    id: 'log-3',
    timestamp: '2026-12-04 10:42:10',
    level: 'warning',
    message: 'High CPU load warning (85%) on Core Gateway Router',
    source: 'Mikrotik-CCR'
  },
  {
    id: 'log-4',
    timestamp: '2026-12-04 09:30:00',
    level: 'info',
    message: 'WhatsApp Gateway auto-reminder sent to 6281234567890 (Ahmad Fauzi)',
    source: 'WA-Gateway'
  }
];
