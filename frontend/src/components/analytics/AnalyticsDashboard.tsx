import React from 'react';
import { Clock, ShieldCheck, CheckCircle2, TrendingUp } from 'lucide-react';
import { Card } from '../ui/Card.tsx';

export const AnalyticsDashboard: React.FC = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Top Stat Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
        <Card elevation="raised">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '12px', color: 'var(--color-text-secondary)', fontWeight: 600 }}>
              CASHLESS APPROVAL RATE
            </span>
            <TrendingUp size={16} style={{ color: 'var(--color-status-success)' }} />
          </div>
          <div style={{ fontSize: '26px', fontWeight: 800, margin: '8px 0 4px 0', color: 'var(--color-text-primary)' }}>
            92.4%
          </div>
          <span style={{ fontSize: '11px', color: 'var(--color-status-success)', fontWeight: 600 }}>
            +4.2% vs last month
          </span>
        </Card>

        <Card elevation="raised">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '12px', color: 'var(--color-text-secondary)', fontWeight: 600 }}>
              AVG TURNAROUND TIME
            </span>
            <Clock size={16} style={{ color: 'var(--color-accent-text)' }} />
          </div>
          <div style={{ fontSize: '26px', fontWeight: 800, margin: '8px 0 4px 0', color: 'var(--color-text-primary)' }}>
            38 min
          </div>
          <span style={{ fontSize: '11px', color: 'var(--color-accent-text)', fontWeight: 600 }}>
            IRDAI 1-hr SLA compliant
          </span>
        </Card>

        <Card elevation="raised">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '12px', color: 'var(--color-text-secondary)', fontWeight: 600 }}>
              PM-JAY AUTO-MATCH
            </span>
            <CheckCircle2 size={16} style={{ color: 'var(--color-status-success)' }} />
          </div>
          <div style={{ fontSize: '26px', fontWeight: 800, margin: '8px 0 4px 0', color: 'var(--color-text-primary)' }}>
            98.1%
          </div>
          <span style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>
            5 Pilot Packages Grounded
          </span>
        </Card>

        <Card elevation="raised">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '12px', color: 'var(--color-text-secondary)', fontWeight: 600 }}>
              STRICT GROUNDING
            </span>
            <ShieldCheck size={16} style={{ color: 'var(--color-accent-text)' }} />
          </div>
          <div style={{ fontSize: '26px', fontWeight: 800, margin: '8px 0 4px 0', color: 'var(--color-text-primary)' }}>
            100%
          </div>
          <span style={{ fontSize: '11px', color: 'var(--color-accent-text)', fontWeight: 600 }}>
            0% Hallucinated Clauses
          </span>
        </Card>
      </div>

      {/* Procedures Distribution Breakdown */}
      <Card elevation="raised">
        <h3 style={{ fontSize: '14px', fontWeight: 700, margin: '0 0 16px 0', color: 'var(--color-text-primary)' }}>
          Pilot Procedure Volume &amp; Turnaround Distribution
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {[
            { name: 'Total Knee Replacement (BM014)', count: 42, avgMin: 41, rate: '95%' },
            { name: 'Cataract Phacoemulsification (OP002)', count: 86, avgMin: 22, rate: '98%' },
            { name: 'Coronary Angioplasty PTCA (CA001)', count: 34, avgMin: 34, rate: '91%' },
            { name: 'Hemodialysis Repeat Session (NE005)', count: 110, avgMin: 14, rate: '99%' },
            { name: 'Caesarean Section Delivery (OB003)', count: 28, avgMin: 29, rate: '93%' },
          ].map((proc) => (
            <div
              key={proc.name}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '10px 14px',
                backgroundColor: 'var(--color-surface-raised)',
                borderRadius: '6px',
                fontSize: '13px',
              }}
            >
              <span style={{ fontWeight: 600, color: 'var(--color-text-primary)' }}>{proc.name}</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                <span style={{ color: 'var(--color-text-secondary)' }}>{proc.count} cases</span>
                <span style={{ color: 'var(--color-text-secondary)' }}>Avg {proc.avgMin}m</span>
                <span style={{ fontWeight: 700, color: 'var(--color-status-success)' }}>{proc.rate} Cashless</span>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};
