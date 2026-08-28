import React, { useState } from 'react';
import type { Opportunity, Member } from '../types';
import { 
  ArrowRight, 
  ChevronDown
} from 'lucide-react';
import { motion } from 'framer-motion';
import { 
  ManagementBar, 
  AvatarGroup, 
  Avatar, 
  AvatarFallback, 
  PreviewLinkCard, 
  PreviewLinkCardTrigger, 
  PreviewLinkCardContent, 
  PreviewLinkCardImage, 
  Sheet, 
  SheetContent,
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DropdownMenu, 
  DropdownMenuTrigger, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator,
  ToggleGroup,
  ToggleGroupItem,
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction,
  Checkbox,
  RadioGroup,
  RadioGroupItem
} from './AnimateUiComponents';

interface CrmViewProps {
  opportunities: Opportunity[];
  members: Member[];
  onUpdateOpportunityStage: (oppId: string, stage: any) => void;
  onOnboardVenture: (opp: Opportunity) => void;
}

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.05 }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 300, damping: 25 } }
};

export const CrmView: React.FC<CrmViewProps> = ({
  opportunities,
  members,
  onUpdateOpportunityStage,
  onOnboardVenture
}) => {
  const [activeTab, setActiveTab] = useState<'all' | 'pipeline'>('pipeline');
  const [filterOwner, setFilterOwner] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDeals, setSelectedDeals] = useState<string[]>([]);
  
  const handleToggleDeal = (id: string) => {
    setSelectedDeals(prev => 
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };
  
  // Modals state
  const [selectedOppSheet, setSelectedOppSheet] = useState<Opportunity | null>(null);
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  // Form fields
  const [newOppName, setNewOppName] = useState('');
  const [newOppContact, setNewOppContact] = useState('');
  const [newOppValue, setNewOppValue] = useState('');
  const [newOppIndustry, setNewOppIndustry] = useState('');
  const [newOppInterest, setNewOppInterest] = useState('');

  const STAGES = [
    'LEAD',
    'DISCOVERY',
    'EVALUATION',
    'PROPOSAL',
    'NEGOTIATION',
    'ACCEPTED'
  ] as const;

  const handleCreateOpportunity = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newOppName || !newOppContact) return;
    
    alert('Opportunity registered successfully!');
    setNewOppName('');
    setNewOppContact('');
    setNewOppValue('');
    setNewOppIndustry('');
    setNewOppInterest('');
    setIsCreateOpen(false);
  };

  const getOwnerName = (ownerId: string) => {
    return members.find(m => m.id === ownerId)?.name || 'Unassigned';
  };

  const [sortBy, setSortBy] = useState<'valuation' | 'probability' | 'none'>('none');

  const rawFilteredOpps = opportunities.filter(opp => {
    if (filterOwner !== 'all' && opp.ownerId !== filterOwner) return false;
    if (searchQuery.trim() !== '') {
      const matchOrg = opp.organization.toLowerCase().includes(searchQuery.toLowerCase());
      const matchInd = opp.industry.toLowerCase().includes(searchQuery.toLowerCase());
      return matchOrg || matchInd;
    }
    return true;
  });

  const filteredOpps = [...rawFilteredOpps].sort((a, b) => {
    if (sortBy === 'valuation') return b.value - a.value;
    if (sortBy === 'probability') return b.probability - a.probability;
    return 0;
  });

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}
    >
      
      {/* Header Panel */}
      <div className="sharp-card" style={{ margin: 0, padding: '16px 24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h2 style={{ margin: '0 0 6px 0', fontSize: '1.25rem', fontWeight: 800, letterSpacing: '-0.02em' }}>
              CRM OPPORTUNITY PIPELINE
            </h2>
            <p style={{ margin: 0, fontSize: '12.5px', color: 'var(--color-text-secondary)' }}>
              Evaluate incoming startup profiles, coordinate partnerships, and trigger automated onboarding.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <DropdownMenu>
              <DropdownMenuTrigger>
                <button className="sharp-btn" style={{ fontSize: '11px' }}>
                  Sort: {sortBy === 'none' ? 'Default' : sortBy === 'valuation' ? 'Valuation' : 'Probability'} <ChevronDown size={12} style={{ marginLeft: '4px' }} />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuLabel>Sort Opportunities</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <div style={{ padding: '8px', minWidth: '150px' }}>
                  <RadioGroup value={sortBy} onChange={(val) => setSortBy(val as any)}>
                    <RadioGroupItem value="none">Default</RadioGroupItem>
                    <RadioGroupItem value="valuation">Valuation</RadioGroupItem>
                    <RadioGroupItem value="probability">Probability</RadioGroupItem>
                  </RadioGroup>
                </div>
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger>
                <button className="sharp-btn" style={{ fontSize: '11px' }}>
                  Leader: {filterOwner === 'all' ? 'All Leaders' : getOwnerName(filterOwner).split(' ')[0]} <ChevronDown size={12} style={{ marginLeft: '4px' }} />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuLabel>Filter Leader</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => setFilterOwner('all')}>All Leaders</DropdownMenuItem>
                {members.map(m => (
                  <DropdownMenuItem key={m.id} onClick={() => setFilterOwner(m.id)}>{m.name}</DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Toggle group triggers for pipeline or list layout */}
            <ToggleGroup type="single" value={activeTab} onValueChange={(val) => val && setActiveTab(val as any)}>
              <ToggleGroupItem value="pipeline">Pipeline Board</ToggleGroupItem>
              <ToggleGroupItem value="all">All Opportunities ({filteredOpps.length})</ToggleGroupItem>
            </ToggleGroup>
          </div>
        </div>
      </div>

      {/* Management bar */}
      <ManagementBar 
        query={searchQuery}
        onQueryChange={setSearchQuery}
        currentPage={1}
        totalPages={1}
        onPageChange={() => {}}
        onActionClick={() => setIsCreateOpen(true)}
        actionLabel="+ New Opportunity"
      />

      {/* Main Opportunity Section */}
      <div>
        {activeTab === 'pipeline' ? (
          /* Kanban Columns Board */
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '12px' }}>
            {STAGES.map(stage => {
              const stageOpps = filteredOpps.filter(o => o.stage === stage);
              return (
                <div 
                  key={stage} 
                  style={{ 
                    backgroundColor: 'var(--color-bg-light)', 
                    border: 'var(--border-thin)',
                    padding: '12px 10px',
                    borderRadius: '12px',
                    minHeight: '450px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px'
                  }}
                >
                  <div style={{ borderBottom: 'var(--border-thin)', paddingBottom: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '11px', fontWeight: 800, color: 'var(--color-text-primary)' }}>
                      {stage}
                    </span>
                    <span className="mono-text" style={{ fontSize: '10px', backgroundColor: 'var(--color-surface-secondary)', padding: '1px 5px', border: 'var(--border-thin)', borderRadius: '4px' }}>
                      {stageOpps.length}
                    </span>
                  </div>

                  <motion.div 
                    variants={containerVariants}
                    initial="hidden"
                    animate="show"
                    style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: 1, overflowY: 'auto' }}
                  >
                    {stageOpps.map(opp => (
                      <motion.div 
                        variants={cardVariants}
                        key={opp.id} 
                        style={{ 
                          backgroundColor: 'var(--color-surface-secondary)', 
                          border: 'var(--border-thin)', 
                          padding: '12px',
                          borderRadius: '10px',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '6px',
                          boxShadow: 'var(--shadow-sm)',
                          cursor: 'pointer'
                        }}
                        onClick={() => setSelectedOppSheet(opp)}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                          <PreviewLinkCard href="#">
                            <PreviewLinkCardTrigger>
                              <span style={{ fontWeight: 700, fontSize: '12.5px', lineHeight: '1.2', color: 'var(--color-text-primary)' }}>{opp.organization}</span>
                            </PreviewLinkCardTrigger>
                            <PreviewLinkCardContent>
                              <PreviewLinkCardImage alt={opp.organization} />
                              <div style={{ fontSize: '10.5px', marginTop: '6px', fontWeight: 600, color: 'var(--color-text-primary)' }}>
                                {opp.type} &bull; {opp.industry}
                              </div>
                            </PreviewLinkCardContent>
                          </PreviewLinkCard>
                        </div>

                        <div style={{ fontSize: '11px', color: 'var(--color-text-secondary)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span>{opp.industry}</span>
                          <AvatarGroup>
                            <Avatar>
                              <AvatarFallback>{opp.contactName.slice(0, 2).toUpperCase()}</AvatarFallback>
                            </Avatar>
                          </AvatarGroup>
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '11px', borderTop: 'var(--border-thin)', paddingTop: '6px', marginTop: '4px' }}>
                          <span style={{ fontWeight: 600 }}>₹{(opp.value / 100000).toFixed(1)}L</span>
                          <span className="mono-text" style={{ color: 'var(--color-primary-teal)', fontWeight: 700 }}>{opp.probability}%</span>
                        </div>
                      </motion.div>
                    ))}
                  </motion.div>
                </div>
              );
            })}
          </div>
        ) : (
          /* List View Table */
          <div className="sharp-card" style={{ margin: 0 }}>
            <table className="sharp-table">
              <thead>
                <tr>
                  <th style={{ width: '40px', textAlign: 'center' }}>SELECT</th>
                  <th>ORGANIZATION</th>
                  <th>CONTACT</th>
                  <th>VALUATION INTENT</th>
                  <th>INDUSTRY</th>
                  <th>STAGE</th>
                  <th>PROBABILITY</th>
                  <th>OWNER</th>
                  <th>ACTIONS</th>
                </tr>
              </thead>
              <tbody>
                {filteredOpps.map(opp => (
                  <tr key={opp.id} style={{ cursor: 'pointer' }} onClick={() => setSelectedOppSheet(opp)}>
                    <td style={{ textAlign: 'center' }} onClick={(e) => e.stopPropagation()}>
                      <Checkbox 
                        checked={selectedDeals.includes(opp.id)}
                        onChange={() => handleToggleDeal(opp.id)}
                      />
                    </td>
                    <td style={{ fontWeight: 700 }}>
                      <div style={{ display: 'flex', flexDirection: 'column' }} onClick={(e) => e.stopPropagation()}>
                        <PreviewLinkCard href="#">
                          <PreviewLinkCardTrigger>
                            <span style={{ color: 'var(--color-text-primary)', cursor: 'pointer' }}>{opp.organization}</span>
                          </PreviewLinkCardTrigger>
                          <PreviewLinkCardContent>
                            <PreviewLinkCardImage alt={opp.organization} />
                            <div style={{ fontSize: '10.5px', marginTop: '6px', fontWeight: 600, color: 'var(--color-text-primary)' }}>
                              {opp.type} &bull; {opp.industry}
                            </div>
                          </PreviewLinkCardContent>
                        </PreviewLinkCard>
                        <span style={{ fontSize: '11px', color: 'var(--color-text-secondary)', fontWeight: 400, marginTop: '2px' }}>{opp.type}</span>
                      </div>
                    </td>
                    <td>{opp.contactName}</td>
                    <td className="mono-text" style={{ fontWeight: 600 }}>
                      ₹{opp.value.toLocaleString('en-IN')}
                    </td>
                    <td>{opp.industry}</td>
                    <td>
                      <span className={`sharp-badge ${opp.stage === 'ACCEPTED' ? 'sharp-badge-success' : 'sharp-badge-primary'}`}>
                        {opp.stage}
                      </span>
                    </td>
                    <td className="mono-text">{opp.probability}%</td>
                    <td>{getOwnerName(opp.ownerId)}</td>
                    <td>
                      {opp.stage === 'ACCEPTED' ? (
                        <button 
                          className="sharp-btn sharp-btn-primary"
                          style={{ padding: '4px 8px', fontSize: '11px' }}
                          onClick={(e) => {
                            e.stopPropagation();
                            onOnboardVenture(opp);
                          }}
                        >
                          Onboard Venture
                        </button>
                      ) : (
                        <div style={{ display: 'flex', gap: '4px' }}>
                          <button 
                            className="sharp-btn"
                            style={{ padding: '4px 6px', fontSize: '11px' }}
                            onClick={(e) => {
                              e.stopPropagation();
                              const idx = STAGES.indexOf(opp.stage as any);
                              if (idx < STAGES.length - 1) {
                                onUpdateOpportunityStage(opp.id, STAGES[idx + 1]);
                              }
                            }}
                          >
                            Advance
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Sheets Drawer for Opportunity Details */}
      <Sheet open={selectedOppSheet !== null} onOpenChange={(open) => !open && setSelectedOppSheet(null)}>
        <SheetContent>
          {selectedOppSheet && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <span className="sharp-badge sharp-badge-primary" style={{ marginBottom: '8px' }}>Pipeline Lead Details</span>
                <h3 style={{ margin: '6px 0 0 0', fontSize: '1.4rem', fontWeight: 800 }}>{selectedOppSheet.organization}</h3>
                <span style={{ fontSize: '11px', color: 'var(--color-text-secondary)' }}>Type: {selectedOppSheet.type}</span>
              </div>

              <div style={{ borderTop: 'var(--border-thin)', paddingTop: '12px' }}>
                <div style={{ fontSize: '11px', color: 'var(--color-text-secondary)', marginBottom: '4px' }}>PRIMARY FOUNDER</div>
                <strong style={{ fontSize: '12px' }}>{selectedOppSheet.contactName}</strong>
              </div>

              <div>
                <div style={{ fontSize: '11px', color: 'var(--color-text-secondary)', marginBottom: '4px' }}>VALUATION TARGET</div>
                <strong style={{ fontSize: '13px', fontFamily: 'var(--font-mono)' }}>₹{selectedOppSheet.value.toLocaleString('en-IN')}</strong>
              </div>

              <div>
                <div style={{ fontSize: '11px', color: 'var(--color-text-secondary)', marginBottom: '4px' }}>PITCH INTENT</div>
                <p style={{ margin: 0, fontSize: '12px', lineHeight: '1.5', color: 'var(--color-text-secondary)' }}>
                  {selectedOppSheet.interest || 'No detailed pitch uploaded. Ready for Discovery schedule call.'}
                </p>
              </div>

              <div style={{ borderTop: 'var(--border-thin)', paddingTop: '16px', marginTop: '10px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {selectedOppSheet.stage !== 'ACCEPTED' ? (
                  <button 
                    type="button"
                    className="sharp-btn sharp-btn-primary" 
                    style={{ width: '100%', justifyContent: 'center' }}
                    onClick={() => {
                      const idx = STAGES.indexOf(selectedOppSheet.stage as any);
                      if (idx < STAGES.length - 1) {
                        onUpdateOpportunityStage(selectedOppSheet.id, STAGES[idx + 1]);
                        setSelectedOppSheet(null);
                      }
                    }}
                  >
                    Advance Stage (to {STAGES[STAGES.indexOf(selectedOppSheet.stage as any) + 1]}) <ArrowRight size={12} style={{ marginLeft: '4px' }} />
                  </button>
                ) : (
                  /* Composable AlertDialog Trigger overlay */
                  <AlertDialog>
                    <AlertDialogTrigger>
                      <button className="sharp-btn sharp-btn-primary" style={{ width: '100%', fontWeight: 800, justifyContent: 'center' }}>
                        TRIGGER AUTO ONBOARDING
                      </button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Onboard {selectedOppSheet.organization}?</AlertDialogTitle>
                        <AlertDialogDescription>
                          This will automatically initialize checklists, generate PRDs templates, and setup task boards.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={() => {
                          onOnboardVenture(selectedOppSheet);
                          setSelectedOppSheet(null);
                        }}>
                          Confirm Onboard
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                )}
              </div>
            </div>
          )}
        </SheetContent>
      </Sheet>

      {/* Dialog for Adding Opportunity */}
      <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create Opportunity</DialogTitle>
            <DialogDescription>Manually add a startup to the CRM tracking pipeline board.</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleCreateOpportunity} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div className="form-group">
              <label className="form-label">Organization Name</label>
              <input 
                type="text" 
                className="form-control" 
                value={newOppName}
                onChange={e => setNewOppName(e.target.value)}
                placeholder="e.g. HealthSense Inc" 
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Contact Founder</label>
              <input 
                type="text" 
                className="form-control" 
                value={newOppContact}
                onChange={e => setNewOppContact(e.target.value)}
                placeholder="e.g. John Doe"
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Valuation Target (₹)</label>
              <input 
                type="number" 
                className="form-control" 
                value={newOppValue}
                onChange={e => setNewOppValue(e.target.value)}
                placeholder="e.g. 1500000"
              />
            </div>
            <div className="form-group">
              <label className="form-label">Industry</label>
              <input 
                type="text" 
                className="form-control" 
                value={newOppIndustry}
                onChange={e => setNewOppIndustry(e.target.value)}
                placeholder="e.g. CleanTech"
              />
            </div>
            <div className="form-group">
              <label className="form-label">Interest Pitch</label>
              <textarea 
                className="form-control" 
                value={newOppInterest}
                onChange={e => setNewOppInterest(e.target.value)}
                placeholder="Pitch summary..."
                style={{ minHeight: '60px', resize: 'vertical' }}
              />
            </div>
            <button type="submit" className="sharp-btn sharp-btn-primary" style={{ width: '100%', marginTop: '8px' }}>
              Register Opportunity
            </button>
          </form>
        </DialogContent>
      </Dialog>

    </motion.div>
  );
};
