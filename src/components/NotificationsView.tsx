import React, { useState } from 'react';
import { Bell, CheckSquare, Filter } from 'lucide-react';

interface SystemNotification {
  id: string;
  title: string;
  description: string;
  priority: 'URGENT' | 'HIGH' | 'MEDIUM' | 'LOW';
  timestamp: string;
  isToday: boolean;
  read: boolean;
}

export const NotificationsView: React.FC = () => {
  const [notifications, setNotifications] = useState<SystemNotification[]>([
    {
      id: 'notif-1',
      title: 'AI CRAWLER: New talent match detected',
      description: 'Lead candidate Vikram Seth matches cofounder requirements (96% suitability score).',
      priority: 'HIGH',
      timestamp: '2 hours ago',
      isToday: true,
      read: false
    },
    {
      id: 'notif-2',
      title: 'Escalation Alert: Veloce health status dropped',
      description: 'Operations overall health dropped below 60%. Triggered automatic sync logs.',
      priority: 'URGENT',
      timestamp: '4 hours ago',
      isToday: true,
      read: false
    },
    {
      id: 'notif-3',
      title: 'System setup completed successfully',
      description: 'Edge databases synced and GNN local training node configured online.',
      priority: 'MEDIUM',
      timestamp: 'Yesterday',
      isToday: false,
      read: true
    }
  ]);

  const handleMarkAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const handleToggleRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: !n.read } : n));
  };

  const todayNotifs = notifications.filter(n => n.isToday);
  const earlierNotifs = notifications.filter(n => !n.isToday);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      
      {/* Page Header */}
      <div className="sharp-card" style={{ margin: 0, padding: '16px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
        <div>
          <h2 style={{ margin: '0 0 6px 0', fontSize: '1.4rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '-0.02em' }}>
            System Notifications
          </h2>
          <p style={{ margin: 0, fontSize: '12.5px', color: 'var(--color-text-secondary)' }}>
            Review critical alerts, team mentions, and AI indexing reports.
          </p>
        </div>

        <button 
          className="sharp-btn"
          onClick={handleMarkAllRead}
          style={{ fontSize: '11px', padding: '6px 12px', display: 'flex', alignItems: 'center', gap: '4px' }}
        >
          <CheckSquare size={13} /> Mark All as Read
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2.2fr 1fr', gap: '20px' }}>
        
        {/* Notifications Group List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* Today Group */}
          <div className="sharp-card" style={{ margin: 0 }}>
            <h3 className="sharp-card-title" style={{ fontSize: '11.5px', marginBottom: '14px', color: 'var(--color-text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Bell size={13} color="var(--color-primary-teal)" /> TODAY
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {todayNotifs.map(n => (
                <div 
                  key={n.id} 
                  style={{ 
                    border: 'var(--border-thin)', 
                    padding: '14px', 
                    borderRadius: '8px', 
                    backgroundColor: n.read ? 'var(--color-white)' : 'rgba(106, 166, 170, 0.03)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px',
                    position: 'relative'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      {!n.read && <span className="badge-dot" style={{ backgroundColor: 'var(--color-primary-teal)', width: '6px', height: '6px' }}></span>}
                      <strong style={{ fontSize: '13px' }}>{n.title}</strong>
                    </div>
                    <span 
                      className="sharp-badge" 
                      style={{ 
                        fontSize: '9px',
                        backgroundColor: n.priority === 'URGENT' ? 'rgba(185,87,87,0.1)' : 'var(--color-surface-secondary)', 
                        color: n.priority === 'URGENT' ? 'var(--color-health-red)' : 'var(--color-text-primary)' 
                      }}
                    >
                      {n.priority}
                    </span>
                  </div>

                  <p style={{ margin: 0, fontSize: '12px', color: 'var(--color-text-secondary)', lineHeight: '1.4' }}>
                    {n.description}
                  </p>

                  <div style={{ borderTop: 'var(--border-light)', paddingTop: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '11px', color: 'var(--color-text-secondary)' }}>
                    <span>Received: {n.timestamp}</span>
                    <span 
                      style={{ color: 'var(--color-primary-teal)', cursor: 'pointer', fontWeight: 700 }}
                      onClick={() => handleToggleRead(n.id)}
                    >
                      {n.read ? 'Mark Unread' : 'Mark Read'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Earlier Group */}
          <div className="sharp-card" style={{ margin: 0 }}>
            <h3 className="sharp-card-title" style={{ fontSize: '11.5px', marginBottom: '14px', color: 'var(--color-text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Bell size={13} /> EARLIER
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {earlierNotifs.map(n => (
                <div 
                  key={n.id} 
                  style={{ 
                    border: 'var(--border-thin)', 
                    padding: '14px', 
                    borderRadius: '8px', 
                    backgroundColor: n.read ? 'var(--color-white)' : 'rgba(106, 166, 170, 0.03)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px',
                    position: 'relative'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      {!n.read && <span className="badge-dot" style={{ backgroundColor: 'var(--color-primary-teal)', width: '6px', height: '6px' }}></span>}
                      <strong style={{ fontSize: '13px' }}>{n.title}</strong>
                    </div>
                  </div>

                  <p style={{ margin: 0, fontSize: '12px', color: 'var(--color-text-secondary)', lineHeight: '1.4' }}>
                    {n.description}
                  </p>

                  <div style={{ borderTop: 'var(--border-light)', paddingTop: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '11px', color: 'var(--color-text-secondary)' }}>
                    <span>Received: {n.timestamp}</span>
                    <span 
                      style={{ color: 'var(--color-primary-teal)', cursor: 'pointer', fontWeight: 700 }}
                      onClick={() => handleToggleRead(n.id)}
                    >
                      {n.read ? 'Mark Unread' : 'Mark Read'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Preferences / filters */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          <div className="sharp-card" style={{ margin: 0 }}>
            <h3 className="sharp-card-title" style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '12px' }}>
              <Filter size={14} /> FILTER CATEGORY
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '12.5px', color: 'var(--color-text-secondary)' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
                <input type="checkbox" defaultChecked style={{ accentColor: 'var(--color-primary-teal)' }} /> All Notifications
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
                <input type="checkbox" style={{ accentColor: 'var(--color-primary-teal)' }} /> AI Crawler Matches
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
                <input type="checkbox" style={{ accentColor: 'var(--color-primary-teal)' }} /> Escalation Alerts
              </label>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
