import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { LoginModal } from './components/LoginModal';
import { Dashboard } from './components/Dashboard';
import { RegistrationActivation } from './components/RegistrationActivation';
import { CustomerData } from './components/CustomerData';
import { CustomerPortal } from './components/CustomerPortal';
import { HelpdeskTickets, Ticket } from './components/HelpdeskTickets';
import { AuditTrail, AuditLogItem } from './components/AuditTrail';
import { VoucherManager } from './components/VoucherManager';
import { BillingGateway } from './components/BillingGateway';
import { NetworkTopology } from './components/NetworkTopology';
import { MikrotikSync } from './components/MikrotikSync';
import { OltMonitoring } from './components/OltMonitoring';
import { DeveloperRbac } from './components/DeveloperRbac';
import { AiSecurityAgent } from './components/AiSecurityAgent';

import { 
  initialUsers, 
  initialCustomers, 
  initialDetectedModems, 
  initialInvoices, 
  initialOlts, 
  initialMikrotik, 
  initialLogs 
} from './mockData';
import { Customer, DetectedModem, Invoice, OltDevice, MikrotikDevice, UserAccount, SystemLog } from './types';

const initialAuditLogs: AuditLogItem[] = [
  {
    id: 'aud-1',
    timestamp: '2026-12-04 10:15:22',
    adminUser: 'admin',
    action: 'Buka Isolir',
    targetCustomer: 'Rian Hidayat',
    details: 'Pembayaran tagihan telah dikonfirmasi lunas via WhatsApp Gateway.'
  },
  {
    id: 'aud-2',
    timestamp: '2026-12-04 08:42:10',
    adminUser: 'technician',
    action: 'Reboot Modem',
    targetCustomer: 'Ahmad Fauzi',
    details: 'Perintah TR-069 reboot dikirim ke modem HWTC12345678.'
  }
];

const initialTicketsList: Ticket[] = [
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

export default function App() {
  const [currentUser, setCurrentUser] = useState<UserAccount | null>(initialUsers[0]); // default admin logged in
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  const [customers, setCustomers] = useState<Customer[]>(initialCustomers);
  const [detectedModems, setDetectedModems] = useState<DetectedModem[]>(initialDetectedModems);
  const [invoices, setInvoices] = useState<Invoice[]>(initialInvoices);
  const [olts, setOlts] = useState<OltDevice[]>(initialOlts);
  const [mikrotik, setMikrotik] = useState<MikrotikDevice>(initialMikrotik);
  const [users, setUsers] = useState<UserAccount[]>(initialUsers);
  const [logs, setLogs] = useState<SystemLog[]>(initialLogs);
  const [auditLogs, setAuditLogs] = useState<AuditLogItem[]>(initialAuditLogs);
  const [tickets, setTickets] = useState<Ticket[]>(initialTicketsList);

  // Handlers
  const handleAddCustomer = (newCust: Customer) => {
    setCustomers([newCust, ...customers]);
    setLogs([
      {
        id: `log-${Date.now()}`,
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
        level: 'info',
        message: `New customer registered & provisioned: ${newCust.name} (SN: ${newCust.modemSn})`,
        source: 'Provisioning'
      },
      ...logs
    ]);
  };

  const handleUpdateCustomer = (updated: Customer) => {
    const old = customers.find(c => c.id === updated.id);
    setCustomers(customers.map(c => c.id === updated.id ? updated : c));

    if (old && old.modemStatus !== updated.modemStatus) {
      const actionName = updated.modemStatus === 'online' ? 'Buka Isolir' : 'Isolir';
      setAuditLogs([
        {
          id: `aud-${Date.now()}`,
          timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
          adminUser: currentUser?.username || 'admin',
          action: actionName,
          targetCustomer: updated.name,
          details: `Status modem diubah menjadi ${updated.modemStatus.toUpperCase()}`
        },
        ...auditLogs
      ]);
    }
  };

  const handleActivateDetectedModem = (modem: DetectedModem) => {
    setDetectedModems(detectedModems.filter(d => d.id !== modem.id));
    const newCust: Customer = {
      id: `cust-${Date.now()}`,
      name: `Pelanggan OLT ${modem.sn.substring(0, 6)}`,
      whatsapp: '6281299887766',
      address: 'Jl. Otomatis OLT No. 1, Jakarta',
      nikKtp: '3171098765430009',
      coordinates: '-6.2100, 106.8200',
      odpId: 'ODP-MELATI-01',
      odcId: 'ODC-JKT-01',
      modemSn: modem.sn,
      modemIp: `192.168.100.${Math.floor(Math.random() * 100) + 60}`,
      modemStatus: 'online',
      modemHealth: 'excellent',
      modemTemp: 39.5,
      oltTemp: 38.2,
      latency: 4.8,
      uploadSpeed: 50,
      downloadSpeed: 50,
      packageType: 'Hachi Fiber 50 Mbps',
      packageExpiry: '2027-02-01',
      pppoeUser: `olt_${modem.sn.toLowerCase().substring(0, 6)}`,
      pppoePass: Math.random().toString(36).substring(2, 10),
      bandwidthUsageGb: 5.2
    };
    setCustomers([newCust, ...customers]);
  };

  const handleAddTicket = (ticket: Ticket) => {
    setTickets([ticket, ...tickets]);
  };

  const handleAddTicketFromPortal = (issue: string, customerName: string) => {
    const newT: Ticket = {
      id: `TCK-${Math.floor(Math.random() * 900) + 100}`,
      customerName,
      category: 'maintenance',
      issue,
      priority: 'high',
      status: 'open',
      technician: 'Budi Teknisi',
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16)
    };
    setTickets([newT, ...tickets]);
  };

  const handleResolveTicket = (id: string) => {
    setTickets(tickets.map(t => t.id === id ? { ...t, status: 'resolved' } : t));
  };

  const handleReportToDeveloper = (report: string) => {
    setLogs([
      {
        id: `log-${Date.now()}`,
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
        level: 'info',
        message: `[AI Sentinel Report] ${report}`,
        source: 'AI-Security-Agent'
      },
      ...logs
    ]);
  };

  return (
    <div className={`min-h-screen flex flex-col font-sans transition-colors ${
      theme === 'dark' ? 'bg-slate-950 text-slate-100 selection:bg-amber-500 selection:text-slate-950' : 'bg-slate-50 text-slate-900 selection:bg-amber-400 selection:text-slate-900'
    }`}>
      {/* Navbar */}
      <Navbar 
        currentUser={currentUser} 
        onLogout={() => setCurrentUser(null)} 
        logs={logs}
        onOpenLogin={() => setIsLoginOpen(true)}
        theme={theme}
        setTheme={setTheme}
      />

      {/* Main Body */}
      <div className="flex flex-1 overflow-hidden">
        <Sidebar 
          activeTab={activeTab} 
          setActiveTab={setActiveTab} 
          currentUser={currentUser}
          theme={theme} 
        />

        <main className={`flex-1 overflow-y-auto p-6 lg:p-8 ${theme === 'dark' ? 'bg-slate-950' : 'bg-slate-50'}`}>
          <div className="max-w-7xl mx-auto">
            {activeTab === 'dashboard' && <Dashboard logs={logs} customers={customers} />}
            {activeTab === 'ai_security' && (
              <AiSecurityAgent logs={logs} onReportToDeveloper={handleReportToDeveloper} />
            )}
            {activeTab === 'registration' && (
              <RegistrationActivation 
                customers={customers} 
                onAddCustomer={handleAddCustomer}
                detectedModems={detectedModems}
                onActivateDetectedModem={handleActivateDetectedModem}
              />
            )}
            {activeTab === 'customers' && (
              <CustomerData 
                customers={customers} 
                onUpdateCustomer={handleUpdateCustomer}
                onAddCustomer={handleAddCustomer}
              />
            )}
            {activeTab === 'customer_portal' && (
              <CustomerPortal 
                customers={customers} 
                invoices={invoices}
                onAddTicket={handleAddTicketFromPortal}
              />
            )}
            {activeTab === 'helpdesk' && (
              <HelpdeskTickets 
                tickets={tickets}
                onAddTicket={handleAddTicket}
                onResolveTicket={handleResolveTicket}
              />
            )}
            {activeTab === 'vouchers' && <VoucherManager />}
            {activeTab === 'audit' && <AuditTrail logs={auditLogs} />}
            {activeTab === 'billing' && (
              <BillingGateway 
                invoices={invoices} 
                onUpdateInvoice={(up) => setInvoices(invoices.map(i => i.id === up.id ? up : i))}
                onAddInvoice={(newInv) => setInvoices([newInv, ...invoices])}
              />
            )}
            {activeTab === 'topology' && <NetworkTopology customers={customers} />}
            {activeTab === 'mikrotik' && (
              <MikrotikSync 
                mikrotik={mikrotik} 
                onUpdateMikrotik={setMikrotik}
              />
            )}
            {activeTab === 'olt' && (
              <OltMonitoring 
                olts={olts} 
                onAddOlt={(olt) => setOlts([...olts, olt])}
              />
            )}
            {activeTab === 'developer' && (
              <DeveloperRbac 
                users={users} 
                onAddUser={(u) => setUsers([...users, u])}
                onDeleteUser={(id) => setUsers(users.filter(u => u.id !== id))}
                onUpdateUser={() => {}}
              />
            )}
          </div>
        </main>
      </div>

      {/* Login Modal */}
      <LoginModal 
        isOpen={isLoginOpen} 
        onClose={() => setIsLoginOpen(false)} 
        onLogin={(u) => setCurrentUser(u)}
        users={users}
      />
    </div>
  );
}
