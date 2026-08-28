import React from 'react';
import { Landmark, AlertCircle, ArrowUpRight } from 'lucide-react';

export const InvestmentsView: React.FC = () => {
  const investmentSignals = [
    {
      id: 'inv-1',
      startupName: 'Gigawatt Tech',
      round: 'Pre-Seed',
      amount: '$500,000',
      reasonDetected: 'Public announcement on founder blogs; recruitment spike for core CUDA specialists.',
      confidence: 94,
      source: 'Tech News Feed',
      date: 'Today'
    },
    {
      id: 'inv-2',
      startupName: 'MediSync Health',
      round: 'Seed Round',
      amount: '$1.2M',
      reasonDetected: 'Regulatory filing detected in local corporate register updates.',
      confidence: 91,
      source: 'Public Registry',
      date: 'Yesterday'
    }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      
      {/* Page Header */}
      <div className="sharp-card" style={{ margin: 0, padding: '16px 24px' }}>
        <h2 style={{ margin: '0 0 6px 0', fontSize: '1.4rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '-0.02em' }}>
          Investment Intelligence
        </h2>
        <p style={{ margin: 0, fontSize: '12.5px', color: 'var(--color-text-secondary)' }}>
          Identify pre-seed startups, funding rounds, and investment signals based on public corporate disclosures.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1.1fr', gap: '20px' }}>
        
        {/* Signals List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {investmentSignals.map(sig => (
            <div key={sig.id} className="sharp-card" style={{ margin: 0 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
                <div>
                  <h3 style={{ margin: 0, fontSize: '13.5px', fontWeight: 800 }}>{sig.startupName}</h3>
                  <span style={{ fontSize: '11px', color: 'var(--color-text-secondary)' }}>
                    Round target: <strong>{sig.round} ({sig.amount})</strong>
                  </span>
                </div>
                <span className="sharp-badge sharp-badge-success" style={{ fontSize: '10px' }}>
                  Confidence: {sig.confidence}%
                </span>
              </div>

              <p style={{ margin: '0 0 12px 0', fontSize: '12px', color: 'var(--color-text-secondary)', lineHeight: '1.4' }}>
                <strong>Signal reason:</strong> {sig.reasonDetected}
              </p>

              <div style={{ borderTop: 'var(--border-light)', paddingTop: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '11px', color: 'var(--color-text-secondary)' }}>
                <span>Source: <strong>{sig.source}</strong> ({sig.date})</span>
                <span style={{ color: 'var(--color-primary-teal)', display: 'flex', alignItems: 'center', gap: '2px', cursor: 'pointer', fontWeight: 700 }}>
                  Evaluate Startup <ArrowUpRight size={12} />
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Investment parameters summary */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          <div className="sharp-card" style={{ margin: 0 }}>
            <h3 className="sharp-card-title" style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '12px' }}>
              <Landmark size={14} /> FUNDS ALLOCATED
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '12px', color: 'var(--color-text-secondary)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Total Pool:</span>
                <strong>$5.0M USD</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Committed:</span>
                <strong>$1.2M USD</strong>
              </div>
            </div>
          </div>

          <div className="sharp-card" style={{ margin: 0 }}>
            <h3 className="sharp-card-title" style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px' }}>
              <AlertCircle size={14} /> COMPLIANCE POLICY
            </h3>
            <p style={{ margin: 0, fontSize: '11.5px', color: 'var(--color-text-secondary)', lineHeight: '1.4' }}>
              Investment signals do not present assertions unless supported by verifiable public filings, corporate filings registries, or founder statements.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
};
