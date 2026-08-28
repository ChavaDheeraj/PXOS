import React, { useState, useEffect, useRef, createContext, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Folder, 
  FileText, 
  Check, 
  Plus, 
  X, 
  Sun, 
  Moon, 
  ChevronRight, 
  Pin, 
  ChevronLeft
} from 'lucide-react';

// ==========================================
// 1. AVATAR GROUP & PRESENCE COMPONENTS
// ==========================================

interface AvatarGroupContextType {
  invertOverlap: boolean;
  translate: string | number;
}
const AvatarGroupContext = createContext<AvatarGroupContextType>({ invertOverlap: true, translate: '-8px' });

export const AvatarGroup: React.FC<React.ComponentProps<'div'> & {
  invertOverlap?: boolean;
  translate?: string | number;
}> = ({ children, invertOverlap = true, translate = '-8px', className, ...props }) => {
  const childArray = React.Children.toArray(children);
  return (
    <AvatarGroupContext.Provider value={{ invertOverlap, translate }}>
      <div 
        className={`flex items-center ${className || ''}`} 
        style={{ display: 'inline-flex', paddingLeft: '8px' }}
        {...props}
      >
        {childArray.map((child, index) => {
          const zIndex = invertOverlap ? childArray.length - index : index;
          const marginLeft = index === 0 ? 0 : translate;
          return (
            <div key={index} style={{ zIndex, marginLeft: marginLeft, position: 'relative' }}>
              {child}
            </div>
          );
        })}
      </div>
    </AvatarGroupContext.Provider>
  );
};

export const Avatar: React.FC<React.ComponentProps<'div'>> = ({ children, className, ...props }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <div 
      className="relative cursor-pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      {...props}
    >
      <motion.div
        animate={{ scale: hovered ? 1.15 : 1, zIndex: hovered ? 99 : 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 17 }}
        className={`w-8 h-8 rounded-full border-2 border-slate-100 dark:border-slate-800 bg-slate-200 dark:bg-slate-700 flex items-center justify-center overflow-hidden ${className || ''}`}
        style={{ width: '32px', height: '32px', borderRadius: '50%' }}
      >
        {children}
      </motion.div>
    </div>
  );
};

export const AvatarImage: React.FC<React.ComponentProps<'img'>> = ({ src, alt, ...props }) => {
  return <img src={src} alt={alt || 'avatar'} className="w-full h-full object-cover" style={{ width: '100%', height: '100%', objectFit: 'cover' }} {...props} />;
};

export const AvatarFallback: React.FC<React.ComponentProps<'span'>> = ({ children, ...props }) => {
  return <span className="text-xs font-bold text-slate-600 dark:text-slate-300" {...props}>{children}</span>;
};

export const AvatarGroupTooltip: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 hidden group-hover:block z-50">
      <div className="bg-slate-900 text-white text-xs px-2 py-1 rounded shadow-lg whitespace-nowrap">
        {children}
      </div>
    </div>
  );
};

export const UserPresenceAvatar: React.FC<{
  src?: string;
  fallback: string;
  online: boolean;
  name: string;
}> = ({ src, fallback, online, name }) => {
  return (
    <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
      <div className="relative" style={{ position: 'relative' }}>
        <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center overflow-hidden" style={{ width: '32px', height: '32px', borderRadius: '50%' }}>
          {src ? <img src={src} alt={name} className="w-full h-full object-cover" /> : <span className="text-xs font-bold">{fallback}</span>}
        </div>
        <span 
          className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-white dark:border-slate-900 ${online ? 'bg-emerald-500' : 'bg-slate-400'}`}
          style={{
            position: 'absolute',
            bottom: 0,
            right: 0,
            width: '10px',
            height: '10px',
            borderRadius: '50%',
            backgroundColor: online ? 'var(--color-health-green)' : 'var(--color-status-gray)',
            border: '2px solid var(--color-surface-secondary)'
          }}
        />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <span className="text-xs font-semibold text-slate-800 dark:text-slate-200" style={{ fontSize: '11px', fontWeight: 700 }}>{name}</span>
        <span className="text-[10px] text-slate-500" style={{ fontSize: '9px', color: 'var(--color-text-secondary)' }}>{online ? 'Online' : 'Offline'}</span>
      </div>
    </div>
  );
};

// ==========================================
// 2. CODE & TYPEWRITER ANIMATION
// ==========================================

export const Code: React.FC<React.ComponentProps<'div'> & { code?: string }> = ({ children, ...props }) => {
  return (
    <div className="border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden bg-slate-950 text-slate-100 font-mono text-xs" style={{ border: 'var(--border-thin)', borderRadius: '12px', overflow: 'hidden', backgroundColor: '#090a10', color: '#f8fafc' }} {...props}>
      {children}
    </div>
  );
};

export const CodeHeader: React.FC<{ icon?: any; filename?: string; copyButton?: boolean }> = ({ icon: Icon, filename = 'config.json', copyButton = true }) => {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div className="flex items-center justify-between px-4 py-2 bg-slate-900 border-b border-slate-800" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 16px', backgroundColor: '#111420', borderBottom: 'var(--border-thin)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '11px', color: 'var(--color-text-secondary)' }}>
        {Icon ? <Icon size={12} /> : <FileText size={12} />}
        <span>{filename}</span>
      </div>
      {copyButton && (
        <button 
          onClick={handleCopy}
          className="text-[10px] bg-slate-800 hover:bg-slate-700 text-slate-300 px-2 py-1 rounded border border-slate-700 transition"
          style={{ padding: '2px 6px', fontSize: '9.5px', background: 'none', border: 'var(--border-thin)', color: 'var(--color-text-secondary)', cursor: 'pointer' }}
        >
          {copied ? 'Copied!' : 'Copy'}
        </button>
      )}
    </div>
  );
};

export const CodeBlock: React.FC<{ lang?: string; code?: string; writing?: boolean; duration?: number }> = ({ code = '', writing = false }) => {
  const [typedText, setTypedText] = useState('');
  useEffect(() => {
    if (!writing) {
      setTypedText(code);
      return;
    }
    let i = 0;
    const interval = setInterval(() => {
      setTypedText(code.slice(0, i));
      i += 3;
      if (i > code.length) {
        clearInterval(interval);
      }
    }, 20);
    return () => clearInterval(interval);
  }, [code, writing]);

  return (
    <pre className="p-4 overflow-x-auto text-[11px] leading-relaxed" style={{ padding: '16px', margin: 0, overflowX: 'auto', whiteSpace: 'pre-wrap' }}>
      <code>{typedText}</code>
    </pre>
  );
};

export const CodeTabs: React.FC<{ codes: Record<string, string> }> = ({ codes }) => {
  const keys = Object.keys(codes);
  const [activeKey, setActiveKey] = useState(keys[0] || '');
  return (
    <Code>
      <div className="flex border-b border-slate-800 bg-slate-900" style={{ display: 'flex', backgroundColor: '#111420', borderBottom: 'var(--border-thin)' }}>
        {keys.map(key => (
          <button
            key={key}
            type="button"
            onClick={() => setActiveKey(key)}
            className={`px-4 py-2 text-xs font-semibold border-r border-slate-800 transition ${activeKey === key ? 'text-indigo-400 bg-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'}`}
            style={{
              padding: '8px 16px',
              background: activeKey === key ? 'var(--color-bg-light)' : 'transparent',
              color: activeKey === key ? 'var(--color-primary-teal)' : 'var(--color-text-secondary)',
              border: 'none',
              borderRight: 'var(--border-thin)',
              cursor: 'pointer',
              fontWeight: 700
            }}
          >
            {key}
          </button>
        ))}
      </div>
      <CodeBlock lang={activeKey} code={codes[activeKey] || ''} writing={false} />
    </Code>
  );
};

// ==========================================
// 3. WHEELS & COUNTERS (GitHub Stars Wheel removed per request)
// ==========================================

// ==========================================
// 4. DIALOG & ALERTS MODALS (COMPOSABLE)
// ==========================================

interface DialogContextType {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}
const DialogContext = createContext<DialogContextType>({ isOpen: false, setIsOpen: () => {} });

export const Dialog: React.FC<{ defaultOpen?: boolean; open?: boolean; onOpenChange?: (open: boolean) => void; children: React.ReactNode }> = ({ defaultOpen = false, open, onOpenChange, children }) => {
  const [localOpen, setLocalOpen] = useState(defaultOpen);
  const isOpen = open !== undefined ? open : localOpen;
  const setIsOpen = onOpenChange !== undefined ? onOpenChange : setLocalOpen;
  return (
    <DialogContext.Provider value={{ isOpen, setIsOpen }}>
      {children}
    </DialogContext.Provider>
  );
};

export const DialogTrigger: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { setIsOpen } = useContext(DialogContext);
  return (
    <div onClick={() => setIsOpen(true)} style={{ display: 'inline-block', cursor: 'pointer' }}>
      {children}
    </div>
  );
};

export const DialogClose: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { setIsOpen } = useContext(DialogContext);
  return (
    <div onClick={() => setIsOpen(false)} style={{ display: 'inline-block', cursor: 'pointer' }}>
      {children}
    </div>
  );
};

export const DialogContent: React.FC<{ showCloseButton?: boolean; children: React.ReactNode }> = ({ showCloseButton = true, children }) => {
  const { isOpen, setIsOpen } = useContext(DialogContext);
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="overlay-backdrop"
          onClick={() => setIsOpen(false)}
        >
          <motion.div
            initial={{ scale: 0.94, y: 15 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.94, y: 15 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="cmd-dialog"
            onClick={e => e.stopPropagation()}
            style={{ width: '420px', padding: '24px', position: 'relative' }}
          >
            {showCloseButton && (
              <button 
                type="button"
                className="icon-button"
                style={{ position: 'absolute', top: '16px', right: '16px' }}
                onClick={() => setIsOpen(false)}
              >
                <X size={14} />
              </button>
            )}
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export const DialogHeader: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <div style={{ marginBottom: '16px' }}>{children}</div>;
};

export const DialogTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <h3 className="sharp-card-title" style={{ fontSize: '13px', margin: 0 }}>{children}</h3>;
};

export const DialogDescription: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <p style={{ margin: '6px 0 0 0', fontSize: '11.5px', color: 'var(--color-text-secondary)' }}>{children}</p>;
};

export const DialogFooter: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '20px' }}>{children}</div>;
};

// Composable Alert Dialog
export const AlertDialog = Dialog;
export const AlertDialogTrigger = DialogTrigger;
export const AlertDialogCancel = DialogClose;
export const AlertDialogHeader = DialogHeader;
export const AlertDialogTitle = DialogTitle;
export const AlertDialogDescription = DialogDescription;
export const AlertDialogFooter = DialogFooter;

export const AlertDialogContent: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <DialogContent showCloseButton={false}>{children}</DialogContent>;
};

export const AlertDialogAction: React.FC<{ onClick?: () => void; children: React.ReactNode }> = ({ onClick, children }) => {
  const { setIsOpen } = useContext(DialogContext);
  return (
    <button
      type="button"
      className="sharp-btn sharp-btn-primary"
      onClick={() => {
        if (onClick) onClick();
        setIsOpen(false);
      }}
    >
      {children}
    </button>
  );
};

// ==========================================
// 5. SHEETS DRAWERS (COMPOSABLE)
// ==========================================

export const Sheet = Dialog;
export const SheetTrigger = DialogTrigger;
export const SheetClose = DialogClose;
export const SheetHeader = DialogHeader;
export const SheetTitle = DialogTitle;
export const SheetDescription = DialogDescription;
export const SheetFooter = DialogFooter;

export const SheetContent: React.FC<{ side?: 'left' | 'right'; children: React.ReactNode }> = ({ side = 'right', children }) => {
  const { isOpen, setIsOpen } = useContext(DialogContext);
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="overlay-backdrop"
          onClick={() => setIsOpen(false)}
        >
          <motion.div
            initial={{ x: side === 'right' ? '100%' : '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: side === 'right' ? '100%' : '-100%' }}
            transition={{ type: 'spring', stiffness: 280, damping: 28 }}
            onClick={e => e.stopPropagation()}
            style={{
              position: 'fixed',
              top: 0,
              bottom: 0,
              right: side === 'right' ? 0 : 'auto',
              left: side === 'left' ? 0 : 'auto',
              width: '400px',
              backgroundColor: 'var(--color-surface-secondary)',
              borderLeft: side === 'right' ? 'var(--border-thin)' : 'none',
              borderRight: side === 'left' ? 'var(--border-thin)' : 'none',
              padding: '24px',
              display: 'flex',
              flexDirection: 'column',
              boxShadow: 'var(--shadow-lg)',
              zIndex: 1100
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '14px' }}>
              <button 
                type="button"
                className="sharp-btn sharp-btn-danger" 
                style={{ padding: '4px 8px', fontSize: '10px' }}
                onClick={() => setIsOpen(false)}
              >
                <X size={12} />
              </button>
            </div>
            <div style={{ flex: 1, overflowY: 'auto' }}>
              {children}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// ==========================================
// 6. TABS WITH MOTION LAYOUT
// ==========================================

interface TabsContextType {
  value: string;
  onValueChange: (v: string) => void;
}
const TabsContext = createContext<TabsContextType>({ value: '', onValueChange: () => {} });

export const Tabs: React.FC<{ defaultValue: string; value?: string; onValueChange?: (v: string) => void; children: React.ReactNode }> = ({ defaultValue, value, onValueChange, children }) => {
  const [localVal, setLocalVal] = useState(defaultValue);
  const val = value !== undefined ? value : localVal;
  const setVal = onValueChange !== undefined ? onValueChange : setLocalVal;
  return (
    <TabsContext.Provider value={{ value: val, onValueChange: setVal }}>
      <div style={{ width: '100%' }}>{children}</div>
    </TabsContext.Provider>
  );
};

export const TabsList: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="tabs-header" style={{ margin: '0 0 16px 0', border: 'var(--border-thin)', display: 'flex', gap: '4px' }}>
      {children}
    </div>
  );
};

export const TabsTrigger: React.FC<{ value: string; children: React.ReactNode }> = ({ value, children }) => {
  const ctx = useContext(TabsContext);
  const isActive = ctx.value === value;
  return (
    <button
      onClick={() => ctx.onValueChange(value)}
      className="tab-btn"
      type="button"
      style={{
        position: 'relative',
        background: 'none',
        border: 'none',
        color: isActive ? 'var(--color-text-primary)' : 'var(--color-text-secondary)',
        fontWeight: isActive ? 700 : 500,
        zIndex: 2,
        cursor: 'pointer'
      }}
    >
      {isActive && (
        <motion.div 
          layoutId="active-tab-indicator"
          className="absolute inset-0 bg-white rounded-md shadow-sm"
          style={{
            position: 'absolute',
            top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: 'var(--color-surface-secondary)',
            borderRadius: '6px',
            zIndex: -1,
            boxShadow: 'var(--shadow-sm)'
          }}
          transition={{ type: 'spring', stiffness: 350, damping: 25 }}
        />
      )}
      {children}
    </button>
  );
};

export const TabsContents: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <div style={{ position: 'relative' }}>{children}</div>;
};

export const TabsContent: React.FC<{ value: string; children: React.ReactNode }> = ({ value, children }) => {
  const ctx = useContext(TabsContext);
  return ctx.value === value ? (
    <motion.div
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.15 }}
    >
      {children}
    </motion.div>
  ) : null;
};

// ==========================================
// 7. TOGGLES & CONTROLS (SWITCH, RADIO, CHECKBOX)
// ==========================================

export const Switch: React.FC<{ checked: boolean; onChange: (v: boolean) => void }> = ({ checked, onChange }) => {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      style={{
        width: '36px',
        height: '20px',
        borderRadius: '24px',
        backgroundColor: checked ? 'var(--color-primary-teal)' : 'var(--color-accent-warm)',
        border: 'var(--border-thin)',
        cursor: 'pointer',
        padding: '2px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: checked ? 'flex-end' : 'flex-start',
        outline: 'none'
      }}
    >
      <motion.div 
        layout
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        style={{
          width: '14px',
          height: '14px',
          borderRadius: '50%',
          backgroundColor: checked ? '#ffffff' : 'var(--color-status-gray)'
        }}
      />
    </button>
  );
};

export const Checkbox: React.FC<{ checked: boolean; onChange: (v: boolean) => void }> = ({ checked, onChange }) => {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      style={{
        width: '16px',
        height: '16px',
        borderRadius: '4px',
        border: checked ? '1.5px solid var(--color-primary-teal)' : '1.5px solid var(--color-text-secondary)',
        backgroundColor: checked ? 'var(--color-primary-teal)' : 'transparent',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        outline: 'none',
        padding: 0
      }}
    >
      <AnimatePresence>
        {checked && (
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.5, opacity: 0 }}
            transition={{ duration: 0.1 }}
          >
            <Check size={11} color="#ffffff" style={{ strokeWidth: 3 }} />
          </motion.div>
        )}
      </AnimatePresence>
    </button>
  );
};

export const RadioGroup: React.FC<{ value: string; onChange: (v: string) => void; children: React.ReactNode }> = ({ value, onChange, children }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      {React.Children.map(children, child => {
        if (React.isValidElement(child)) {
          const item = child as React.ReactElement<any>;
          return React.cloneElement(item, {
            active: value === item.props.value,
            onClick: () => onChange(item.props.value)
          });
        }
        return child;
      })}
    </div>
  );
};

export const RadioGroupItem: React.FC<{ value: string; active?: boolean; onClick?: () => void; children: React.ReactNode }> = ({ active, onClick, children }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className="sharp-card"
      style={{
        margin: 0,
        padding: '10px 14px',
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        cursor: 'pointer',
        width: '100%',
        textAlign: 'left',
        borderColor: active ? 'var(--color-primary-teal)' : 'var(--color-border-light)'
      }}
    >
      <div 
        style={{
          width: '14px',
          height: '14px',
          borderRadius: '50%',
          border: '1.5px solid var(--color-text-secondary)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        {active && (
          <motion.div 
            layoutId="active-radio-dot"
            style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              backgroundColor: 'var(--color-primary-teal)'
            }}
          />
        )}
      </div>
      <span style={{ fontSize: '11.5px', fontWeight: 600 }}>{children}</span>
    </button>
  );
};

export const Toggle: React.FC<{ pressed: boolean; onChange: (v: boolean) => void; children: React.ReactNode }> = ({ pressed, onChange, children }) => {
  return (
    <button
      type="button"
      onClick={() => onChange(!pressed)}
      className="sharp-btn"
      style={{
        padding: '6px 12px',
        fontSize: '11px',
        borderColor: pressed ? 'var(--color-primary-teal)' : 'var(--color-border-light)',
        backgroundColor: pressed ? 'rgba(99, 102, 241, 0.05)' : 'transparent'
      }}
    >
      {children}
    </button>
  );
};

// Composable Toggle Group
interface ToggleGroupContextType {
  value: string | string[];
  onChange: (value: any) => void;
  type: 'single' | 'multiple';
}
const ToggleGroupContext = createContext<ToggleGroupContextType>({ value: '', onChange: () => {}, type: 'single' });

export const ToggleGroup: React.FC<{ type: 'single' | 'multiple'; value?: any; defaultValue?: any; onValueChange?: (val: any) => void; children: React.ReactNode }> = ({ type = 'single', value, defaultValue, onValueChange, children }) => {
  const [localVal, setLocalVal] = useState(defaultValue);
  const val = value !== undefined ? value : localVal;
  const setVal = onValueChange !== undefined ? onValueChange : setLocalVal;
  const handleToggle = (itemVal: string) => {
    if (type === 'single') {
      setVal(val === itemVal ? '' : itemVal);
    } else {
      const arr = Array.isArray(val) ? val : [];
      setVal(arr.includes(itemVal) ? arr.filter(v => v !== itemVal) : [...arr, itemVal]);
    }
  };
  return (
    <ToggleGroupContext.Provider value={{ value: val, onChange: handleToggle, type }}>
      <div style={{ display: 'inline-flex', gap: '4px', border: 'var(--border-thin)', padding: '2px', borderRadius: '8px', backgroundColor: 'var(--color-bg-light)' }}>
        {children}
      </div>
    </ToggleGroupContext.Provider>
  );
};

export const ToggleGroupItem: React.FC<{ value: string; children: React.ReactNode }> = ({ value, children }) => {
  const { value: groupVal, onChange } = useContext(ToggleGroupContext);
  const isActive = Array.isArray(groupVal) ? groupVal.includes(value) : groupVal === value;
  return (
    <button
      type="button"
      onClick={() => onChange(value)}
      style={{
        padding: '5px 12px',
        fontSize: '10px',
        border: 'none',
        backgroundColor: isActive ? '#000000' : 'transparent',
        color: isActive ? '#ffffff' : '#000000',
        fontWeight: isActive ? 700 : 500,
        boxShadow: 'none',
        cursor: 'pointer',
        fontFamily: 'inherit',
        textTransform: 'uppercase',
        letterSpacing: '0.04em',
        transition: 'all 0.15s ease'
      }}
    >
      {children}
    </button>
  );
};

// ==========================================
// 8. SIDEBAR LAYOUT PRIMITIVES
// ==========================================

export const SidebarProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <div className="app-container" style={{ display: 'flex', width: '100vw', height: '100vh', overflow: 'hidden' }}>{children}</div>;
};

export const Sidebar: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <aside className="sidebar">{children}</aside>;
};

export const SidebarHeader: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <div className="sidebar-header">{children}</div>;
};

export const SidebarContent: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <div className="sidebar-menu">{children}</div>;
};

export const SidebarGroup: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <div style={{ display: 'flex', flexDirection: 'column' }}>{children}</div>;
};

export const SidebarGroupLabel: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <div className="sidebar-group-title">{children}</div>;
};

export const SidebarMenu: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <div style={{ display: 'flex', flexDirection: 'column' }}>{children}</div>;
};

export const SidebarMenuItem: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <div style={{ position: 'relative' }}>{children}</div>;
};

export const SidebarMenuButton: React.FC<{ active?: boolean; onClick?: () => void; children: React.ReactNode }> = ({ active, onClick, children }) => {
  return (
    <a 
      onClick={onClick} 
      className={`sidebar-item ${active ? 'active' : ''}`}
      style={{ zIndex: 2, cursor: 'pointer' }}
    >
      {active && (
        <motion.div 
          layoutId="sidebar-active-pill" 
          className="sidebar-active-pill" 
          transition={{ type: 'spring', stiffness: 350, damping: 30 }} 
        />
      )}
      {children}
    </a>
  );
};

export const SidebarFooter: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <div className="sidebar-footer">{children}</div>;
};

export const SidebarRail: React.FC = () => null;
export const SidebarInset: React.FC<{ children: React.ReactNode }> = ({ children }) => <div className="main-wrapper">{children}</div>;
export const SidebarTrigger: React.FC = () => null;

// ==========================================
// 9. RADIX DIALOG DROPDOWNS & HOVER PREVIEWS
// ==========================================

export const DropdownMenu: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    window.addEventListener('mousedown', handleOutsideClick);
    return () => window.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  return (
    <div ref={ref} style={{ position: 'relative', display: 'inline-block' }}>
      {React.Children.map(children, child => {
        if (React.isValidElement(child)) {
          // @ts-ignore
          if (child.type === DropdownMenuTrigger) {
            return React.cloneElement(child as React.ReactElement<any>, {
              onClick: () => setIsOpen(!isOpen)
            });
          }
          // @ts-ignore
          if (child.type === DropdownMenuContent) {
            return isOpen ? React.cloneElement(child as React.ReactElement<any>, { onClose: () => setIsOpen(false) }) : null;
          }
        }
        return child;
      })}
    </div>
  );
};

export const DropdownMenuTrigger: React.FC<{ onClick?: () => void; children: React.ReactNode }> = ({ onClick, children }) => {
  return <div onClick={onClick} style={{ display: 'inline-block', cursor: 'pointer' }}>{children}</div>;
};

export const DropdownMenuContent: React.FC<{ onClose?: () => void; children: React.ReactNode }> = ({ onClose, children }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 6, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 6, scale: 0.97 }}
      transition={{ duration: 0.15 }}
      style={{
        position: 'absolute',
        top: '100%',
        right: 0,
        marginTop: '6px',
        backgroundColor: 'var(--color-surface-secondary)',
        border: 'var(--border-thin)',
        borderRadius: '10px',
        boxShadow: 'var(--shadow-md)',
        minWidth: '160px',
        padding: '6px',
        zIndex: 950
      }}
      onClick={onClose}
    >
      {children}
    </motion.div>
  );
};

export const DropdownMenuItem: React.FC<{ onClick?: () => void; children: React.ReactNode }> = ({ onClick, children }) => {
  return (
    <div
      onClick={onClick}
      style={{
        padding: '6px 12px',
        borderRadius: '6px',
        fontSize: '11.5px',
        fontWeight: 600,
        color: 'var(--color-text-primary)',
        cursor: 'pointer'
      }}
      className="hover:bg-slate-100 dark:hover:bg-slate-800"
    >
      {children}
    </div>
  );
};

export const DropdownMenuLabel: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <div style={{ padding: '4px 12px', fontSize: '9.5px', fontWeight: 800, textTransform: 'uppercase', color: 'var(--color-text-secondary)', letterSpacing: '0.04em' }}>{children}</div>;
};

export const DropdownMenuSeparator: React.FC = () => {
  return <div style={{ height: '1px', backgroundColor: 'var(--color-border-light)', margin: '4px 0' }} />;
};

export const DropdownMenuGroup: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <div style={{ display: 'flex', flexDirection: 'column' }}>{children}</div>;
};

export const DropdownMenuShortcut: React.FC<{ children: React.ReactNode }> = ({ children }) => <span className="mono-text" style={{ fontSize: '9px', opacity: 0.7, marginLeft: 'auto' }}>{children}</span>;

// Aliases as aliases
export const DropdownMenuSub: React.FC<{ children: React.ReactNode }> = ({ children }) => <div>{children}</div>;
export const DropdownMenuSubTrigger: React.FC<{ children: React.ReactNode }> = ({ children }) => <div>{children}</div>;
export const DropdownMenuSubContent: React.FC<{ children: React.ReactNode }> = ({ children }) => <div>{children}</div>;
export const DropdownMenuCheckboxItem = DropdownMenuItem;
export const DropdownMenuRadioGroup = DropdownMenuGroup;
export const DropdownMenuRadioItem = DropdownMenuItem;

// Base UI Menu aliases
export const Menu = DropdownMenu;
export const MenuTrigger = DropdownMenuTrigger;
export const MenuPanel = DropdownMenuContent;
export const MenuGroup = DropdownMenuGroup;
export const MenuGroupLabel = DropdownMenuLabel;
export const MenuSeparator = DropdownMenuSeparator;
export const MenuItem = DropdownMenuItem;
export const MenuShortcut = DropdownMenuShortcut;
export const MenuArrow: React.FC = () => null;
export const MenuSubmenu = DropdownMenuSub;
export const MenuSubmenuTrigger = DropdownMenuSubTrigger;
export const MenuSubmenuPanel = DropdownMenuSubContent;
export const MenuCheckboxItem = DropdownMenuItem;
export const MenuRadioGroup = DropdownMenuGroup;
export const MenuRadioItem = DropdownMenuItem;

// Composable Preview Link Card
export const PreviewLinkCard: React.FC<{ href: string; children: React.ReactNode }> = ({ children }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <div 
      style={{ position: 'relative', display: 'inline-block' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {React.Children.map(children, child => {
        if (React.isValidElement(child)) {
          // @ts-ignore
          if (child.type === PreviewLinkCardContent) {
            return hovered ? child : null;
          }
        }
        return child;
      })}
    </div>
  );
};

export const PreviewLinkCardTrigger: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <span style={{ textDecoration: 'underline', color: 'var(--color-primary-teal)', cursor: 'pointer', fontWeight: 700 }}>{children}</span>;
};

export const PreviewLinkCardContent: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: 10 }}
      style={{
        position: 'absolute',
        bottom: '100%',
        left: '50%',
        transform: 'translateX(-50%)',
        marginBottom: '8px',
        backgroundColor: 'var(--color-surface-secondary)',
        border: 'var(--border-thin)',
        borderRadius: '10px',
        padding: '6px',
        boxShadow: 'var(--shadow-lg)',
        zIndex: 990,
        width: '160px'
      }}
    >
      {children}
    </motion.div>
  );
};

export const PreviewLinkCardImage: React.FC<{ alt: string; src?: string }> = ({ alt, src }) => {
  return (
    <div style={{ width: '100%', height: '80px', borderRadius: '6px', overflow: 'hidden', backgroundColor: 'var(--color-accent-warm)' }}>
      {src ? (
        <img src={src} alt={alt} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      ) : (
        <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '9px', color: 'var(--color-text-secondary)' }}>
          [PITCH SLIDE PREVIEW]
        </div>
      )}
    </div>
  );
};

// ==========================================
// 10. COMPOSABLE PROGRESS
// ==========================================

interface ProgressContextType {
  value: number;
}
const ProgressContext = createContext<ProgressContextType>({ value: 0 });

export const Progress: React.FC<{ value?: number; defaultValue?: number; label?: string; children?: React.ReactNode }> = ({ value = 0, label, children }) => {
  if (children) {
    return (
      <ProgressContext.Provider value={{ value }}>
        <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {children}
        </div>
      </ProgressContext.Provider>
    );
  }
  // Fallback direct props usage
  return (
    <div style={{ width: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', fontWeight: 700, marginBottom: '4px', color: 'var(--color-text-primary)' }}>
        <span>{label}</span>
        <span className="mono-text" style={{ color: 'var(--color-primary-teal)' }}>{value}%</span>
      </div>
      <div className="linear-progress-bar">
        <motion.div 
          className="linear-progress-fill" 
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ type: 'spring', stiffness: 80, damping: 20 }}
        />
      </div>
    </div>
  );
};

export const ProgressLabel: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--color-text-primary)' }}>{children}</span>;
};

export const ProgressValue: React.FC = () => {
  const { value } = useContext(ProgressContext);
  return <span className="mono-text" style={{ fontSize: '11px', fontWeight: 700, color: 'var(--color-primary-teal)' }}>{value}%</span>;
};

export const ProgressTrack: React.FC = () => {
  const { value } = useContext(ProgressContext);
  return (
    <div className="linear-progress-bar" style={{ marginTop: '2px' }}>
      <motion.div 
        className="linear-progress-fill" 
        initial={{ width: 0 }}
        animate={{ width: `${value}%` }}
        transition={{ type: 'spring', stiffness: 80, damping: 20 }}
      />
    </div>
  );
};

// ==========================================
// 11. THEME SWITCHER & MANAGEMENT BAR
// ==========================================

export const ThemeTogglerButton: React.FC<{ theme?: 'light' | 'dark'; onToggle?: () => void }> = ({ theme = 'dark', onToggle }) => {
  const [localTheme, setLocalTheme] = useState<'light' | 'dark'>(theme);
  const handleToggle = () => {
    if (onToggle) {
      onToggle();
    } else {
      setLocalTheme(prev => prev === 'light' ? 'dark' : 'light');
    }
  };
  const activeTheme = onToggle ? theme : localTheme;
  return (
    <motion.button
      type="button"
      onClick={handleToggle}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="icon-button"
      style={{ overflow: 'hidden' }}
    >
      <motion.div
        key={activeTheme}
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: -20, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
      >
        {activeTheme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
      </motion.div>
    </motion.button>
  );
};

export const ManagementBar: React.FC<{
  query: string;
  onQueryChange: (v: string) => void;
  currentPage: number;
  totalPages: number;
  onPageChange: (p: number) => void;
  onActionClick: () => void;
  actionLabel: string;
}> = ({ query, onQueryChange, currentPage, totalPages, onPageChange, onActionClick, actionLabel }) => {
  return (
    <div 
      className="sharp-card" 
      style={{ 
        margin: 0, 
        padding: '12px 18px', 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '12px'
      }}
    >
      <div className="search-container" style={{ maxWidth: '280px' }}>
        <input 
          type="text" 
          className="search-input" 
          value={query}
          onChange={e => onQueryChange(e.target.value)}
          placeholder="Filter pipeline items..."
        />
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button 
            type="button"
            className="sharp-btn" 
            style={{ padding: '4px 8px' }} 
            disabled={currentPage <= 1}
            onClick={() => onPageChange(currentPage - 1)}
          >
            <ChevronLeft size={12} />
          </button>
          <span style={{ fontSize: '11px', fontWeight: 700 }}>Page {currentPage} of {totalPages}</span>
          <button 
            type="button"
            className="sharp-btn" 
            style={{ padding: '4px 8px' }} 
            disabled={currentPage >= totalPages}
            onClick={() => onPageChange(currentPage + 1)}
          >
            <ChevronRight size={12} />
          </button>
        </div>

        <button type="button" className="sharp-btn sharp-btn-primary" onClick={onActionClick}>
          {actionLabel}
        </button>
      </div>
    </div>
  );
};

// ==========================================
// 12. FLOATING STACKED ALERTS (NOTIFICATION LIST)
// ==========================================

export const NotificationList: React.FC<{
  notifications?: { id: string; title: string; description: string; priority: string }[];
  onMarkRead?: (id: string) => void;
}> = ({ notifications, onMarkRead }) => {
  const [expanded, setExpanded] = useState(false);
  const defaultNotifs = [
    { id: 'notif-1', title: 'Setup Completed: Veloce Onboarding', description: 'Automated legal agreements setup complete.', priority: 'NORMAL' },
    { id: 'notif-2', title: 'Overdue Milestones: Aura Health PRD', description: 'Review required from Arjun Mehta.', priority: 'URGENT' }
  ];
  const list = notifications || defaultNotifs;
  const activeNotifs = list.slice(0, 3);
  return (
    <div 
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
      style={{ 
        position: 'relative', 
        width: '100%', 
        height: expanded ? '195px' : '65px', 
        transition: 'height 0.3s cubic-bezier(0.16, 1, 0.3, 1)' 
      }}
    >
      <AnimatePresence>
        {activeNotifs.map((notif, index) => {
          const yOffset = expanded ? index * 62 : index * 6;
          const scaleOffset = expanded ? 1 : 1 - index * 0.04;
          const opacityVal = expanded ? 1 : 1 - index * 0.2;
          return (
            <motion.div
              key={notif.id}
              layout
              animate={{ 
                y: yOffset, 
                scale: scaleOffset, 
                opacity: opacityVal,
                zIndex: 50 - index
              }}
              transition={{ type: 'spring', stiffness: 350, damping: 28 }}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                backgroundColor: 'var(--color-surface-secondary)',
                border: 'var(--border-thin)',
                borderRadius: '10px',
                padding: '10px 14px',
                boxShadow: 'var(--shadow-sm)',
                borderLeft: notif.priority === 'URGENT' ? '3px solid var(--color-health-red)' : '3px solid var(--color-health-yellow)',
                cursor: 'pointer'
              }}
              onClick={() => onMarkRead && onMarkRead(notif.id)}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <strong style={{ fontSize: '11.5px', color: 'var(--color-text-primary)' }}>{notif.title}</strong>
                <span className="mono-text" style={{ fontSize: '9px', color: 'var(--color-text-secondary)' }}>{notif.id}</span>
              </div>
              <p style={{ margin: '4px 0 0 0', fontSize: '10.5px', color: 'var(--color-text-secondary)', lineHeight: '1.3' }}>{notif.description}</p>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
};

// ==========================================
// 13. PIN LIST LAYOUT TRANSITIONS
// ==========================================

export const PinList: React.FC<{
  items: { id: string; name: string; info: string; pinned: boolean }[];
  onTogglePin: (id: string) => void;
}> = ({ items, onTogglePin }) => {
  const pinnedItems = items.filter(i => i.pinned);
  const unpinnedItems = items.filter(i => !i.pinned);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {pinnedItems.length > 0 && (
        <div>
          <div style={{ fontSize: '9.5px', fontWeight: 800, textTransform: 'uppercase', color: 'var(--color-text-secondary)', marginBottom: '8px', letterSpacing: '0.04em', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Pin size={11} style={{ transform: 'rotate(45deg)' }} /> PINNED ACTIVE WORKSPACES
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '12px' }}>
            {pinnedItems.map(item => (
              <motion.div
                key={item.id}
                layoutId={`pin-item-${item.id}`}
                className="sharp-card"
                style={{ margin: 0, padding: '12px 14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
              >
                <div>
                  <strong style={{ fontSize: '12px', color: 'var(--color-text-primary)' }}>{item.name}</strong>
                  <div style={{ fontSize: '10.5px', color: 'var(--color-text-secondary)', marginTop: '2px' }}>{item.info}</div>
                </div>
                <button 
                  type="button"
                  className="icon-button" 
                  style={{ border: 'none', padding: '4px' }}
                  onClick={() => onTogglePin(item.id)}
                >
                  <Pin size={12} style={{ color: 'var(--color-primary-teal)', transform: 'rotate(45deg)' }} />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      <div>
        <div style={{ fontSize: '9.5px', fontWeight: 800, textTransform: 'uppercase', color: 'var(--color-text-secondary)', marginBottom: '8px', letterSpacing: '0.04em' }}>
          ALL ACTIVE PIPELINES
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '12px' }}>
          {unpinnedItems.map(item => (
            <motion.div
              key={item.id}
              layoutId={`pin-item-${item.id}`}
              className="sharp-card"
              style={{ margin: 0, padding: '12px 14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
            >
              <div>
                <strong style={{ fontSize: '12px', color: 'var(--color-text-primary)' }}>{item.name}</strong>
                <div style={{ fontSize: '10.5px', color: 'var(--color-text-secondary)', marginTop: '2px' }}>{item.info}</div>
              </div>
              <button 
                type="button"
                className="icon-button" 
                style={{ border: 'none', padding: '4px' }}
                onClick={() => onTogglePin(item.id)}
              >
                <Pin size={12} style={{ color: 'var(--color-status-gray)' }} />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 14. PLAYFUL TODOLIST WITH WAVY STRIKETHROUGH
// ==========================================

export const PlayfulTodolist: React.FC<{
  tasks?: { id: string; title: string; completed: boolean }[];
  onToggleTask?: (id: string) => void;
  onAddTask?: (title: string) => void;
}> = ({ tasks, onToggleTask, onAddTask }) => {
  const [newTitle, setNewTitle] = useState('');
  const [localTasks, setLocalTasks] = useState([
    { id: 't-1', title: 'Audit startup incorporation registry documents', completed: true },
    { id: 't-2', title: 'Verify founder equity allocations configuration', completed: false }
  ]);
  const activeTasks = tasks || localTasks;
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    if (onAddTask) {
      onAddTask(newTitle.trim());
    } else {
      setLocalTasks(prev => [...prev, { id: `t-${Date.now()}`, title: newTitle.trim(), completed: false }]);
    }
    setNewTitle('');
  };
  const handleToggle = (id: string) => {
    if (onToggleTask) {
      onToggleTask(id);
    } else {
      setLocalTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
    }
  };
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '8px' }}>
        <input 
          type="text" 
          className="form-control" 
          value={newTitle}
          onChange={e => setNewTitle(e.target.value)}
          placeholder="Log new checkpoint..."
          style={{ flex: 1, padding: '6px 10px', fontSize: '11.5px' }}
        />
        <button type="submit" className="sharp-btn sharp-btn-primary" style={{ padding: '6px 12px' }}>
          Add
        </button>
      </form>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {activeTasks.map(task => (
          <div 
            key={task.id} 
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '10px', 
              padding: '8px 12px', 
              border: 'var(--border-thin)', 
              borderRadius: '8px',
              backgroundColor: 'var(--color-surface-secondary)'
            }}
          >
            <Checkbox checked={task.completed} onChange={() => handleToggle(task.id)} />
            
            <div style={{ position: 'relative', flex: 1 }}>
              <span 
                style={{ 
                  fontSize: '12px', 
                  fontWeight: 600,
                  color: task.completed ? 'var(--color-text-secondary)' : 'var(--color-text-primary)'
                }}
              >
                {task.title}
              </span>
              
              <div style={{ position: 'absolute', left: 0, right: 0, top: '50%', height: '10px', pointerEvents: 'none', marginTop: '-5px' }}>
                <svg width="100%" height="100%" preserveAspectRatio="none">
                  <motion.path
                    d="M 0 5 Q 15 1, 30 5 T 60 5 T 90 5 T 120 5 T 150 5 T 200 5 T 300 5"
                    fill="none"
                    stroke="var(--color-primary-teal)"
                    strokeWidth="1.8"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: task.completed ? 1 : 0 }}
                    transition={{ duration: 0.35, ease: 'easeInOut' }}
                  />
                </svg>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ==========================================
// 15. RADIAL INTRO & RADIAL NAV ORBIT
// ==========================================

export const RadialIntro: React.FC<{
  orbitItems?: { id: string; name: string }[];
}> = ({ orbitItems }) => {
  const items = orbitItems || [
    { id: '1', name: 'VELOCE' },
    { id: '2', name: 'AURA' },
    { id: '3', name: 'MEDISYNC' }
  ];
  return (
    <div style={{ position: 'relative', width: '220px', height: '220px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--color-primary-teal)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ffffff', fontWeight: 800 }}>PX</div>
      {items.map((item, idx) => {
        const angle = (idx * (360 / items.length)) * (Math.PI / 180);
        const r = 85;
        const x = Math.cos(angle) * r;
        const y = Math.sin(angle) * r;
        return (
          <motion.div
            key={item.id}
            initial={{ scale: 0, x: 0, y: 0 }}
            animate={{ scale: 1, x, y }}
            transition={{ type: 'spring', stiffness: 200, damping: 18, delay: idx * 0.1 }}
            style={{
              position: 'absolute',
              width: '42px',
              height: '42px',
              borderRadius: '50%',
              border: 'var(--border-thin)',
              backgroundColor: 'var(--color-surface-secondary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '9px',
              fontWeight: 800,
              boxShadow: 'var(--shadow-sm)'
            }}
          >
            {item.name.slice(0, 3).toUpperCase()}
          </motion.div>
        );
      })}
    </div>
  );
};

export const RadialNav: React.FC<{
  items: { id: string; label: string; icon: any; action: () => void }[];
}> = ({ items }) => {
  const [isOpen, setIsOpen] = useState(false);
  const size = 130;
  return (
    <div style={{ position: 'fixed', bottom: '24px', right: '24px', zIndex: 999 }}>
      <motion.button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="sharp-btn sharp-btn-primary"
        style={{
          width: '46px',
          height: '46px',
          borderRadius: '50%',
          boxShadow: 'var(--shadow-lg)',
          zIndex: 100,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <motion.div animate={{ rotate: isOpen ? 135 : 0 }} transition={{ duration: 0.2 }}>
          <Plus size={20} />
        </motion.div>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <div style={{ position: 'absolute', top: '23px', left: '23px' }}>
            {items.map((item, idx) => {
              const angle = (idx * (360 / items.length)) * (Math.PI / 180);
              const x = Math.cos(angle) * size;
              const y = Math.sin(angle) * size;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
                  animate={{ opacity: 1, scale: 1, x, y }}
                  exit={{ opacity: 0, scale: 0, x: 0, y: 0 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 22, delay: idx * 0.03 }}
                  onClick={() => {
                    item.action();
                    setIsOpen(false);
                  }}
                  className="sharp-btn"
                  title={item.label}
                  style={{
                    position: 'absolute',
                    width: '38px',
                    height: '38px',
                    borderRadius: '50%',
                    padding: 0,
                    margin: '-19px 0 0 -19px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: 'var(--color-surface-secondary)',
                    border: 'var(--border-thin)',
                    boxShadow: 'var(--shadow-md)'
                  }}
                >
                  <item.icon size={15} />
                </motion.button>
              );
            })}
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

// ==========================================
// 16. ACCORDION FILES TREE (FILES)
// ==========================================

export const Files: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', paddingLeft: '8px' }}>{children}</div>;
};

export const FolderItem: React.FC<{ value: string; children: React.ReactNode }> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      {React.Children.map(children, child => {
        if (React.isValidElement(child)) {
          // @ts-ignore
          if (child.type === FolderTrigger) {
            return React.cloneElement(child as React.ReactElement<any>, {
              isOpen,
              onClick: () => setIsOpen(!isOpen)
            });
          }
          // @ts-ignore
          if (child.type === FolderContent) {
            return isOpen ? child : null;
          }
        }
        return child;
      })}
    </div>
  );
};

export const FolderTrigger: React.FC<{ isOpen?: boolean; onClick?: () => void; children: React.ReactNode; gitStatus?: string }> = ({ isOpen, onClick, children, gitStatus }) => {
  return (
    <div 
      onClick={onClick}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        padding: '6px 8px',
        borderRadius: '6px',
        cursor: 'pointer',
        fontSize: '11.5px',
        fontWeight: 600,
        color: 'var(--color-text-primary)'
      }}
      className="hover:bg-slate-100 dark:hover:bg-slate-800"
    >
      <ChevronRight size={12} style={{ transform: isOpen ? 'rotate(90deg)' : 'none', transition: 'transform 0.15s' }} />
      <Folder size={14} color="var(--color-primary-teal)" />
      <span style={{ flex: 1 }}>{children}</span>
      {gitStatus && (
        <span className="mono-text" style={{ fontSize: '8px', padding: '1px 4px', borderRadius: '4px', backgroundColor: gitStatus === 'modified' ? 'rgba(245, 158, 11, 0.1)' : 'rgba(16, 185, 129, 0.1)', color: gitStatus === 'modified' ? 'var(--color-health-yellow)' : 'var(--color-health-green)' }}>
          {gitStatus.slice(0, 3)}
        </span>
      )}
    </div>
  );
};

export const FolderContent: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <motion.div 
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: 'auto', opacity: 1 }}
      style={{ paddingLeft: '16px', borderLeft: '1px solid var(--color-border-light)', marginLeft: '14px', overflow: 'hidden' }}
    >
      {children}
    </motion.div>
  );
};

export const SubFiles: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginTop: '4px' }}>{children}</div>;
};

export const FileItem: React.FC<{ children: React.ReactNode; gitStatus?: string }> = ({ children, gitStatus }) => {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        padding: '5px 8px',
        borderRadius: '6px',
        fontSize: '11.5px',
        color: 'var(--color-text-secondary)'
      }}
    >
      <FileText size={13} />
      <span style={{ flex: 1 }}>{children}</span>
      {gitStatus && (
        <span 
          className="mono-text"
          style={{ 
            fontSize: '8px', 
            padding: '1px 4px', 
            borderRadius: '4px',
            backgroundColor: gitStatus === 'modified' ? 'rgba(245, 158, 11, 0.1)' : 'rgba(16, 185, 129, 0.1)',
            color: gitStatus === 'modified' ? 'var(--color-health-yellow)' : 'var(--color-health-green)'
          }}
        >
          {gitStatus}
        </span>
      )}
    </div>
  );
};
