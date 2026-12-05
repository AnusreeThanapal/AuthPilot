import React, { useState } from 'react';
import { Users, UserPlus, Shield, CheckCircle2 } from 'lucide-react';
import { Card } from '../components/ui/Card.tsx';
import { Button } from '../components/ui/Button.tsx';
import { StatusPill } from '../components/ui/StatusPill.tsx';

interface StaffMember {
  id: string;
  name: string;
  email: string;
  role: 'desk' | 'reviewer' | 'admin';
  department: string;
  status: 'active' | 'invited';
}

const INITIAL_STAFF: StaffMember[] = [
  { id: 'U01', name: 'Priya Sharma', email: 'priya.sharma@apollohospitals.demo', role: 'desk', department: 'TPA & Cashless Pre-Auth Desk', status: 'active' },
  { id: 'U02', name: 'Dr. Rajesh Nair', email: 'dr.nair@apollohospitals.demo', role: 'reviewer', department: 'Medical Superintendent Board', status: 'active' },
  { id: 'U03', name: 'Ananya Verma', email: 'ananya.admin@authpilot.demo', role: 'admin', department: 'Health IT & Compliance Ops', status: 'active' },
  { id: 'U04', name: 'Karthik Rao', email: 'karthik.rao@apollohospitals.demo', role: 'desk', department: 'PM-JAY Beneficiary Cell', status: 'active' },
];

export const AdminUsersPage: React.FC = () => {
  const [staff, setStaff] = useState<StaffMember[]>(INITIAL_STAFF);
  const [inviteOpen, setInviteOpen] = useState(false);
  const [newName, setNewName] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newRole, setNewRole] = useState<'desk' | 'reviewer' | 'admin'>('desk');

  const handleRoleChange = (id: string, role: 'desk' | 'reviewer' | 'admin') => {
    setStaff((prev) => prev.map((u) => (u.id === id ? { ...u, role } : u)));
  };

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newEmail.trim()) return;
    setStaff((prev) => [
      ...prev,
      {
        id: `U0${prev.length + 1}`,
        name: newName,
        email: newEmail,
        role: newRole,
        department: 'Hospital Pre-Auth Unit',
        status: 'invited',
      },
    ]);
    setNewName('');
    setNewEmail('');
    setInviteOpen(false);
  };

  return (
    <div className="space-y-8">
      <div className="bg-[var(--color-surface)] p-6 sm:p-8 rounded-2xl border border-[var(--color-border)] shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl font-extrabold text-[var(--color-ink)] tracking-tight flex items-center gap-2.5">
            <Users size={22} className="text-[var(--color-accent)]" />
            <span>Hospital Users &amp; RBAC Permissions</span>
          </h1>
          <p className="text-xs text-[var(--color-ink-muted)]">
            Manage Desk preparers, Medical Reviewers, and System Administrators
          </p>
        </div>

        <Button variant="primary" size="md" onClick={() => setInviteOpen(!inviteOpen)} leftIcon={<UserPlus size={16} />}>
          Invite Staff Member
        </Button>
      </div>

      {inviteOpen && (
        <Card className="space-y-4" padding="default">
          <h2 className="text-base font-bold text-[var(--color-ink)]">Invite Hospital Team Member</h2>
          <form onSubmit={handleInvite} className="grid grid-cols-1 sm:grid-cols-4 gap-4 items-end">
            <div className="space-y-1">
              <label className="text-xs font-bold text-[var(--color-ink)]">Full Name</label>
              <input
                type="text"
                required
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="Dr. Meera Iyer"
                className="w-full p-2.5 rounded-xl bg-[var(--color-surface-subtle)] border border-[var(--color-border)] text-xs outline-none"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-[var(--color-ink)]">Hospital Email</label>
              <input
                type="email"
                required
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
                placeholder="meera.iyer@hospital.demo"
                className="w-full p-2.5 rounded-xl bg-[var(--color-surface-subtle)] border border-[var(--color-border)] text-xs outline-none"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-[var(--color-ink)]">Assigned Role</label>
              <select
                value={newRole}
                onChange={(e) => setNewRole(e.target.value as 'desk' | 'reviewer' | 'admin')}
                className="w-full p-2.5 rounded-xl bg-[var(--color-surface-subtle)] border border-[var(--color-border)] text-xs outline-none"
              >
                <option value="desk">Desk Staff</option>
                <option value="reviewer">Medical Reviewer</option>
                <option value="admin">System Admin</option>
              </select>
            </div>
            <Button type="submit" variant="primary" size="md" leftIcon={<CheckCircle2 size={15} />}>
              Send Invite
            </Button>
          </form>
        </Card>
      )}

      <div className="bg-[var(--color-surface)] rounded-2xl border border-[var(--color-border)] shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-[var(--color-surface-subtle)] border-b border-[var(--color-border)] text-[11px] font-bold uppercase tracking-wider text-[var(--color-ink-muted)]">
                <th className="py-4 px-5">Staff Member</th>
                <th className="py-4 px-5">Email</th>
                <th className="py-4 px-5">Department</th>
                <th className="py-4 px-5">Role</th>
                <th className="py-4 px-5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-border-subtle)]">
              {staff.map((u) => (
                <tr key={u.id} className="hover:bg-[var(--color-surface-subtle)] transition">
                  <td className="py-4 px-5 font-bold text-[var(--color-ink)]">{u.name}</td>
                  <td className="py-4 px-5 font-mono text-[var(--color-ink-secondary)]">{u.email}</td>
                  <td className="py-4 px-5 text-[var(--color-ink-secondary)]">{u.department}</td>
                  <td className="py-4 px-5">
                    <select
                      value={u.role}
                      onChange={(e) => handleRoleChange(u.id, e.target.value as 'desk' | 'reviewer' | 'admin')}
                      className="px-3 py-1.5 rounded-lg bg-[var(--color-surface-subtle)] border border-[var(--color-border)] font-bold text-[var(--color-ink)] outline-none"
                    >
                      <option value="desk">Desk</option>
                      <option value="reviewer">Reviewer</option>
                      <option value="admin">Admin</option>
                    </select>
                  </td>
                  <td className="py-4 px-5">
                    <StatusPill status={u.status === 'active' ? 'approved' : 'in_progress'} label={u.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Card className="flex items-center gap-3 text-xs text-[var(--color-ink-secondary)]" padding="compact">
        <Shield size={16} className="text-[var(--color-accent)] shrink-0" />
        <span>Human sign-off actions are strictly restricted to users holding the Reviewer or Admin role.</span>
      </Card>
    </div>
  );
};

