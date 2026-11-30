import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Shield, 
  ArrowRight, 
  CheckCircle2, 
  FileText, 
  Search, 
  Sparkles, 
  ExternalLink,
  Clock,
  ShieldCheck
} from 'lucide-react';
import { Button } from '../components/ui/Button.tsx';

export const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-ink)] selection:bg-[var(--color-accent-subtle)] selection:text-[var(--color-accent)]">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 bg-[var(--color-surface)]/80 backdrop-blur-md border-b border-[var(--color-border)] h-16 px-6 sm:px-12 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[var(--color-accent)] flex items-center justify-center text-white font-bold shadow-xs">
            <Shield size={20} />
          </div>
          <div>
            <span className="font-extrabold text-base tracking-tight block">AuthPilot</span>
            <span className="text-[10px] font-bold text-[var(--color-accent)] uppercase tracking-wider block -mt-1">
              India Prior-Auth Copilot
            </span>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-xs font-semibold text-[var(--color-ink-secondary)]">
          <a href="#how-it-works" className="hover:text-[var(--color-ink)] transition">How It Works</a>
          <a href="#features" className="hover:text-[var(--color-ink)] transition">Features</a>
          <a href="#compliance" className="hover:text-[var(--color-ink)] transition">NHA &amp; IRDAI Compliance</a>
          <Link to="/dev/design" className="hover:text-[var(--color-accent)] transition">Design Tokens</Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link to="/login">
            <Button variant="ghost" size="sm">Sign In</Button>
          </Link>
          <Link to="/app/dashboard">
            <Button variant="primary" size="sm" rightIcon={<ArrowRight size={14} />}>
              Open Hospital Desk
            </Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-20 pb-16 px-6 sm:px-12 max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--color-accent-subtle)] text-[var(--color-accent)] text-xs font-bold border border-[var(--color-accent)]/20">
            <Clock size={13} className="animate-pulse" />
            <span>Built for the 1-Hour IRDAI Cashless Pre-Auth Mandate</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[var(--color-ink)] tracking-tight leading-[1.1]">
            Faster, defensible pre-authorizations for <span className="text-[var(--color-accent)]">Indian hospitals</span>.
          </h1>

          <p className="text-base sm:text-lg text-[var(--color-ink-secondary)] max-w-2xl leading-relaxed">
            Upload clinical discharge notes and diagnostic scans. Multi-agent workflows extract facts, ground requirements directly in <strong>AB PM-JAY</strong> packages and insurer wordings, identify documentation gaps, and draft fully cited cashless requests.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link to="/login">
              <Button variant="primary" size="lg" rightIcon={<ArrowRight size={16} />}>
                Launch Copilot Demo
              </Button>
            </Link>
            <Link to="/app/cases">
              <Button variant="secondary" size="lg">
                View Pre-Auth Queue
              </Button>
            </Link>
          </div>

          {/* Trust Strip */}
          <div className="pt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-[var(--color-border)]">
            {[
              { val: '< 1 Hour', label: 'IRDAI SLA Aware' },
              { val: '100%', label: 'Clauses Cited' },
              { val: 'Zero-PHI', label: 'Masked by Default' },
              { val: 'Human-in-Loop', label: 'Final Desk Approval' },
            ].map((stat, i) => (
              <div key={i} className="space-y-0.5">
                <span className="text-lg font-black text-[var(--color-ink)] block">{stat.val}</span>
                <span className="text-xs text-[var(--color-ink-muted)] font-medium block">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Hero SVG Animation Illustration */}
        <div className="lg:col-span-5 bg-[var(--color-surface)] p-6 sm:p-8 rounded-3xl border border-[var(--color-border)] shadow-lg relative overflow-hidden">
          <div className="absolute -right-16 -top-16 w-64 h-64 bg-[var(--color-accent)]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="space-y-4">
            <div className="flex justify-between items-center border-b border-[var(--color-border)] pb-3">
              <span className="text-xs font-mono font-bold text-[var(--color-accent)]">ORCHESTRATION PIPELINE</span>
              <span className="text-[10px] bg-[var(--color-success-subtle)] text-[var(--color-success)] font-bold px-2 py-0.5 rounded-full">
                Active Grounding
              </span>
            </div>

            {/* Document Flow Simulation */}
            <div className="p-3.5 bg-[var(--color-surface-subtle)] rounded-xl border border-[var(--color-border)] text-xs space-y-2">
              <div className="flex items-center justify-between text-[11px] font-semibold text-[var(--color-ink-muted)]">
                <span>Clinical Record: SYNTHETIC-PT-01</span>
                <span>Plain Text Layer</span>
              </div>
              <p className="font-mono text-[11px] text-[var(--color-ink)]">
                "Weight-bearing AP standing radiographs confirm severe Kellgren-Lawrence Grade IV joint space loss..."
              </p>
            </div>

            {/* Arrow Connector */}
            <div className="flex justify-center my-1">
              <div className="h-6 w-0.5 bg-[var(--color-accent)] relative">
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[var(--color-accent)]" />
              </div>
            </div>

            {/* Policy Match Card */}
            <div className="p-3.5 bg-[var(--color-accent-subtle)] rounded-xl border border-[var(--color-accent)]/30 text-xs space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="font-bold text-[var(--color-accent)]">NHA AB PM-JAY Clause §4.2.1</span>
                <span className="font-mono text-[10px] font-bold text-[var(--color-accent)]">96% MATCH</span>
              </div>
              <p className="text-[11px] text-[var(--color-ink-secondary)]">
                Mandatory X-Ray criteria satisfied for Total Knee Replacement package BM014.
              </p>
            </div>

            {/* Verified Approval Badge */}
            <div className="p-3 bg-[var(--color-surface)] rounded-xl border border-[var(--color-border)] flex items-center justify-between shadow-xs">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-[var(--color-success)]" />
                <span className="text-xs font-bold text-[var(--color-ink)]">Pre-Authorization Ready</span>
              </div>
              <span className="text-xs font-mono font-bold text-[var(--color-accent)]">₹80,000</span>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Stack */}
      <section id="how-it-works" className="py-20 bg-[var(--color-surface)] border-y border-[var(--color-border)] px-6 sm:px-12">
        <div className="max-w-[1440px] mx-auto space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-accent)]">Deterministic Pipeline</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[var(--color-ink)]">How AuthPilot Operates</h2>
            <p className="text-sm text-[var(--color-ink-muted)]">
              Designed specifically for high-stress pre-authorization desks handling cashless requests under strict turnaround SLAs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                step: '01',
                title: 'Ingest & De-ID',
                desc: 'Upload PDFs or admission notes. Real patient identifiers are automatically masked before LLM processing.',
                icon: FileText,
              },
              {
                step: '02',
                title: 'Clinical Extraction',
                desc: 'Deterministic agents parse investigations, diagnoses, and conservative therapy history into verified facts.',
                icon: Sparkles,
              },
              {
                step: '03',
                title: 'Clause Grounding',
                desc: 'Matches facts against official PM-JAY benefit packages and Indian health insurance master circulars.',
                icon: Search,
              },
              {
                step: '04',
                title: 'Human Approval',
                desc: 'Hospital medical officer reviews cited draft, verifies identified gaps, and approves with full audit logging.',
                icon: ShieldCheck,
              },
            ].map((s, i) => {
              const Icon = s.icon;
              return (
                <div key={i} className="p-6 bg-[var(--color-bg)] rounded-2xl border border-[var(--color-border)] space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="font-mono text-xs font-black text-[var(--color-accent)]">{s.step}</span>
                    <Icon size={18} className="text-[var(--color-accent)]" />
                  </div>
                  <h3 className="text-base font-bold text-[var(--color-ink)]">{s.title}</h3>
                  <p className="text-xs text-[var(--color-ink-secondary)] leading-relaxed">{s.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section id="features" className="py-20 px-6 sm:px-12 max-w-[1440px] mx-auto space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-accent)]">Enterprise Features</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[var(--color-ink)]">Zero Fabrication Guarantee</h2>
          <p className="text-sm text-[var(--color-ink-muted)]">
            Every recommendation is backed by a verifiable source citation with page and section numbers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: 'Cited Request Drafts',
              desc: 'Generates pre-authorization narratives where every clinical justification sentence links to an insurer manual or guideline.',
            },
            {
              title: 'Regulatory Search',
              desc: 'Instantly query 100+ clauses from PM-JAY Health Benefit Packages (HBP 2.2) and IRDAI 2024 regulations.',
            },
            {
              title: 'Turnaround & Likelihood Scoring',
              desc: 'Predictive scoring model estimates pre-auth approval probability and flags high-risk submission gaps.',
            },
            {
              title: 'Information Gap Detection',
              desc: 'Proactively identifies missing diagnostic tests (e.g. biometry for cataract, PAC fitness) before insurer submission.',
            },
            {
              title: 'ABDM & FHIR Claim Ready',
              desc: 'Compliant export to NHCX FHIR Claim and Pre-Auth profiles for seamless digital submission.',
            },
            {
              title: 'Immutable Audit Trail',
              desc: 'Comprehensive logging of all agent extractions and reviewer decisions with tamper-evident tracking.',
            },
          ].map((f, i) => (
            <div
              key={i}
              className="p-6 bg-[var(--color-surface)] rounded-2xl border border-[var(--color-border)] shadow-xs hover:border-[var(--color-accent)] transition-all space-y-2.5"
            >
              <h3 className="text-base font-bold text-[var(--color-ink)]">{f.title}</h3>
              <p className="text-xs text-[var(--color-ink-secondary)] leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 sm:px-12 border-t border-[var(--color-border)] bg-[var(--color-surface)] text-xs text-[var(--color-ink-muted)]">
        <div className="max-w-[1440px] mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <Shield size={16} className="text-[var(--color-accent)]" />
            <span className="font-bold text-[var(--color-ink)]">AuthPilot</span>
            <span>• Synthetic Demo Data Only • Zero Real PHI</span>
          </div>

          <div className="flex items-center gap-6">
            <Link to="/login" className="hover:text-[var(--color-ink)] transition">Sign In</Link>
            <Link to="/dev/design" className="hover:text-[var(--color-ink)] transition">Design Gallery</Link>
            <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-[var(--color-ink)] transition flex items-center gap-1">
              <span>GitHub</span>
              <ExternalLink size={12} />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};
