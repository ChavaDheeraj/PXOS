import React, { useState } from 'react';
import { 
  Zap, 
  ShieldAlert, 
  Activity, 
  Globe, 
  Play, 
  Network
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Progress, 
  ProgressTrack, 
  Code, 
  CodeHeader, 
  CodeBlock,
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction
} from './AnimateUiComponents';

interface AutomationsViewProps {
  onTriggerSimulation: () => void;
  activities: any[];
}

export const AutomationsView: React.FC<AutomationsViewProps> = ({ onTriggerSimulation, activities: initialActivities }) => {
  const [activities, setActivities] = useState<any[]>(initialActivities);
  const [dailyProfilesCount, setDailyProfilesCount] = useState(37);
  const [dailyLimit, setDailyLimit] = useState(50);
  
  // Scraper states
  const [crawledLeads, setCrawledLeads] = useState<{ id: number; name: string; title: string; source: string; matchType: string }[]>([]);
  const [isCrawling, setIsCrawling] = useState(false);
  const [newsFeed, setNewsFeed] = useState<string>('');
  const [selectedRoleType, setSelectedRoleType] = useState<'cofounder' | 'investment' | 'advisor'>('cofounder');
  const [customRoleQuery, setCustomRoleQuery] = useState('');
  
  // AlertDialog state
  const [isResetAlertOpen, setIsResetAlertOpen] = useState(false);
  const handleResetCounter = () => {
    setDailyProfilesCount(0);
  };

  // Development Toast Notice
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showDevNotice = (featureName: string) => {
    setToastMessage(`Under development - ${featureName} feature will be available soon.`);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const runTalentScraper = () => {
    setIsCrawling(true);
    setTimeout(() => {
      setDailyProfilesCount(prev => Math.min(dailyLimit, prev + 2));
      if (customRoleQuery) {
        setCrawledLeads([
          { id: 1, name: 'Amit Verma', title: `Senior Specialist (${customRoleQuery} candidate)`, source: 'LinkedIn Open Scraper', matchType: `${customRoleQuery} Match` },
          { id: 2, name: 'Sonal Sen', title: `Lead Engineer (${customRoleQuery} expert)`, source: 'GitHub Open Scraper', matchType: `${customRoleQuery} Match` }
        ]);
      } else if (selectedRoleType === 'cofounder') {
        setCrawledLeads([
          { id: 1, name: 'Vikram Seth', title: 'Ex-VP Engineering (HealthTech co-founder prospect)', source: 'LinkedIn Scraper', matchType: 'Cofounder Match' },
          { id: 2, name: 'Rohan Sharma', title: 'Technical Lead (AI & GNN specialist co-founder)', source: 'GitHub Registry', matchType: 'Cofounder Match' }
        ]);
      } else if (selectedRoleType === 'investment') {
        setCrawledLeads([
          { id: 1, name: 'Sanjay Kapoor', title: 'Partner at Elevate Ventures (Pre-Seed investor)', source: 'AngelList Scraper', matchType: 'Investment Partner' },
          { id: 2, name: 'Nisha Gupta', title: 'Investment Director (Fog computing focus)', source: 'LinkedIn Scraper', matchType: 'Investment Partner' }
        ]);
      } else {
        setCrawledLeads([
          { id: 1, name: 'Ananya Roy', title: 'Principal Investigator (Bio-Sensors / Second Opinion)', source: 'Research Blogs', matchType: 'Second Opinion Expert' },
          { id: 2, name: 'Dr. Kabir Sen', title: 'Lead Architect (Edge computing expert advisor)', source: 'Research Papers', matchType: 'Second Opinion Expert' }
        ]);
      }
      setIsCrawling(false);
      
      setActivities(prev => [
        {
          id: `act-${Date.now()}`,
          timestamp: new Date().toISOString(),
          userId: 'system',
          userName: 'System Scraper',
          action: `scraped and updated prospective cofounders/advisors matching target requirements for stage: ${customRoleQuery ? customRoleQuery.toUpperCase() : selectedRoleType.toUpperCase()}`,
          entityType: 'CRAWLER',
          entityId: 'crawler-01',
          entityName: 'Talent Crawler'
        },
        ...prev
      ]);
    }, 1000);
  };

  const runWebNewsScraper = () => {
    setNewsFeed('Fetching industry news updates...');
    setTimeout(() => {
      setNewsFeed(`### WEB CRAWLER: GLOBAL HEALTH-TECH NEWS FEED

1. Neural Biosensors: New FDA guidelines released for wearable non-invasive neural telemetry.
2. Market Valuation trends: Pre-seed valuations stabilized by 12% Bangalore corridors.
3. Competitor Tracker: Medisync competitors launched adaptive classroom dashboards.

*Source: Scraped from 14 online news nodes. Fed directly to GNN SLM.*`);
      setActivities(prev => [
        {
          id: `act-${Date.now()}`,
          timestamp: new Date().toISOString(),
          userId: 'system',
          userName: 'Web Monitor',
          action: 'completed scan of global blogs and competitor vectors',
          entityType: 'WEB_MONITOR',
          entityId: 'crawler-02',
          entityName: 'Global News Feed'
        },
        ...prev
      ]);
    }, 1000);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', position: 'relative' }}>
      
      {/* View Header */}
      <div className="sharp-card" style={{ margin: 0, padding: '16px 24px' }}>
        <h2 style={{ margin: '0 0 6px 0', fontSize: '1.4rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '-0.02em' }}>
          WORKFLOW ENGINE & EDGE OPERATIONS
        </h2>
        <p style={{ margin: 0, fontSize: '12.5px', color: 'var(--color-text-secondary)' }}>
          Manage local GNN SLMs, execute LinkedIn talent crawlers, monitor global industry news, and chat inside the fog server.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1.1fr', gap: '20px' }}>
        
        {/* Left Column: Automation Tasks & Crawlers */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* SOP Rules Visualizer */}
          <div className="sharp-card" style={{ margin: 0 }}>
            <div className="sharp-card-header" style={{ marginBottom: '12px' }}>
              <h3 className="sharp-card-title">ACTIVE SOP WORKFLOW RULES</h3>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              
              {/* Task Due Date Ping */}
              <div style={{ border: 'var(--border-thin)', padding: '12px 16px', backgroundColor: 'var(--color-white)', borderRadius: '8px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="sharp-badge" style={{ backgroundColor: 'var(--color-primary-teal)', color: 'var(--color-white)' }}>
                    RULE-01: AUTO FOLLOW-UP & NOTIFY
                  </span>
                  <button 
                    className="sharp-btn" 
                    style={{ padding: '2px 8px', fontSize: '10px' }}
                    onClick={() => showDevNotice('Configure Follow-up alerts')}
                  >
                    Configure
                  </button>
                </div>
                <div style={{ fontSize: '12px', color: 'var(--color-text-secondary)', marginTop: '8px', lineHeight: '1.4' }}>
                  <strong>Trigger:</strong> Task deadline falls within 24h &rarr; <strong>Action:</strong> Auto-ping assignee, notify project PM, and email updates log to admin.
                </div>
              </div>

              {/* End to End Admin Triage */}
              <div style={{ border: 'var(--border-thin)', padding: '12px 16px', backgroundColor: 'var(--color-white)', borderRadius: '8px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="sharp-badge" style={{ backgroundColor: 'var(--color-health-yellow)', color: 'var(--color-text-primary)' }}>
                    RULE-02: END-TO-END ADMIN TRIAGE LOGS
                  </span>
                  <button 
                    className="sharp-btn" 
                    style={{ padding: '2px 8px', fontSize: '10px' }}
                    onClick={() => showDevNotice('Admin triaging parameters')}
                  >
                    Configure
                  </button>
                </div>
                <div style={{ fontSize: '12px', color: 'var(--color-text-secondary)', marginTop: '8px', lineHeight: '1.4' }}>
                  <strong>Trigger:</strong> Milestone completed &rarr; <strong>Action:</strong> Check code metrics, triage logs status, and update local server admin dashboard.
                </div>
              </div>

            </div>
          </div>

          {/* Interactive Crawlers Dashboard */}
          <div className="sharp-card" style={{ margin: 0 }}>
            <div className="sharp-card-header">
              <h3 className="sharp-card-title">LOCAL WEB CRAWLERS & SCRAPERS</h3>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginTop: '8px' }}>
              
              {/* LinkedIn Scraper Control */}
              <div style={{ border: 'var(--border-thin)', padding: '14px', borderRadius: '8px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Globe size={18} color="var(--color-primary-teal)" />
                  <strong style={{ fontSize: '13px' }}>Social Lead & Talent Scraper</strong>
                </div>
                <p style={{ margin: 0, fontSize: '11.5px', color: 'var(--color-text-secondary)', lineHeight: '1.4' }}>
                  All AI and automation scrapers run automatically in the background. Limit: 40 to 50 Profiles Daily.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '11px', color: 'var(--color-text-secondary)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span>Today's AI Processing:</span>
                    <strong>{dailyProfilesCount} / {dailyLimit} profiles processed</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10.5px' }}>
                    <span>Remaining capacity:</span>
                    <strong>{Math.max(0, dailyLimit - dailyProfilesCount)} profiles</strong>
                  </div>
                  <Progress value={(dailyProfilesCount / dailyLimit) * 100}>
                    <ProgressTrack />
                  </Progress>
                  
                  {/* Daily limit configuration input */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '4px' }}>
                    <span style={{ fontSize: '10px' }}>Daily limit config:</span>
                    <input 
                      type="number" 
                      className="form-control" 
                      value={dailyLimit}
                      onChange={e => setDailyLimit(Math.max(1, Number(e.target.value)))}
                      style={{ width: '50px', padding: '2px 4px', fontSize: '10px', height: '20px' }}
                    />
                  </div>

                  <div style={{ fontSize: '11px', color: 'var(--color-text-secondary)', fontStyle: 'italic', marginTop: '4px', lineHeight: '1.3' }}>
                    *Note: Not only cofounders, investors, and advisors—the AI system will also search and scout for many other operational roles as well based on requirements.*
                  </div>
                  
                  {/* Reset Counter Confirmation Button */}
                  <button 
                    className="sharp-btn sharp-btn-danger"
                    style={{ fontSize: '10px', padding: '4px 8px', marginTop: '6px', alignSelf: 'flex-start' }}
                    onClick={() => setIsResetAlertOpen(true)}
                  >
                    Reset Daily Count
                  </button>
                </div>
                
                {/* Selector / Custom Scraper */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', borderTop: 'var(--border-light)', paddingTop: '10px' }}>
                  <div style={{ fontSize: '10px', fontWeight: 800, color: 'var(--color-text-secondary)', textTransform: 'uppercase' }}>
                    Target Roles / Scrapers
                  </div>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <button 
                      className={`sharp-btn ${selectedRoleType === 'cofounder' && !customRoleQuery ? 'sharp-btn-primary' : ''}`}
                      onClick={() => { setSelectedRoleType('cofounder'); setCustomRoleQuery(''); }}
                      style={{ flex: 1, padding: '4px', fontSize: '10px' }}
                    >
                      Cofounders
                    </button>
                    <button 
                      className={`sharp-btn ${selectedRoleType === 'investment' && !customRoleQuery ? 'sharp-btn-primary' : ''}`}
                      onClick={() => { setSelectedRoleType('investment'); setCustomRoleQuery(''); }}
                      style={{ flex: 1, padding: '4px', fontSize: '10px' }}
                    >
                      Investors
                    </button>
                    <button 
                      className={`sharp-btn ${selectedRoleType === 'advisor' && !customRoleQuery ? 'sharp-btn-primary' : ''}`}
                      onClick={() => { setSelectedRoleType('advisor'); setCustomRoleQuery(''); }}
                      style={{ flex: 1, padding: '4px', fontSize: '10px' }}
                    >
                      Advisors
                    </button>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginTop: '4px' }}>
                    <label style={{ fontSize: '9px', fontWeight: 800, color: 'var(--color-text-secondary)' }}>
                      OR SCOUT ANY OTHER ROLE (OPEN SCRAPER)
                    </label>
                    <input 
                      type="text" 
                      placeholder="e.g. Lead Designer, GNN Dev..."
                      className="form-control" 
                      value={customRoleQuery}
                      onChange={e => setCustomRoleQuery(e.target.value)}
                      style={{ width: '100%', padding: '4px 8px', fontSize: '11px', height: '26px' }}
                    />
                  </div>
                </div>

                <button 
                  className="sharp-btn sharp-btn-primary" 
                  onClick={runTalentScraper} 
                  disabled={isCrawling}
                  style={{ width: '100%', padding: '6px 12px', fontSize: '11px', marginTop: 'auto' }}
                >
                  {isCrawling ? 'Scraping Profiles...' : 'Run Lead Scraper'} <Play size={10} style={{ marginLeft: '4px' }} />
                </button>
              </div>

              {/* News Scraper Control */}
              <div style={{ border: 'var(--border-thin)', padding: '14px', borderRadius: '8px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Globe size={18} color="var(--color-primary-teal)" />
                  <strong style={{ fontSize: '13px' }}>Web Industry Monitor</strong>
                </div>
                <p style={{ margin: 0, fontSize: '11.5px', color: 'var(--color-text-secondary)', lineHeight: '1.4' }}>
                  Monitor global blogs, journals, and competitor updates. Auto-summarizes news feed for RAG context update.
                </p>
                <button 
                  className="sharp-btn sharp-btn-primary" 
                  onClick={runWebNewsScraper}
                  style={{ width: '100%', padding: '6px 12px', fontSize: '11px', marginTop: 'auto' }}
                >
                  Scan Web News <Play size={10} style={{ marginLeft: '4px' }} />
                </button>
              </div>

            </div>

            {/* Scraped Results Render */}
            {(crawledLeads.length > 0 || newsFeed) && (
              <div style={{ marginTop: '16px', borderTop: 'var(--border-thin)', paddingTop: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                
                {/* Leads list */}
                {crawledLeads.length > 0 && (
                  <div>
                    <span style={{ fontSize: '10.5px', fontWeight: 800, textTransform: 'uppercase', color: 'var(--color-text-secondary)', display: 'block', marginBottom: '6px' }}>
                      Prospected Matches Collected ({selectedRoleType.toUpperCase()})
                    </span>
                    <table className="sharp-table" style={{ fontSize: '11px' }}>
                      <thead>
                        <tr>
                          <th>NAME</th>
                          <th>MATCH TYPE / REQUIREMENT</th>
                          <th>PLATFORM</th>
                        </tr>
                      </thead>
                      <tbody>
                        {crawledLeads.map(lead => (
                          <tr key={lead.id}>
                            <td>
                              <div style={{ display: 'flex', flexDirection: 'column' }}>
                                <strong>{lead.name}</strong>
                                <span style={{ fontSize: '10px', color: 'var(--color-text-secondary)' }}>{lead.title}</span>
                              </div>
                            </td>
                            <td>
                              <span className="sharp-badge sharp-badge-primary">{lead.matchType}</span>
                            </td>
                            <td>{lead.source}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {/* News feed content */}
                {newsFeed && (
                  <div>
                    <span style={{ fontSize: '10.5px', fontWeight: 800, textTransform: 'uppercase', color: 'var(--color-text-secondary)', display: 'block', marginBottom: '6px' }}>
                      Crawler News Summary Feed
                    </span>
                    <Code style={{ width: '100%' }}>
                      <CodeHeader filename="crawler_news_report.md" copyButton={true} />
                      <CodeBlock code={newsFeed} writing={true} />
                    </Code>
                  </div>
                )}

              </div>
            )}

          </div>

          {/* Web & Market Intelligence Section (Moved here from separate page) */}
          <div className="sharp-card" style={{ margin: 0 }}>
            <div className="sharp-card-header" style={{ marginBottom: '12px' }}>
              <h3 className="sharp-card-title">WEB & MARKET INTELLIGENCE</h3>
              <span className="sharp-badge">Feeds Active</span>
            </div>
            <p style={{ margin: '0 0 12px 0', fontSize: '12px', color: 'var(--color-text-secondary)' }}>
              Automatically monitor public news, blogs, and registries. Raw data is auto-summarized to keep reports brief.
            </p>
            
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '16px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div style={{ border: 'var(--border-thin)', padding: '10px', backgroundColor: 'var(--color-white)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span className="mono-text" style={{ fontSize: '9px', padding: '1px 4px', border: 'var(--border-thin)', color: 'var(--color-text-secondary)' }}>Hiring Trends</span>
                    <span style={{ fontSize: '10px', color: 'var(--color-text-secondary)' }}>2 hours ago</span>
                  </div>
                  <div style={{ fontWeight: 800, fontSize: '11.5px', marginTop: '6px' }}>Hiring trend shift: Local companies prioritize GNN models over standard LLMs</div>
                  <div style={{ fontSize: '11px', color: 'var(--color-text-secondary)', marginTop: '4px', lineHeight: '1.3' }}>
                    Tech start-ups in decentralized database domains are accelerating Graph Neural Network hiring to capture complex entity relations with lower compute latency.
                  </div>
                </div>
                <div style={{ border: 'var(--border-thin)', padding: '10px', backgroundColor: 'var(--color-white)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span className="mono-text" style={{ fontSize: '9px', padding: '1px 4px', border: 'var(--border-thin)', color: 'var(--color-text-secondary)' }}>Funding activity</span>
                    <span style={{ fontSize: '10px', color: 'var(--color-text-secondary)' }}>5 hours ago</span>
                  </div>
                  <div style={{ fontWeight: 800, fontSize: '11.5px', marginTop: '6px' }}>Incubator Announcement: Seed accelerate allocations expanded</div>
                  <div style={{ fontSize: '11px', color: 'var(--color-text-secondary)', marginTop: '4px', lineHeight: '1.3' }}>
                    Winter batch expands allocation grants specifically targeting private data solutions, local edge computing inference, and fog routing technologies.
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '11.5px', color: 'var(--color-text-secondary)' }}>
                <strong style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.02em' }}>Tracked Channels</strong>
                <div>&bull; HackerNews / TechCrunch Feed</div>
                <div>&bull; PitchBook Funding registries</div>
                <div>&bull; Competitor announcements feeds</div>
                <div>&bull; Regulatory filings updates</div>
                <div style={{ borderTop: 'var(--border-thin)', paddingTop: '6px', marginTop: '4px', fontSize: '11px' }}>
                  Last scan completed: <strong>45 mins ago</strong>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Right Column: AI Model Allocation & Local intercom */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* GNN SLM Node Status */}
          <div className="sharp-card" style={{ margin: 0 }}>
            <h3 className="sharp-card-title" style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '12px' }}>
              <Network size={16} /> LOCAL GNN SLM RESOURCE
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11.5px', marginBottom: '4px' }}>
                  <span>GNN Vector Mapping Node</span>
                  <strong>94% active</strong>
                </div>
                <Progress value={94}>
                  <ProgressTrack />
                </Progress>
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11.5px', marginBottom: '4px' }}>
                  <span>Self-Learning RAG Buffer</span>
                  <strong>62% active</strong>
                </div>
                <Progress value={62}>
                  <ProgressTrack />
                </Progress>
              </div>

              <div style={{ borderTop: 'var(--border-thin)', paddingTop: '8px', fontSize: '11px', color: 'var(--color-text-secondary)', lineHeight: '1.4' }}>
                <strong>Architecture:</strong> Edge & Fog compute allocation. Our local SLMs utilize Graph Neural Network (GNN) models for faster relational database mapping and context retrieval.
              </div>

              <button 
                className="sharp-btn" 
                style={{ padding: '6px', fontSize: '10.5px', width: '100%' }}
                onClick={() => showDevNotice('Edge & Fog computing nodes router configuration')}
              >
                Node Settings
              </button>

            </div>
          </div>

          {/* Trigger Simulator */}
          <div className="sharp-card" style={{ margin: 0, border: '1px solid var(--color-health-red)' }}>
            <h3 className="sharp-card-title" style={{ color: 'var(--color-health-red)', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px' }}>
              <ShieldAlert size={16} /> DELAY RULE SIMULATOR
            </h3>
            <p style={{ margin: 0, fontSize: '11.5px', color: 'var(--color-text-secondary)', lineHeight: '1.4' }}>
              Simulates a critical milestones delay detection run, updating the global database and triggering project alerts.
            </p>
            <button 
              className="sharp-btn sharp-btn-danger" 
              style={{ width: '100%', padding: '10px', marginTop: '12px' }}
              onClick={onTriggerSimulation}
            >
              EXECUTE DELAY RULE <Zap size={12} style={{ marginLeft: '4px' }} />
            </button>
          </div>

        </div>

      </div>

      {/* Activity Audit Log */}
      <div className="sharp-card" style={{ margin: 0 }}>
        <div className="sharp-card-header" style={{ marginBottom: '12px' }}>
          <h3 className="sharp-card-title">
            <Activity size={16} /> IMMUTABLE SYSTEM ACTIVITY LOG
          </h3>
          <span className="sharp-badge">Audit Active</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', maxHeight: '180px', overflowY: 'auto' }}>
          {activities.map((act) => (
            <div 
              key={act.id} 
              style={{ 
                fontSize: '11.5px', 
                padding: '8px 12px', 
                borderBottom: 'var(--border-light)', 
                display: 'flex', 
                justifyContent: 'space-between',
                backgroundColor: 'var(--color-white)',
                borderRadius: '4px'
              }}
            >
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <span className="mono-text" style={{ fontSize: '9px', padding: '2px 4px', border: 'var(--border-thin)', borderRadius: '3px', color: 'var(--color-text-secondary)' }}>
                  {act.entityType || 'SYSTEM'}
                </span>
                <span style={{ color: 'var(--color-text-primary)', fontWeight: 600 }}>
                  <strong style={{ color: 'var(--color-primary-teal)', marginRight: '4px' }}>{act.userName || 'System'}:</strong>
                  {act.action}
                </span>
              </div>
              <span className="mono-text" style={{ fontSize: '10px', color: 'var(--color-text-secondary)' }}>
                {act.timestamp.includes('T') ? new Date(act.timestamp).toLocaleTimeString() : act.timestamp}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Toast Notification Alert */}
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

      <AlertDialog open={isResetAlertOpen} onOpenChange={setIsResetAlertOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Reset daily profile crawler count?</AlertDialogTitle>
            <AlertDialogDescription>
              This action resets today's scraped profile counter back to 0. You will lose the current daily progress telemetry.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>
              <button className="sharp-btn">Cancel</button>
            </AlertDialogCancel>
            <AlertDialogAction onClick={handleResetCounter}>Confirm Reset</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

    </div>
  );
};
