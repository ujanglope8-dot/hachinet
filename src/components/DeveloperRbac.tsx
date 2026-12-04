import React, { useState } from 'react';
import { Settings, ShieldCheck, UserPlus, Trash2, Edit3, CheckCircle2, Lock, CheckSquare, Square } from 'lucide-react';
import { UserAccount, UserRole } from '../types';

interface DeveloperRbacProps {
  users: UserAccount[];
  onAddUser: (user: UserAccount) => void;
  onDeleteUser: (id: string) => void;
  onUpdateUser: (user: UserAccount) => void;
}

const allAppMenus = [
  { id: 'dashboard', label: 'Dashboard & Monitor Trafik' },
  { id: 'ai_security', label: 'AI Security Sentinel Agent' },
  { id: 'registration', label: 'Registrasi & Aktivasi OLT' },
  { id: 'customers', label: 'Data Pelanggan & 4 Tabel' },
  { id: 'customer_portal', label: 'Portal Khusus Pelanggan' },
  { id: 'helpdesk', label: 'Tiket Maintenance & PSB' },
  { id: 'audit', label: 'Riwayat Isolir & Audit Log' },
  { id: 'billing', label: 'Billing & WA Gateway' },
  { id: 'topology', label: 'Topologi Jaringan GPS' },
  { id: 'mikrotik', label: 'Sinkronisasi Mikrotik' },
  { id: 'olt', label: 'Pemantauan OLT (GPON/EPON)' },
  { id: 'developer', label: 'Developer & RBAC' }
];

export const DeveloperRbac: React.FC<DeveloperRbacProps> = ({ users, onAddUser, onDeleteUser, onUpdateUser }) => {
  const [newName, setNewName] = useState('');
  const [newUsername, setNewUsername] = useState('');
  const [newRole, setNewRole] = useState<UserRole>('technician');
  const [newEmail, setNewEmail] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Role permissions state
  const [rolePermissions, setRolePermissions] = useState<Record<string, string[]>>({
    admin: allAppMenus.map(m => m.id),
    technician: ['dashboard', 'customers', 'helpdesk', 'topology', 'olt'],
    billing: ['dashboard', 'billing', 'customers'],
    customer: ['customer_portal']
  });

  const handleCreateUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newUsername) {
      alert('Nama dan Username harus diisi!');
      return;
    }

    const newUser: UserAccount = {
      id: `u-${Date.now()}`,
      name: newName,
      username: newUsername,
      role: newRole,
      email: newEmail || `${newUsername}@hachinet.id`,
      status: 'active',
      permissions: rolePermissions[newRole] || []
    };

    onAddUser(newUser);
    setSuccessMsg(`Akun ${newName} (${newRole.toUpperCase()}) berhasil dibuat!`);
    setNewName('');
    setNewUsername('');
    setNewEmail('');
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  const toggleMenuForRole = (role: string, menuId: string) => {
    const current = rolePermissions[role] || [];
    const updated = current.includes(menuId) 
      ? current.filter(id => id !== menuId)
      : [...current, menuId];
    
    setRolePermissions({
      ...rolePermissions,
      [role]: updated
    });
    setSuccessMsg(`Akses menu untuk role [${role.toUpperCase()}] berhasil diperbarui!`);
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-slate-900 border border-amber-500/30 p-5 rounded-3xl shadow-xl flex items-center justify-between">
        <div>
          <h3 className="text-xl font-black text-slate-100">Developer Menu & RBAC (Menu Restriction Matrix)</h3>
          <p className="text-xs text-slate-400">Atur, batasi, dan tentukan menu apa saja yang dapat diakses oleh setiap role di dalam aplikasi</p>
        </div>
        <div className="flex items-center space-x-2 bg-amber-500/20 text-amber-400 px-3.5 py-1.5 rounded-2xl border border-amber-500/30 text-xs font-bold">
          <ShieldCheck className="w-4 h-4" />
          <span>Super Admin / Developer</span>
        </div>
      </div>

      {successMsg && (
        <div className="p-4 bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs rounded-2xl flex items-center space-x-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="font-semibold">{successMsg}</span>
        </div>
      )}

      {/* Menu Restriction Matrix per Role */}
      <div className="bg-slate-900 border border-amber-500/30 p-6 rounded-3xl shadow-xl space-y-4">
        <h4 className="font-bold text-base text-slate-100">Matriks Pembatasan Menu per Role (Developer Control)</h4>
        <p className="text-xs text-slate-400">Centang atau hilangkan centang untuk membatasi akses menu bagi Teknisi, Billing, atau Pelanggan.</p>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950 text-slate-400 uppercase font-semibold">
              <tr>
                <th className="p-3.5">Nama Menu Aplikasi</th>
                <th className="p-3.5 text-center">Admin</th>
                <th className="p-3.5 text-center">Teknisi</th>
                <th className="p-3.5 text-center">Billing</th>
                <th className="p-3.5 text-center">Pelanggan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {allAppMenus.map((menu) => (
                <tr key={menu.id} className="hover:bg-slate-800/50">
                  <td className="p-3.5 font-bold text-slate-200">{menu.label}</td>
                  <td className="p-3.5 text-center">
                    <span className="text-emerald-400 font-bold">✓ (Full)</span>
                  </td>
                  <td className="p-3.5 text-center">
                    <button 
                      onClick={() => toggleMenuForRole('technician', menu.id)}
                      className="p-1 rounded hover:bg-slate-800 transition"
                    >
                      {rolePermissions['technician']?.includes(menu.id) ? (
                        <CheckSquare className="w-5 h-5 text-amber-400 mx-auto" />
                      ) : (
                        <Square className="w-5 h-5 text-slate-600 mx-auto" />
                      )}
                    </button>
                  </td>
                  <td className="p-3.5 text-center">
                    <button 
                      onClick={() => toggleMenuForRole('billing', menu.id)}
                      className="p-1 rounded hover:bg-slate-800 transition"
                    >
                      {rolePermissions['billing']?.includes(menu.id) ? (
                        <CheckSquare className="w-5 h-5 text-amber-400 mx-auto" />
                      ) : (
                        <Square className="w-5 h-5 text-slate-600 mx-auto" />
                      )}
                    </button>
                  </td>
                  <td className="p-3.5 text-center">
                    <button 
                      onClick={() => toggleMenuForRole('customer', menu.id)}
                      className="p-1 rounded hover:bg-slate-800 transition"
                    >
                      {rolePermissions['customer']?.includes(menu.id) ? (
                        <CheckSquare className="w-5 h-5 text-amber-400 mx-auto" />
                      ) : (
                        <Square className="w-5 h-5 text-slate-600 mx-auto" />
                      )}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Grid: Create User & User Accounts Table */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Create User Form */}
        <div className="bg-slate-900 border border-amber-500/30 p-6 rounded-3xl shadow-xl space-y-4">
          <div className="flex items-center space-x-2 pb-3 border-b border-slate-800">
            <UserPlus className="w-5 h-5 text-amber-400" />
            <h4 className="font-bold text-base text-slate-100">Tambah Akun & Role Baru</h4>
          </div>

          <form onSubmit={handleCreateUser} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Nama Lengkap</label>
              <input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="Contoh: Rahmat Admin"
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-slate-100 focus:outline-none focus:border-amber-500"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Username Login</label>
              <input
                type="text"
                value={newUsername}
                onChange={(e) => setNewUsername(e.target.value)}
                placeholder="Contoh: rahmat"
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-slate-100 focus:outline-none focus:border-amber-500"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Email</label>
              <input
                type="email"
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
                placeholder="rahmat@hachinet.id"
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-slate-100 focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Role & Hak Akses (RBAC)</label>
              <select
                value={newRole}
                onChange={(e) => setNewRole(e.target.value as UserRole)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-amber-400 font-bold focus:outline-none focus:border-amber-500"
              >
                <option value="developer">Developer (Full Access)</option>
                <option value="admin">Admin Jaringan</option>
                <option value="technician">Teknisi Lapangan</option>
                <option value="billing">Bagian Billing & Kasir</option>
                <option value="customer">Pelanggan Mandiri</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-slate-950 font-extrabold py-3 rounded-xl text-xs shadow-lg shadow-amber-500/20 flex items-center justify-center space-x-2 transition"
            >
              <UserPlus className="w-4 h-4" />
              <span>Buat Akun Baru</span>
            </button>
          </form>
        </div>

        {/* User Accounts Table */}
        <div className="lg:col-span-2 bg-slate-900 border border-amber-500/30 p-6 rounded-3xl shadow-xl space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <h4 className="font-bold text-base text-slate-100">Daftar Akun Pengguna & RBAC Permission</h4>
            <span className="text-xs bg-amber-500/20 text-amber-400 px-3 py-1 rounded-full font-bold">
              {users.length} Akun Terdaftar
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-950 text-slate-400 uppercase font-semibold">
                <tr>
                  <th className="p-3.5">Nama & Username</th>
                  <th className="p-3.5">Role / Akses</th>
                  <th className="p-3.5">Status</th>
                  <th className="p-3.5">Aksi / Hapus</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {users.map((u) => (
                  <tr key={u.id} className="hover:bg-slate-800/50 transition">
                    <td className="p-3.5">
                      <div className="font-bold text-slate-100">{u.name}</div>
                      <div className="text-amber-400 font-mono text-[11px]">@{u.username}</div>
                    </td>
                    <td className="p-3.5">
                      <span className="px-2.5 py-1 bg-amber-500/20 text-amber-400 font-bold rounded-lg uppercase text-[10px] border border-amber-500/30">
                        {u.role}
                      </span>
                    </td>
                    <td className="p-3.5">
                      <span className="px-2.5 py-1 bg-emerald-500/20 text-emerald-400 font-bold rounded-lg uppercase text-[10px]">
                        {u.status}
                      </span>
                    </td>
                    <td className="p-3.5">
                      {u.username !== 'admin' && (
                        <button
                          onClick={() => onDeleteUser(u.id)}
                          className="p-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-xl transition"
                          title="Hapus Akun"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
