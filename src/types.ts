export type UserRole = 'developer' | 'admin' | 'technician' | 'billing' | 'customer';

export interface UserAccount {
  id: string;
  username: string;
  role: UserRole;
  name: string;
  email: string;
  status: 'active' | 'suspended';
  permissions: string[];
}

export interface Customer {
  id: string;
  name: string;
  whatsapp: string;
  address: string;
  nikKtp: string;
  coordinates: string; // lat, lng
  odpId: string;
  odcId: string;
  modemSn: string;
  modemIp: string;
  modemStatus: 'online' | 'offline' | 'isolir' | 'loss' | 'no_electricity';
  modemHealth: 'excellent' | 'good' | 'warning' | 'critical';
  modemTemp: number; // Celsius
  oltTemp: number; // Celsius
  latency: number; // ms
  uploadSpeed: number; // Mbps
  downloadSpeed: number; // Mbps
  packageType: string;
  packageExpiry: string;
  pppoeUser: string;
  pppoePass: string;
  bandwidthUsageGb: number;
}

export interface DetectedModem {
  id: string;
  macAddress: string;
  sn: string;
  oltPort: string;
  opticalPower: number; // dBm e.g. -19.5
  status: 'detected' | 'activated' | 'stuck';
  signalQuality: string;
}

export interface Invoice {
  id: string;
  customerId: string;
  customerName: string;
  package: string;
  amount: number;
  dueDate: string;
  status: 'unpaid' | 'paid' | 'overdue' | 'reminder_sent';
  waStatus: 'sent_before_due' | 'sent_on_due' | 'sent_overdue' | 'success_paid';
  createdAt: string;
}

export interface OltDevice {
  id: string;
  name: string;
  ip: string;
  model: string;
  temperature: number;
  cpuUsage: number;
  memoryUsage: number;
  uptime: string;
  totalOnu: number;
  onlineOnu: number;
  offlineOnu: number;
  status: 'online' | 'warning' | 'offline';
}

export interface MikrotikDevice {
  ip: string;
  status: 'connected' | 'disconnected';
  uptime: string;
  cpuLoad: number;
  activeSessions: number;
  wanIp: string;
  vpnType: 'LAN' | 'L2TP';
}

export interface TopologyNode {
  id: string;
  type: 'mikrotik' | 'odc' | 'odp' | 'customer';
  name: string;
  status: 'online' | 'loss' | 'warning';
  details: string;
  children?: string[];
}

export interface SystemLog {
  id: string;
  timestamp: string;
  level: 'info' | 'warning' | 'danger';
  message: string;
  source: string;
}
