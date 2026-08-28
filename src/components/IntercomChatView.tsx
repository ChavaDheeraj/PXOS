import React, { useState } from 'react';
import { 
  Send, 
  ShieldCheck, 
  Radio, 
  Circle,
  Hash
} from 'lucide-react';

export const IntercomChatView: React.FC = () => {
  const [activeChannel, setActiveChannel] = useState<'#fog-routing' | '#general-ops' | '#edge-caching'>('#fog-routing');
  const [chatMessages, setChatMessages] = useState<Record<string, { sender: string; text: string; time: string }[]>>({
    '#fog-routing': [
      { sender: 'Arjun Mehta', text: 'Hey team, local Intercom chat is active on our fog node.', time: '13:40' },
      { sender: 'Dheeraj Kumar', text: 'Works great. Edge caching keeps latencies under 2ms.', time: '13:42' }
    ],
    '#general-ops': [
      { sender: 'Arjun Mehta', text: 'Weekly sprints triage scheduled for 15:00 on the fog server.', time: '10:15' }
    ],
    '#edge-caching': [
      { sender: 'System Node', text: 'Cache synchronized. 42 resource vectors updated.', time: '09:00' }
    ]
  });
  
  const [chatInput, setChatInput] = useState('');

  const handleSendChat = () => {
    if (!chatInput.trim()) return;
    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    
    setChatMessages(prev => ({
      ...prev,
      [activeChannel]: [
        ...prev[activeChannel],
        { sender: 'Administrator (You)', text: chatInput, time: timeStr }
      ]
    }));
    setChatInput('');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      
      {/* Page Header */}
      <div className="sharp-card" style={{ margin: 0, padding: '16px 24px' }}>
        <h2 style={{ margin: '0 0 6px 0', fontSize: '1.4rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '-0.02em' }}>
          LOCAL HOST INTERCOM CHAT
        </h2>
        <p style={{ margin: 0, fontSize: '12.5px', color: 'var(--color-text-secondary)' }}>
          Secure localized messaging room running entirely on the localhost edge server using fog networking nodes.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 3fr', gap: '20px' }}>
        
        {/* Left Sidebar: Channels & Node Health */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* Channels Selection */}
          <div className="sharp-card" style={{ margin: 0, padding: '14px' }}>
            <h3 className="sharp-card-title" style={{ fontSize: '11px', color: 'var(--color-text-secondary)', marginBottom: '10px' }}>
              CHANNELS
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              {(['#fog-routing', '#general-ops', '#edge-caching'] as const).map(chan => (
                <button
                  key={chan}
                  onClick={() => setActiveChannel(chan)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    width: '100%',
                    padding: '8px 12px',
                    borderRadius: '6px',
                    border: 'none',
                    backgroundColor: activeChannel === chan ? 'var(--color-surface-secondary)' : 'transparent',
                    color: 'var(--color-text-primary)',
                    cursor: 'pointer',
                    fontSize: '11.5px',
                    fontWeight: activeChannel === chan ? 700 : 500,
                    textAlign: 'left'
                  }}
                >
                  <Hash size={13} color="var(--color-primary-teal)" />
                  {chan.replace('#', '')}
                </button>
              ))}
            </div>
          </div>

          {/* Network Node Health */}
          <div className="sharp-card" style={{ margin: 0, padding: '14px' }}>
            <h3 className="sharp-card-title" style={{ fontSize: '11px', color: 'var(--color-text-secondary)', marginBottom: '10px' }}>
              NODE METRICS
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '11.5px' }}>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Circle size={8} fill="var(--color-primary-teal)" stroke="none" />
                <span>Fog Host: <code>Active</code></span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <ShieldCheck size={14} color="var(--color-primary-teal)" />
                <span>Security: <code>Localhost Only</code></span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Radio size={14} color="var(--color-primary-teal)" />
                <span>Ping latency: <code>&lt; 2ms</code></span>
              </div>

            </div>
          </div>

        </div>

        {/* Right Pane: Chat Interface */}
        <div className="sharp-card" style={{ margin: 0, display: 'flex', flexDirection: 'column', height: '480px' }}>
          
          {/* Active Channel Header */}
          <div style={{ borderBottom: 'var(--border-thin)', paddingBottom: '12px', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Hash size={16} color="var(--color-primary-teal)" />
            <h3 style={{ margin: 0, fontSize: '14px', fontWeight: 800 }}>
              {activeChannel.replace('#', '').toUpperCase()} CHANNEL
            </h3>
            <span className="sharp-badge" style={{ marginLeft: 'auto', backgroundColor: 'rgba(106, 166, 170, 0.1)', color: 'var(--color-primary-teal)' }}>
              Edge Cache Active
            </span>
          </div>

          {/* Messages Log */}
          <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '12px', paddingRight: '8px', marginBottom: '12px' }}>
            {chatMessages[activeChannel].map((msg, idx) => (
              <div 
                key={idx} 
                style={{ 
                  padding: '10px 14px', 
                  backgroundColor: 'var(--color-surface-secondary)', 
                  borderRadius: '8px',
                  border: 'var(--border-thin)',
                  maxWidth: '80%',
                  alignSelf: msg.sender.includes('You') ? 'flex-end' : 'flex-start'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '20px', marginBottom: '4px', fontSize: '10.5px', color: 'var(--color-text-secondary)', fontWeight: 800 }}>
                  <span>{msg.sender}</span>
                  <span>{msg.time}</span>
                </div>
                <p style={{ margin: 0, fontSize: '12px', color: 'var(--color-text-primary)', lineHeight: '1.4' }}>
                  {msg.text}
                </p>
              </div>
            ))}
          </div>

          {/* Chat Form Control */}
          <div style={{ display: 'flex', gap: '10px', borderTop: 'var(--border-thin)', paddingTop: '12px' }}>
            <input
              type="text"
              className="form-control"
              placeholder={`Send message to ${activeChannel}...`}
              value={chatInput}
              onChange={e => setChatInput(e.target.value)}
              style={{ flex: 1, padding: '10px 14px', fontSize: '12px' }}
              onKeyDown={e => { if (e.key === 'Enter') handleSendChat(); }}
            />
            <button className="sharp-btn sharp-btn-primary" style={{ padding: '10px 20px', display: 'flex', alignItems: 'center', gap: '6px' }} onClick={handleSendChat}>
              Send <Send size={12} />
            </button>
          </div>

        </div>

      </div>

    </div>
  );
};
