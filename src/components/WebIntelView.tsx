import React from 'react';
import { Globe, Clock, ArrowUpRight } from 'lucide-react';

export const WebIntelView: React.FC = () => {
  const summaries = [
    {
      id: 'sum-1',
      title: 'Hiring trend shift: Local companies prioritize GNN models over standard LLMs',
      source: 'TechCrunch Blog Analysis',
      timestamp: '2 hours ago',
      category: 'Hiring Trends',
      summary: 'Tech start-ups in decentralized database domains are accelerating Graph Neural Network hiring to capture complex entity relations with lower compute latency.'
    },
    {
      id: 'sum-2',
      title: 'Incubator Announcement: Seed accelerate allocations expanded',
      source: 'Y-Combinator Announcement Feed',
      timestamp: '5 hours ago',
      category: 'Funding activity',
      summary: 'Winter batch expands allocation grants specifically targeting private data solutions, local edge computing inference, and fog routing technologies.'
    }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      
      {/* Page Header */}
      <div className="sharp-card" style={{ margin: 0, padding: '16px 24px' }}>
        <h2 style={{ margin: '0 0 6px 0', fontSize: '1.4rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '-0.02em' }}>
          Web & Market Intelligence
        </h2>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          <span className="sharp-badge" style={{ backgroundColor: 'var(--color-primary-teal)', color: 'var(--color-white)' }}>
            Feeds Active
          </span>
          <span style={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}>
            Automatically monitor public news, blogs, and registries. Raw data is auto-summarized to keep reports brief.
          </span>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1.1fr', gap: '20px' }}>
        
        {/* Summaries List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {summaries.map(sum => (
            <div key={sum.id} className="sharp-card" style={{ margin: 0 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
                <div>
                  <span className="mono-text" style={{ fontSize: '9px', padding: '2px 4px', border: 'var(--border-thin)', borderRadius: '3px', color: 'var(--color-text-secondary)', marginRight: '6px' }}>
                    {sum.category}
                  </span>
                  <strong style={{ fontSize: '13px' }}>{sum.title}</strong>
                </div>
                <span style={{ fontSize: '11px', color: 'var(--color-text-secondary)' }}>
                  {sum.timestamp}
                </span>
              </div>

              <p style={{ margin: '0 0 12px 0', fontSize: '12px', color: 'var(--color-text-secondary)', lineHeight: '1.4' }}>
                {sum.summary}
              </p>

              <div style={{ borderTop: 'var(--border-light)', paddingTop: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '11px', color: 'var(--color-text-secondary)' }}>
                <span>Source: <strong>{sum.source}</strong></span>
                <span style={{ color: 'var(--color-primary-teal)', display: 'flex', alignItems: 'center', gap: '2px', cursor: 'pointer', fontWeight: 700 }}>
                  View Full Article <ArrowUpRight size={12} />
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Sources monitors list */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          <div className="sharp-card" style={{ margin: 0 }}>
            <h3 className="sharp-card-title" style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '12px' }}>
              <Globe size={14} /> TRACKED CHANNELS
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '12px', color: 'var(--color-text-secondary)' }}>
              <span>&bull; HackerNews / TechCrunch Feed</span>
              <span>&bull; PitchBook Funding registries</span>
              <span>&bull; Competitor announcements feeds</span>
              <span>&bull; Regulatory filings updates</span>
            </div>
          </div>

          <div className="sharp-card" style={{ margin: 0, padding: '14px', display: 'flex', gap: '10px', alignItems: 'center' }}>
            <Clock size={16} color="var(--color-primary-teal)" />
            <div style={{ fontSize: '11.5px', color: 'var(--color-text-secondary)' }}>
              Last scan completed: <strong>45 mins ago</strong>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
