import React, { useState } from 'react';
import { 
  TrendingUp, 
  Users, 
  FileText, 
  Zap, 
  BarChart, 
  Layers
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Progress, ProgressTrack } from './AnimateUiComponents';

interface ReportsViewProps {
  ventures: any[];
}

export const ReportsView: React.FC<ReportsViewProps> = ({ ventures }) => {
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showDevNotice = (featureName: string) => {
    setToastMessage(`Under development - ${featureName} feature will be available soon.`);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', position: 'relative' }}>
      
      {/* Page Header */}
      <div className="sharp-card" style={{ margin: 0, padding: '16px 24px' }}>
        <h2 style={{ margin: '0 0 6px 0', fontSize: '1.4rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '-0.02em' }}>
          REPORTS & PORTFOLIO ANALYTICS
        </h2>
        <p style={{ margin: 0, fontSize: '12.5px', color: 'var(--color-text-secondary)' }}>
          Detailed performance metrics, sprint completion velocities, and talent distribution tracking for startups.
        </p>
      </div>

      {/* Reports Actions Grid */}
      <div className="sharp-card" style={{ margin: 0 }}>
        <div className="sharp-card-header" style={{ marginBottom: '12px' }}>
          <h3 className="sharp-card-title">GENERATE DETAILED PORTFOLIO REPORTS</h3>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px' }}>
          
          <button 
            className="sharp-btn" 
            style={{ padding: '16px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', cursor: 'pointer' }}
            onClick={() => showDevNotice('Venture Sprints Report')}
          >
            <TrendingUp size={20} color="var(--color-primary-teal)" />
            <span style={{ fontSize: '12px', fontWeight: 700 }}>Venture Sprints Report</span>
            <span style={{ fontSize: '10px', color: 'var(--color-text-secondary)', textAlign: 'center' }}>
              Detailed completion graphs & timeline milestones
            </span>
          </button>

          <button 
            className="sharp-btn" 
            style={{ padding: '16px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', cursor: 'pointer' }}
            onClick={() => showDevNotice('Hiring Funnel Graph')}
          >
            <Users size={20} color="var(--color-primary-teal)" />
            <span style={{ fontSize: '12px', fontWeight: 700 }}>Talent Funnel Chart</span>
            <span style={{ fontSize: '10px', color: 'var(--color-text-secondary)', textAlign: 'center' }}>
              Candidate pipeline mapping & recruiting funnels
            </span>
          </button>

          <button 
            className="sharp-btn" 
            style={{ padding: '16px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', cursor: 'pointer' }}
            onClick={() => showDevNotice('Export Logs')}
          >
            <FileText size={20} color="var(--color-primary-teal)" />
            <span style={{ fontSize: '12px', fontWeight: 700 }}>Export System Audits</span>
            <span style={{ fontSize: '10px', color: 'var(--color-text-secondary)', textAlign: 'center' }}>
              Download cryptographically signed SOP actions log
            </span>
          </button>

        </div>
      </div>

      {/* Mock Analytics Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '20px' }}>
        
        {/* Startup Health Indicators */}
        <div className="sharp-card" style={{ margin: 0 }}>
          <div className="sharp-card-header" style={{ marginBottom: '12px' }}>
            <h3 className="sharp-card-title" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Layers size={14} /> PORTFOLIO HEALTH MATRIX
            </h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {ventures.map(v => (
              <div key={v.id} style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px' }}>
                  <strong>{v.name}</strong>
                  <span style={{ color: 'var(--color-text-secondary)', fontWeight: 800 }}>Overall: {v.health?.overall || 80}%</span>
                </div>
                <Progress value={v.health?.overall || 80}>
                  <ProgressTrack />
                </Progress>
              </div>
            ))}
          </div>
        </div>

        {/* Global Resource metrics summary */}
        <div className="sharp-card" style={{ margin: 0, display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div className="sharp-card-header">
            <h3 className="sharp-card-title" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <BarChart size={14} /> FOG CLOUD RESOURCE SUMMARY
            </h3>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '12px', color: 'var(--color-text-secondary)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: 'var(--border-light)', paddingBottom: '6px' }}>
              <span>Total Active Startups</span>
              <strong style={{ color: 'var(--color-text-primary)' }}>{ventures.length}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: 'var(--border-light)', paddingBottom: '6px' }}>
              <span>Active Sprints Rate</span>
              <strong style={{ color: 'var(--color-text-primary)' }}>88%</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: 'var(--border-light)', paddingBottom: '6px' }}>
              <span>Fog network capacity</span>
              <strong style={{ color: 'var(--color-text-primary)' }}>4.2 TB / 10 TB</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Daily API Crawl Hits</span>
              <strong style={{ color: 'var(--color-text-primary)' }}>18 / 50 daily limit</strong>
            </div>
          </div>

          <div style={{ border: 'var(--border-thin)', padding: '10px 12px', backgroundColor: 'var(--color-surface-secondary)', borderRadius: '6px', fontSize: '11px', marginTop: 'auto', lineHeight: '1.4' }}>
            <strong>RAG Sync:</strong> Vector indexing completes on fog nodes automatically every 24 hours. No external cloud endpoints are utilized.
          </div>

        </div>

      </div>

      {/* Toast Notice */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            style={{
              position: 'fixed',
              bottom: '24px',
              right: '24px',
              backgroundColor: '#111111',
              color: '#ffffff',
              padding: '12px 20px',
              borderRadius: '8px',
              fontSize: '11.5px',
              fontWeight: 600,
              boxShadow: '0 8px 30px rgba(0,0,0,0.3)',
              zIndex: 9999,
              border: '1px solid #333333',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            <Zap size={14} color="var(--color-health-yellow)" />
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};
