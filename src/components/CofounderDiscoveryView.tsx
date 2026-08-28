import React from 'react';
import { ShieldAlert, GitMerge, Award, Sparkles } from 'lucide-react';

export const CofounderDiscoveryView: React.FC = () => {
  const matches = [
    {
      name: 'Rohan Sharma',
      role: 'Co-founder / Tech Lead (AI & GNN specialization)',
      match: 96,
      complementary: 'Complementary: Technical Co-founder (PyTorch, GNN node optimization, local SLM training).',
      interests: 'Decentralized Compute, Fog Node Networks, Local Inference Acceleration',
      source: 'GitHub Registry'
    },
    {
      name: 'Vikram Seth',
      role: 'Co-founder / Business Ops (HealthTech specialist)',
      match: 91,
      complementary: 'Complementary: Non-Technical Co-founder (Seed fundraising, regulatory compliance, hospital sales pipeline).',
      interests: 'EHR Integrations, Healthcare CRM platforms',
      source: 'LinkedIn Scraper'
    }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      
      {/* Page Header */}
      <div className="sharp-card" style={{ margin: 0, padding: '16px 24px' }}>
        <h2 style={{ margin: '0 0 6px 0', fontSize: '1.4rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '-0.02em' }}>
          Co-founder Discovery
        </h2>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          <span className="sharp-badge" style={{ backgroundColor: 'var(--color-primary-teal)', color: 'var(--color-white)' }}>
            AI Matching Active
          </span>
          <span style={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}>
            Locate technical or non-technical co-founders based on complementary experience and mutual startup directions.
          </span>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.8fr 1.1fr', gap: '20px' }}>
        
        {/* Candidates Shortlist */}
        <div className="sharp-card" style={{ margin: 0 }}>
          <div className="sharp-card-header" style={{ marginBottom: '12px' }}>
            <h3 className="sharp-card-title" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Sparkles size={14} /> COMPLEMENTARY COMPATIBILITY MATCHES
            </h3>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {matches.map((m, idx) => (
              <div 
                key={idx} 
                style={{ 
                  border: 'var(--border-thin)', 
                  padding: '16px', 
                  borderRadius: '8px', 
                  backgroundColor: 'var(--color-white)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <h4 style={{ margin: 0, fontSize: '13.5px', fontWeight: 800 }}>{m.name}</h4>
                    <span style={{ fontSize: '11px', color: 'var(--color-text-secondary)' }}>{m.role}</span>
                  </div>
                  <span className="sharp-badge sharp-badge-success" style={{ fontSize: '11px', fontWeight: 800 }}>
                    Match: {m.match}%
                  </span>
                </div>

                <div style={{ fontSize: '12px', color: 'var(--color-text-secondary)', lineHeight: '1.4' }}>
                  <strong>Focus:</strong> {m.complementary}
                </div>

                <div style={{ fontSize: '11.5px', color: 'var(--color-text-secondary)' }}>
                  <strong>Shared Interests:</strong> <code>{m.interests}</code>
                </div>

                <div style={{ borderTop: 'var(--border-light)', paddingTop: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '11px' }}>
                  <span>Source: <strong>{m.source}</strong></span>
                  <span style={{ color: 'var(--color-primary-teal)', fontWeight: 700 }}>Initiate Outreach</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* GNN Matching logic explanation */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          <div className="sharp-card" style={{ margin: 0 }}>
            <h3 className="sharp-card-title" style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '12px' }}>
              <GitMerge size={14} /> GNN MATCHING SYSTEM
            </h3>
            <p style={{ margin: 0, fontSize: '12px', color: 'var(--color-text-secondary)', lineHeight: '1.5' }}>
              Graph-based network models calculate match compatibility by looking at co-citations, skills overlap, project collaborations, and complementary tech gaps.
            </p>
          </div>

          <div className="sharp-card" style={{ margin: 0 }}>
            <h3 className="sharp-card-title" style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px' }}>
              <Award size={14} /> VERIFICATION STATUS
            </h3>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-start', fontSize: '11.5px', color: 'var(--color-text-secondary)' }}>
              <ShieldAlert size={16} color="var(--color-primary-teal)" style={{ flexShrink: 0, marginTop: '2px' }} />
              <span>All co-founder matches are cached locally inside internal secure network pools. No telemetry data is transmitted to cloud.</span>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
