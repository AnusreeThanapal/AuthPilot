import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Shield, ArrowRight, CheckCircle2, Building, Mail, Phone, User } from 'lucide-react';
import { Button } from '../components/ui/Button.tsx';

export const RequestAccessPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [hospitalName, setHospitalName] = useState('');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[var(--color-bg)] flex items-center justify-center p-6">
      <div className="w-full max-w-lg bg-[var(--color-surface)] p-8 sm:p-10 rounded-3xl border border-[var(--color-border)] shadow-md space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[var(--color-accent)] flex items-center justify-center text-white font-bold">
            <Shield size={20} />
          </div>
          <div>
            <span className="font-extrabold text-base tracking-tight block">AuthPilot</span>
            <span className="text-[10px] font-bold text-[var(--color-accent)] uppercase">Hospital Onboarding</span>
          </div>
        </div>

        {!submitted ? (
          <>
            <div className="space-y-1">
              <h1 className="text-2xl font-extrabold text-[var(--color-ink)]">Request Hospital Access</h1>
              <p className="text-xs text-[var(--color-ink-muted)]">
                Enroll your hospital's cashless pre-authorization desk to automate IRDAI &amp; PM-JAY package submissions.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-[var(--color-ink)]">Hospital / Healthcare Facility Name</label>
                <div className="relative">
                  <Building size={14} className="absolute left-3 top-3 text-[var(--color-ink-muted)]" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. Apollo Hospitals, Fortis Healthcare, Max Super Speciality"
                    value={hospitalName}
                    onChange={(e) => setHospitalName(e.target.value)}
                    className="w-full pl-9 pr-3.5 py-2.5 bg-[var(--color-surface-subtle)] border border-[var(--color-border)] rounded-xl text-xs text-[var(--color-ink)] outline-none focus:bg-[var(--color-surface)] focus:border-[var(--color-border-focus)] transition"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-[var(--color-ink)]">Medical Superintendent / Officer Name</label>
                <div className="relative">
                  <User size={14} className="absolute left-3 top-3 text-[var(--color-ink-muted)]" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. Dr. A. K. Sengupta"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    className="w-full pl-9 pr-3.5 py-2.5 bg-[var(--color-surface-subtle)] border border-[var(--color-border)] rounded-xl text-xs text-[var(--color-ink)] outline-none focus:bg-[var(--color-surface)] focus:border-[var(--color-border-focus)] transition"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-[var(--color-ink)]">Official Hospital Email</label>
                  <div className="relative">
                    <Mail size={14} className="absolute left-3 top-3 text-[var(--color-ink-muted)]" />
                    <input
                      type="email"
                      required
                      placeholder="tpa.desk@hospital.in"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-9 pr-3.5 py-2.5 bg-[var(--color-surface-subtle)] border border-[var(--color-border)] rounded-xl text-xs text-[var(--color-ink)] outline-none focus:bg-[var(--color-surface)] focus:border-[var(--color-border-focus)] transition"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-[var(--color-ink)]">Contact Number</label>
                  <div className="relative">
                    <Phone size={14} className="absolute left-3 top-3 text-[var(--color-ink-muted)]" />
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full pl-9 pr-3.5 py-2.5 bg-[var(--color-surface-subtle)] border border-[var(--color-border)] rounded-xl text-xs text-[var(--color-ink)] outline-none focus:bg-[var(--color-surface)] focus:border-[var(--color-border-focus)] transition"
                    />
                  </div>
                </div>
              </div>

              <Button type="submit" variant="primary" size="md" className="w-full mt-2" rightIcon={<ArrowRight size={14} />}>
                Submit Hospital Enrollment
              </Button>
            </form>
          </>
        ) : (
          <div className="text-center py-8 space-y-4">
            <div className="w-12 h-12 bg-[var(--color-success-subtle)] text-[var(--color-success)] rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 size={24} />
            </div>
            <h2 className="text-xl font-bold text-[var(--color-ink)]">Enrollment Request Received</h2>
            <p className="text-xs text-[var(--color-ink-secondary)] max-w-sm mx-auto leading-relaxed">
              Our clinical implementation team will contact <strong>{hospitalName}</strong> within 1 business day with your hospital's secure AuthPilot pre-auth gateway credentials.
            </p>
            <div className="pt-2">
              <Link to="/login">
                <Button variant="primary" size="sm">Return to Login</Button>
              </Link>
            </div>
          </div>
        )}

        <div className="pt-4 border-t border-[var(--color-border)] text-center text-xs text-[var(--color-ink-muted)]">
          Already enrolled?{' '}
          <Link to="/login" className="font-bold text-[var(--color-accent)] hover:underline">
            Sign in here
          </Link>
        </div>
      </div>
    </div>
  );
};

