import React, { useState } from 'react';
import { Save, AlertTriangle, ShieldCheck, Sliders } from 'lucide-react';

export const SettingsView: React.FC = () => {
  const [dailyLimit, setDailyLimit] = useState(50);
  const [offlineResilience, setOfflineResilience] = useState(true);
  const [modelType, setModelType] = useState('gnn-slm-v1.4');
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaved(true);
    setTimeout(() => {
      setIsSaved(false);
    }, 2000);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      
      {/* Page Header */}
      <div className="sharp-card" style={{ margin: 0, padding: '16px 24px' }}>
        <h2 style={{ margin: '0 0 6px 0', fontSize: '1.4rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '-0.02em' }}>
          SYSTEM SETTINGS
        </h2>
        <p style={{ margin: 0, fontSize: '12.5px', color: 'var(--color-text-secondary)' }}>
          Configure operational thresholds, AI scraper safety limits, and distributed local endpoints.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.8fr 1.1fr', gap: '20px' }}>
        
        {/* Settings form */}
        <div className="sharp-card" style={{ margin: 0 }}>
          <div className="sharp-card-header" style={{ marginBottom: '14px' }}>
            <h3 className="sharp-card-title" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Sliders size={14} /> OPERATIONAL CONFIGURATION
            </h3>
          </div>

          <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            
            {/* Daily limit setting */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <label style={{ fontSize: '11px', fontWeight: 800, color: 'var(--color-text-secondary)' }}>
                DAILY CRAWLER PROCESSING LIMIT (PROFILES / DAY)
              </label>
              <input 
                type="number" 
                className="form-control"
                value={dailyLimit}
                onChange={e => setDailyLimit(Math.max(1, Number(e.target.value)))}
                style={{ width: '120px', padding: '8px', fontSize: '12px' }}
              />
              <span style={{ fontSize: '10.5px', color: 'var(--color-text-secondary)' }}>
                Defines the safety throttle limit for automated talent & company crawler indexing. Recommended: 40–50.
              </span>
            </div>

            {/* Offline toggle */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 0' }}>
              <input 
                type="checkbox" 
                checked={offlineResilience} 
                onChange={e => setOfflineResilience(e.target.checked)}
                style={{ width: '16px', height: '16px', accentColor: 'var(--color-primary-teal)' }}
              />
              <div>
                <div style={{ fontSize: '12px', fontWeight: 700 }}>Local-First Caching & Resilience</div>
                <div style={{ fontSize: '10.5px', color: 'var(--color-text-secondary)' }}>
                  Prioritize local edge routing queries to reduce dependency on external APIs.
                </div>
              </div>
            </div>

            {/* AI Model route selection */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <label style={{ fontSize: '11px', fontWeight: 800, color: 'var(--color-text-secondary)' }}>
                PRIMARY ROUTING MODEL
              </label>
              <select 
                className="form-control"
                value={modelType}
                onChange={e => setModelType(e.target.value)}
                style={{ fontSize: '12px', padding: '8px' }}
              >
                <option value="gnn-slm-v1.4">ProjectX GNN SLM v1.4 (Local Server)</option>
                <option value="rag-embedder-v2">FogRAG Embedder v2 (Edge Optimized)</option>
                <option value="external-cloud">Hybrid Routing Cloud Node</option>
              </select>
            </div>

            <button type="submit" className="sharp-btn sharp-btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '6px', width: 'fit-content', padding: '10px 16px', fontSize: '12px', marginTop: '10px' }}>
              <Save size={14} /> {isSaved ? 'Settings Saved' : 'Save Configurations'}
            </button>

          </form>
        </div>

        {/* Security alerts */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          <div className="sharp-card" style={{ margin: 0 }}>
            <h3 className="sharp-card-title" style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px' }}>
              <ShieldCheck size={14} fill="var(--color-primary-teal)" stroke="none" /> EDGE COMPLIANCE
            </h3>
            <p style={{ margin: 0, fontSize: '11.5px', color: 'var(--color-text-secondary)', lineHeight: '1.4' }}>
              Settings are stored locally inside the Edge SQLite caching server. System configurations do not sync to global cloud relays unless explicitly linked.
            </p>
          </div>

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
            <AlertTriangle size={18} color="var(--color-health-yellow)" style={{ flexShrink: 0, marginTop: '2px' }} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <strong style={{ fontSize: '12px', color: 'var(--color-text-primary)' }}>
                Safety Throttling Warning
              </strong>
              <p style={{ margin: 0, fontSize: '11px', color: 'var(--color-text-secondary)', lineHeight: '1.4' }}>
                Setting the crawler daily limit higher than 80 profiles is not recommended as it increases detection rates on public platforms.
              </p>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
