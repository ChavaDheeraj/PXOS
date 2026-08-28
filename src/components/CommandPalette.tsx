import React, { useState, useEffect } from 'react';
import type { Venture, Project } from '../types';
import { Search, Folder, ArrowRight, X } from 'lucide-react';
import { motion } from 'framer-motion';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  ventures: Venture[];
  projects: Project[];
  onNavigateToView: (view: string, targetId?: string) => void;
  onAddTaskClick: () => void;
  onAddVentureClick: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  onClose,
  ventures,
  projects,
  onNavigateToView,
  onAddTaskClick,
  onAddVentureClick
}) => {
  const [query, setQuery] = useState('');

  // Handle ESC keyboard press to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  // Static options
  const actions = [
    { label: 'Register New Startup Venture', action: () => { onAddVentureClick(); onClose(); }, shortcut: ['V'] },
    { label: 'Create Operational Task', action: () => { onAddTaskClick(); onClose(); }, shortcut: ['T'] },
    { label: 'Open AI Assistant Interface', action: () => { onNavigateToView('ai'); onClose(); }, shortcut: ['A'] },
    { label: 'Switch to Team Calendar Grid', action: () => { onNavigateToView('calendar'); onClose(); }, shortcut: ['C'] },
    { label: 'Review Resources & Skills Matrix', action: () => { onNavigateToView('people'); onClose(); }, shortcut: ['P'] }
  ];

  // Dynamic filter lists
  const filteredVentures = ventures.filter(v => v.name.toLowerCase().includes(query.toLowerCase()));
  const filteredProjects = projects.filter(p => p.name.toLowerCase().includes(query.toLowerCase()));
  const filteredActions = actions.filter(a => a.label.toLowerCase().includes(query.toLowerCase()));

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="overlay-backdrop" 
      onClick={onClose}
    >
      <motion.div 
        initial={{ scale: 0.95, y: -20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.95, y: -20 }}
        transition={{ type: 'spring' as const, duration: 0.3 }}
        className="cmd-dialog" 
        onClick={e => e.stopPropagation()}
      >
        
        {/* Search header */}
        <div className="cmd-search-wrapper">
          <Search size={18} color="var(--color-text-secondary)" />
          <input 
            type="text" 
            className="cmd-search-input" 
            placeholder="Type a command or search ventures..."
            autoFocus
            value={query}
            onChange={e => setQuery(e.target.value)}
          />
          <button 
            className="sharp-btn sharp-btn-danger" 
            style={{ padding: '4px 8px', fontSize: '10.5px' }}
            onClick={onClose}
          >
            <X size={12} />
          </button>
        </div>

        {/* Results Body */}
        <div className="cmd-results-list">
          {/* Actions Section */}
          {filteredActions.length > 0 && (
            <div style={{ marginBottom: '12px' }}>
              <div className="cmd-result-group-title">COMMANDS & QUICK ACTIONS</div>
              {filteredActions.map((act, i) => (
                <div 
                  key={i} 
                  className="cmd-result-item"
                  onClick={act.action}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span>{act.label}</span>
                  </div>
                  <div className="keyboard-shortcut">
                    {act.shortcut.map(s => <span key={s} className="k-btn">{s}</span>)}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Ventures Section */}
          {filteredVentures.length > 0 && (
            <div style={{ marginBottom: '12px' }}>
              <div className="cmd-result-group-title">STARTUP VENTURES</div>
              {filteredVentures.map(v => (
                <div 
                  key={v.id} 
                  className="cmd-result-item"
                  onClick={() => {
                    onNavigateToView('ventures', v.id);
                    onClose();
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <Folder size={13} />
                    <span>Open Workspace: <strong>{v.name}</strong></span>
                  </div>
                  <ArrowRight size={12} />
                </div>
              ))}
            </div>
          )}

          {/* Projects Section */}
          {filteredProjects.length > 0 && (
            <div>
              <div className="cmd-result-group-title">ACTIVE PROJECTS</div>
              {filteredProjects.map(p => (
                <div 
                  key={p.id} 
                  className="cmd-result-item"
                  onClick={() => {
                    onNavigateToView('projects', p.id);
                    onClose();
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <Folder size={13} />
                    <span>Go to Board: <strong>{p.name}</strong></span>
                  </div>
                  <ArrowRight size={12} />
                </div>
              ))}
            </div>
          )}

          {filteredActions.length === 0 && filteredVentures.length === 0 && filteredProjects.length === 0 && (
            <p style={{ textAlign: 'center', color: 'var(--color-text-secondary)', fontSize: '12px', padding: '20px' }}>
              No matches found for "{query}"
            </p>
          )}
        </div>

        {/* Footer info */}
        <div className="cmd-footer">
          <div>
            Press <span className="k-btn">ESC</span> to exit command mode
          </div>
          <div>
            Project X Operating System v0.3
          </div>
        </div>

      </motion.div>
    </motion.div>
  );
};
