import React from 'react';
import { Sparkles, ArrowUpRight, TrendingUp } from 'lucide-react';

export const OpportunitiesHubView: React.FC = () => {
  const opportunities = [
    {
      id: 'opp-1',
      title: 'Hiring Match: Senior UI/UX Specialist',
      type: 'Hiring',
      source: 'LinkedIn Scraper API',
      priority: 'HIGH',
      confidence: 94,
      details: 'Identified candidate Pooja Sen. Experience matches current Figma spec requirements.'
    },
    {
      id: 'opp-2',
      title: 'Partnership Inquiry: MediSync Platform integration',
      type: 'Partnership',
      source: 'Internal CRM Sync',
      priority: 'MEDIUM',
      confidence: 88,
      details: 'Integrate pre-seed health monitoring workflows with local host API endpoints.'
    },
    {
      id: 'opp-3',
      title: 'Investment Prospect: Pre-seed funding round discovery',
      type: 'Investment',
      source: 'AngelList Scraper',
      priority: 'HIGH',
      confidence: 92,
      details: 'Startup Gigawatt is raising a pre-seed round of $500k. AI signals positive user adoption growth.'
    }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      
      {/* Page Header */}
      <div className="sharp-card" style={{ margin: 0, padding: '16px 24px' }}>
        <h2 style={{ margin: '0 0 6px 0', fontSize: '1.4rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '-0.02em' }}>
          Opportunities Hub
        </h2>
        <p style={{ margin: 0, fontSize: '12.5px', color: 'var(--color-text-secondary)' }}>
          Review automatically prioritized opportunities mapped from public web feeds and internal CRM streams.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1.1fr', gap: '20px' }}>
        
        {/* Opportunity Cards List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {opportunities.map(opp => (
            <div key={opp.id} className="sharp-card" style={{ margin: 0 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
                <div>
                  <span className="mono-text" style={{ fontSize: '9px', padding: '2px 4px', border: 'var(--border-thin)', borderRadius: '3px', color: 'var(--color-text-secondary)', marginRight: '6px' }}>
                    {opp.type}
                  </span>
                  <strong style={{ fontSize: '13px' }}>{opp.title}</strong>
                </div>
                <div style={{ display: 'flex', gap: '6px' }}>
                  <span className="sharp-badge" style={{ fontSize: '9px', backgroundColor: 'var(--color-surface-secondary)', color: 'var(--color-text-primary)' }}>
                    Priority: {opp.priority}
                  </span>
                  <span className="sharp-badge sharp-badge-success" style={{ fontSize: '9px' }}>
                    Confidence: {opp.confidence}%
                  </span>
                </div>
              </div>

              <p style={{ margin: '0 0 12px 0', fontSize: '12px', color: 'var(--color-text-secondary)', lineHeight: '1.4' }}>
                {opp.details}
              </p>

              <div style={{ borderTop: 'var(--border-light)', paddingTop: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '11px', color: 'var(--color-text-secondary)' }}>
                <span>Source: <strong>{opp.source}</strong></span>
                <span style={{ color: 'var(--color-primary-teal)', display: 'flex', alignItems: 'center', gap: '2px', cursor: 'pointer', fontWeight: 700 }}>
                  Take Action <ArrowUpRight size={12} />
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Priority metrics */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          <div className="sharp-card" style={{ margin: 0 }}>
            <h3 className="sharp-card-title" style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '12px' }}>
              <Sparkles size={14} /> AI PRIORITY DISCLOSURE
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '12px', color: 'var(--color-text-secondary)' }}>
              <span>&bull; Opportunities with &gt;90% confidence are surfaced instantly.</span>
              <span>&bull; Integrated auto-deduplication drops overlapping scraper summaries.</span>
            </div>
          </div>

          <div className="sharp-card" style={{ margin: 0 }}>
            <h3 className="sharp-card-title" style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px' }}>
              <TrendingUp size={14} /> STATS SUMMARY
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '11.5px', color: 'var(--color-text-secondary)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Hiring Leads today:</span>
                <strong>4</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Investment signals:</span>
                <strong>3</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Actioned:</span>
                <strong>1</strong>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
