import React from 'react';
import { 
  LayoutDashboard, 
  UserPlus, 
  Users, 
  Receipt, 
  MapPin, 
  Router, 
  Layers, 
  Settings,
  ChevronRight,
  Headphones,
  History,
  UserCheck,
  Bot,
  Ticket
} from 'lucide-react';
import { UserAccount } from '../types';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  currentUser: UserAccount | null;
  theme: 'dark' | 'light';
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, currentUser, theme }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard & Monitor', icon: LayoutDashboard, badge: 'Realtime' },
    { id: 'ai_security', label: 'AI Security Sentinel', icon: Bot, badge: 'Agent AI' },
    { id: 'registration', label: 'Registrasi & Aktivasi OLT', icon: UserPlus, badge: 'New' },
    { id: 'customers', label: 'Data Pelanggan & Modem', icon: Users, badge: '4 Tables' },
    { id: 'customer_portal', label: 'Portal Khusus Pelanggan', icon: UserCheck, badge: 'Self-Service' },
    { id: 'helpdesk', label: 'Tiket Maintenance & PSB', icon: Headphones, badge: 'Tickets' },
    { id: 'vouchers', label: 'Voucher Hotspot RT/RW Net', icon: Ticket, badge: 'Billing' },
    { id: 'audit', label: 'Riwayat Isolir & Audit Log', icon: History, badge: 'History' },
    { id: 'billing', label: 'Billing & WA Gateway', icon: Receipt, badge: 'Auto WA' },
    { id: 'topology', label: 'Topologi Jaringan GPS', icon: MapPin, badge: 'ODC-ODP' },
    { id: 'mikrotik', label: 'Sinkronisasi Mikrotik', icon: Router, badge: 'L2TP/LAN' },
    { id: 'olt', label: 'Pemantauan OLT', icon: Layers, badge: 'GPON/EPON' },
    { id: 'developer', label: 'Developer & RBAC', icon: Settings, badge: 'Admin' },
  ];

  return (
    <aside className={`w-64 border-r flex flex-col justify-between shrink-0 min-h-[calc(100vh-65px)] transition-colors ${
      theme === 'dark' ? 'bg-slate-900 border-amber-500/20 text-slate-300' : 'bg-white border-amber-200 text-slate-700'
    }`}>
      <div className="p-4 space-y-1">
        <div className="px-3 py-2 text-[11px] font-bold text-amber-500 uppercase tracking-widest flex items-center justify-between">
          <span>Main Menu</span>
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
        </div>

        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-medium transition group relative ${
                isActive
                  ? 'bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 font-bold shadow-lg shadow-amber-500/20'
                  : theme === 'dark' ? 'hover:bg-slate-800/80 hover:text-amber-300 text-slate-300' : 'hover:bg-amber-50 hover:text-amber-700 text-slate-700'
              }`}
            >
              <div className="flex items-center space-x-3">
                <Icon className={`w-5 h-5 ${isActive ? 'text-slate-950' : 'text-amber-500 group-hover:scale-110 transition-transform'}`} />
                <span>{item.label}</span>
              </div>
              <div className="flex items-center space-x-1.5">
                {item.badge && (
                  <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-semibold ${
                    isActive ? 'bg-slate-950/20 text-slate-950' : theme === 'dark' ? 'bg-slate-800 text-amber-400 border border-amber-500/20' : 'bg-amber-100 text-amber-800'
                  }`}>
                    {item.badge}
                  </span>
                )}
                {isActive && <ChevronRight className="w-4 h-4 text-slate-950" />}
              </div>
            </button>
          );
        })}
      </div>

      {/* Bee Hive Status Footer */}
      <div className={`p-4 m-3 rounded-2xl border text-xs space-y-2 ${theme === 'dark' ? 'bg-gradient-to-b from-slate-800 to-slate-900 border-amber-500/30 text-slate-300' : 'bg-gradient-to-b from-amber-50 to-white border-amber-200 text-slate-700'}`}>
        <div className="flex items-center justify-between">
          <span className="opacity-75">Hachinet RT/RW Net</span>
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
        </div>
        <div className="font-semibold text-[11px]">
          {currentUser ? `Role: ${currentUser.role.toUpperCase()}` : 'Guest Mode'}
        </div>
        <div className="text-[10px] opacity-60 pt-1 border-t border-slate-700/30">
          Login: admin / admin
        </div>
      </div>
    </aside>
  );
};
