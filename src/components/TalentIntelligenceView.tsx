import React from 'react';
import { 
  Users, 
  ArrowUpRight, 
  AlertCircle,
  Network,
  ShieldCheck
} from 'lucide-react';

export const TalentIntelligenceView: React.FC = () => {
  // Mock target candidate profiles matching active requirements
  const mockCandidates = [
    {
      id: 1,
      name: 'Aditya Sen',
      role: 'Lead UI/UX Designer',
      skills: 'Figma, Webflow, Design Systems, 3D Assets',
      matchScore: 94,
      why: '4 relevant years of experience in gaming & SaaS interface design. Available immediately.',
      sourceUrl: 'https://linkedin.com/in/adityasen-design',
      sourceType: 'LinkedIn'
    },
    {
      id: 2,
      name: 'Pooja Hegde',
      role: 'Principal Researcher',
      skills: 'GNN models, RAG Systems, Cognitive Science',
      matchScore: 89,
      why: 'Strong focus on Graph Neural Networks and vector databases context retrieval mappings.',
      sourceUrl: 'https://github.com/pooja-ai',
      sourceType: 'GitHub'
    }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      
      {/* Page Header */}
      <div className="sharp-card" style={{ margin: 0, padding: '16px 24px' }}>
        <h2 style={{ margin: '0 0 6px 0', fontSize: '1.4rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '-0.02em' }}>
          AI TALENT INTELLIGENCE
        </h2>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          <span className="sharp-badge" style={{ backgroundColor: 'var(--color-health-yellow)', color: 'var(--color-text-primary)' }}>
            Under Development
          </span>
          <span style={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}>
            Automatically discover, analyze, and match relevant talent from multiple public platforms.
          </span>
        </div>
      </div>

      {/* Under Development Explainer Panel */}
      <div 
        className="sharp-card" 
        style={{ 
          margin: 0, 
          border: '1px solid var(--color-health-yellow)', 
          backgroundColor: 'rgba(235, 194, 94, 0.05)',
          display: 'flex',
          gap: '14px',
          alignItems: 'flex-start'
        }}
      >
        <AlertCircle size={20} color="var(--color-health-yellow)" style={{ flexShrink: 0, marginTop: '2px' }} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <strong style={{ fontSize: '13px', color: 'var(--color-text-primary)' }}>
            Status: Available Soon in Next Core Release
          </strong>
          <p style={{ margin: 0, fontSize: '12px', color: 'var(--color-text-secondary)', lineHeight: '1.5' }}>
            This page represents the forthcoming **AI Talent Agent** shell. Once activated, the automated background crawler will index LinkedIn profiles, portfolio sites, personal blogs, and developer platforms to match talent suitability matrices automatically based on open requirements.
          </p>
        </div>
      </div>

      {/* Structured Content Preview Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.8fr 1fr', gap: '20px' }}>
        
        {/* Candidates Match Shortlist Preview */}
        <div className="sharp-card" style={{ margin: 0 }}>
          <div className="sharp-card-header" style={{ marginBottom: '12px' }}>
            <h3 className="sharp-card-title" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Users size={14} /> AUTONOMOUS DISCOVERY SHORTLIST (PREVIEW STATE)
            </h3>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {mockCandidates.map(cand => (
              <div 
                key={cand.id} 
                style={{ 
                  border: 'var(--border-thin)', 
                  borderRadius: '8px', 
                  padding: '16px', 
                  backgroundColor: 'var(--color-white)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <h4 style={{ margin: 0, fontSize: '13.5px', fontWeight: 800 }}>{cand.name}</h4>
                    <span style={{ fontSize: '11px', color: 'var(--color-text-secondary)' }}>{cand.role}</span>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span className="sharp-badge sharp-badge-success" style={{ fontSize: '11px', fontWeight: 800 }}>
                      Match Score: {cand.matchScore}%
                    </span>
                  </div>
                </div>

                <div style={{ fontSize: '12px', color: 'var(--color-text-secondary)', lineHeight: '1.4' }}>
                  <strong>Why matched:</strong> {cand.why}
                </div>

                <div style={{ fontSize: '11.5px', color: 'var(--color-text-secondary)' }}>
                  <strong>Skills:</strong> <code>{cand.skills}</code>
                </div>

                <div style={{ borderTop: 'var(--border-light)', paddingTop: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '11px' }}>
                    Source: <strong>{cand.sourceType}</strong>
                  </span>
                  <a 
                    href={cand.sourceUrl} 
                    target="_blank" 
                    rel="noreferrer" 
                    style={{ fontSize: '11px', color: 'var(--color-primary-teal)', display: 'flex', alignItems: 'center', gap: '2px', textDecoration: 'none', fontWeight: 700 }}
                  >
                    View Profile Source <ArrowUpRight size={12} />
                  </a>
                </div>

              </div>
            ))}
          </div>
        </div>

        {/* Talent Indexing Status */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          <div className="sharp-card" style={{ margin: 0 }}>
            <h3 className="sharp-card-title" style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '12px' }}>
              <Network size={14} /> SCANNING CRITERIA
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '12px', color: 'var(--color-text-secondary)' }}>
              <span>&bull; LinkedIn Public APIs</span>
              <span>&bull; GitHub Developer Registry</span>
              <span>&bull; Dribbble Design Portfolios</span>
              <span>&bull; Personal blogs & research nodes</span>
            </div>
          </div>

          <div className="sharp-card" style={{ margin: 0 }}>
            <h3 className="sharp-card-title" style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px' }}>
              <ShieldCheck size={14} fill="var(--color-primary-teal)" stroke="none" /> LOCAL COMPLIANCE
            </h3>
            <p style={{ margin: 0, fontSize: '11.5px', color: 'var(--color-text-secondary)', lineHeight: '1.4' }}>
              All indexing strictly queries permitted public endpoints and stores candidate source links inside local databases. Offline cache keeps data local.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
};
