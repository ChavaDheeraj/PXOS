import React from 'react';
import type { Notification, Venture } from '../types';
import { AlertOctagon, AlertTriangle, Bell, Info } from 'lucide-react';
import { motion } from 'framer-motion';

interface NotificationPaneProps {
  notifications: Notification[];
  ventures: Venture[];
  isOpen: boolean;
  onClose: () => void;
  onMarkAsRead: (id: string) => void;
  onMarkAllAsRead: () => void;
  onNavigateToView: (view: string, targetId?: string) => void;
}

export const NotificationPane: React.FC<NotificationPaneProps> = ({
  notifications,
  ventures,
  onClose,
  onMarkAsRead,
  onMarkAllAsRead,
  onNavigateToView
}) => {
  const unreadCount = notifications.filter(n => !n.read).length;

  const handleNotificationClick = (n: Notification) => {
    onMarkAsRead(n.id);
    onClose();
    if (n.taskId) {
      onNavigateToView('projects'); // Go to task boards
    } else if (n.ventureId) {
      onNavigateToView('ventures', n.ventureId); // Go to venture workspace
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: -10, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -10, scale: 0.98 }}
      transition={{ duration: 0.15, ease: 'easeOut' }}
      className="sharp-card" 
      style={{ 
        position: 'absolute', 
        top: '60px', 
        right: '24px', 
        width: '360px', 
        zIndex: 500, 
        margin: 0, 
        padding: '16px',
        backgroundColor: 'var(--color-surface-secondary)',
        border: 'var(--border-thin)',
        boxShadow: 'var(--shadow-lg)',
        borderRadius: '12px'
      }}
    >
      <div 
        style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          borderBottom: 'var(--border-thin)', 
          paddingBottom: '10px',
          marginBottom: '12px'
        }}
      >
        <span style={{ fontWeight: 800, fontSize: '11px', color: 'var(--color-text-primary)', display: 'flex', alignItems: 'center', gap: '6px', letterSpacing: '0.04em' }}>
          <Bell size={13} /> ALERTS & NOTIFICATIONS ({unreadCount})
        </span>
        {unreadCount > 0 && (
          <button 
            style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '10.5px', textDecoration: 'underline', color: 'var(--color-primary-teal)', fontWeight: 700 }}
            onClick={onMarkAllAsRead}
          >
            Mark All Read
          </button>
        )}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '300px', overflowY: 'auto' }}>
        {notifications.length === 0 ? (
          <p style={{ textAlign: 'center', color: 'var(--color-text-secondary)', fontSize: '11px', padding: '16px 0' }}>
            No recent alerts. Operating normally.
          </p>
        ) : (
          notifications.map(notif => {
            const venture = ventures.find(v => v.id === notif.ventureId);
            return (
              <div 
                key={notif.id}
                style={{ 
                  padding: '10px 12px', 
                  border: 'var(--border-thin)',
                  borderRadius: '8px',
                  backgroundColor: notif.read ? 'var(--color-bg-light)' : 'var(--color-surface-secondary)',
                  display: 'flex',
                  gap: '10px',
                  alignItems: 'flex-start',
                  cursor: 'pointer',
                  borderLeft: notif.read ? 'var(--border-thin)' : 
                    notif.priority === 'URGENT' ? '3px solid var(--color-health-red)' : '3px solid var(--color-health-yellow)'
                }}
                onClick={() => handleNotificationClick(notif)}
              >
                <div style={{ marginTop: '2px' }}>
                  {notif.priority === 'URGENT' ? (
                    <AlertOctagon size={13} color="var(--color-health-red)" />
                  ) : notif.priority === 'IMPORTANT' ? (
                    <AlertTriangle size={13} color="var(--color-health-yellow)" />
                  ) : (
                    <Info size={13} color="var(--color-primary-teal)" />
                  )}
                </div>

                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span className="mono-text" style={{ fontSize: '10px', fontWeight: 700, color: 'var(--color-text-secondary)' }}>
                      {venture ? `[${venture.name}]` : 'SYSTEM'}
                    </span>
                    {!notif.read && (
                      <span className="badge-dot" style={{ position: 'static', display: 'inline-block' }} />
                    )}
                  </div>
                  <h4 style={{ margin: '4px 0 2px 0', fontSize: '12px', fontWeight: 700, color: 'var(--color-text-primary)' }}>{notif.title}</h4>
                  <p style={{ margin: 0, fontSize: '11px', color: 'var(--color-text-secondary)', lineHeight: '1.3' }}>
                    {notif.description}
                  </p>
                </div>
              </div>
            );
          })
        )}
      </div>

      <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
        <button 
          className="sharp-btn" 
          style={{ flex: 1, padding: '6px', fontSize: '11.5px' }}
          onClick={() => {
            onNavigateToView('notifications_page');
            onClose();
          }}
        >
          View All Alerts
        </button>
        <button 
          className="sharp-btn sharp-btn-primary" 
          style={{ flex: 1, padding: '6px', fontSize: '11.5px' }}
          onClick={onClose}
        >
          Close Drawer
        </button>
      </div>
    </motion.div>
  );
};
