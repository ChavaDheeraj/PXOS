import React from 'react';
import { 
  Layers, 
  Network, 
  AlertCircle 
} from 'lucide-react';
import { Progress, ProgressTrack } from './AnimateUiComponents';

export const AiModelHubView: React.FC = () => {
  const modelsList = [
    {
      name: 'ProjectX SLM-v1.4',
      purpose: 'Graph Relation & Match Recommendations (GNN)',
      status: 'Active',
      version: 'v1.4.2-local',
      accuracy: 94.6,
      trainingStatus: 'Fully Trained'
    },
    {
      name: 'FogRAG Embedder v2',
      purpose: 'Document Vector Embeddings & Indexing',
      status: 'Active',
      version: 'v2.0.1-edge',
      accuracy: 91.2,
      trainingStatus: 'Self-Improving'
    },
    {
      name: 'Outreach Personalization Agent',
      purpose: 'Outreach generation & Response analysis',
      status: 'Under Testing',
      version: 'v0.8.0-dev',
      accuracy: 84.5,
      trainingStatus: 'Fine-Tuning'
    }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      
      {/* Page Header */}
      <div className="sharp-card" style={{ margin: 0, padding: '16px 24px' }}>
        <h2 style={{ margin: '0 0 6px 0', fontSize: '1.4rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '-0.02em' }}>
          LOCAL MODEL HUB & GNN ARCHITECTURE
        </h2>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          <span className="sharp-badge" style={{ backgroundColor: 'var(--color-primary-teal)', color: 'var(--color-white)' }}>
            GNN Node: Online
          </span>
          <span style={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}>
            Configure custom SLMs, train local weight layers, and adjust self-learning RAG thresholds.
          </span>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1.1fr', gap: '20px' }}>
        
        {/* Model Status list */}
        <div className="sharp-card" style={{ margin: 0 }}>
          <div className="sharp-card-header" style={{ marginBottom: '12px' }}>
            <h3 className="sharp-card-title" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Layers size={14} /> ACTIVE LOCAL MODELS
            </h3>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {modelsList.map((model, idx) => (
              <div 
                key={idx} 
                style={{ 
                  border: 'var(--border-thin)', 
                  borderRadius: '8px', 
                  padding: '16px', 
                  backgroundColor: 'var(--color-white)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <h4 style={{ margin: 0, fontSize: '13px', fontWeight: 800 }}>{model.name}</h4>
                    <span style={{ fontSize: '11px', color: 'var(--color-text-secondary)' }}>{model.purpose}</span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px' }}>
                    <span 
                      className="sharp-badge" 
                      style={{ 
                        fontSize: '9px',
                        backgroundColor: model.status === 'Active' ? 'rgba(106, 166, 170, 0.1)' : 'rgba(235, 194, 94, 0.1)', 
                        color: model.status === 'Active' ? 'var(--color-primary-teal)' : 'var(--color-health-yellow)' 
                      }}
                    >
                      {model.status}
                    </span>
                    <span className="mono-text" style={{ fontSize: '9px', color: 'var(--color-text-secondary)' }}>
                      {model.version}
                    </span>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginTop: '4px', fontSize: '11.5px', color: 'var(--color-text-secondary)' }}>
                  <div>
                    Training: <strong>{model.trainingStatus}</strong>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    Evaluation Accuracy: <strong>{model.accuracy}%</strong>
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>

        {/* Model parameters / GNN weights */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* GNN Settings */}
          <div className="sharp-card" style={{ margin: 0 }}>
            <h3 className="sharp-card-title" style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '12px' }}>
              <Network size={14} /> GNN GRAPH RELATION WEIGHTS
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '11.5px', color: 'var(--color-text-secondary)' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <span>Graph Node Depth (hops)</span>
                  <strong>3</strong>
                </div>
                <Progress value={60}>
                  <ProgressTrack />
                </Progress>
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <span>Learning Rate Layer Alpha</span>
                  <strong>0.005</strong>
                </div>
                <Progress value={45}>
                  <ProgressTrack />
                </Progress>
              </div>

              <div style={{ borderTop: 'var(--border-thin)', paddingTop: '8px', fontSize: '11px', lineHeight: '1.4' }}>
                Graph relationships are mapped directly over the startups database, matching cofounders and opportunities through custom node-to-node proximity paths.
              </div>
            </div>
          </div>

          {/* Under Dev banner */}
          <div 
            className="sharp-card" 
            style={{ 
              margin: 0, 
              border: '1px solid var(--color-health-yellow)', 
              backgroundColor: 'rgba(235, 194, 94, 0.05)',
              display: 'flex',
              gap: '10px',
              alignItems: 'flex-start'
            }}
          >
            <AlertCircle size={18} color="var(--color-health-yellow)" style={{ flexShrink: 0, marginTop: '2px' }} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <strong style={{ fontSize: '12px', color: 'var(--color-text-primary)' }}>
                Fine-Tuning Portal
              </strong>
              <p style={{ margin: 0, fontSize: '11.5px', color: 'var(--color-text-secondary)', lineHeight: '1.4' }}>
                Manual weights tuning and evaluation tensor visualizer are currently **Under Development** and will release soon.
              </p>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
