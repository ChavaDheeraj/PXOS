import React, { useState } from 'react';
import type { Document, Venture, Member, DocumentType } from '../types';
import { FileText } from 'lucide-react';
import { 
  Files, 
  FolderItem, 
  FolderTrigger, 
  FolderContent, 
  FileItem,
  ToggleGroup,
  ToggleGroupItem
} from './AnimateUiComponents';

interface DocumentsViewProps {
  documents: Document[];
  ventures: Venture[];
  members: Member[];
}

const DOCUMENT_TYPES: { key: DocumentType | 'ALL'; label: string }[] = [
  { key: 'ALL', label: 'All Files' },
  { key: 'PRD', label: 'PRDs' },
  { key: 'RESEARCH_REPORT', label: 'Research Reports' },
  { key: 'TECHNICAL_DOC', label: 'Technical Docs' },
  { key: 'MEETING_NOTES', label: 'Meeting Notes' }
];

export const DocumentsView: React.FC<DocumentsViewProps> = ({ documents, ventures, members }) => {
  const [activeFilter, setActiveFilter] = useState<DocumentType | 'ALL'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredDocs = documents.filter(doc => {
    const matchesFilter = activeFilter === 'ALL' || doc.type === activeFilter;
    const matchesSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          doc.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesFilter && matchesSearch;
  });

  return (
    <div>
      <div className="sharp-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', padding: '16px 24px' }}>
        <div>
          <h2 style={{ margin: 0, fontWeight: 800, color: 'var(--color-text-primary)', fontSize: '1.4rem', letterSpacing: '-0.02em' }}>KNOWLEDGE & DOCUMENTS</h2>
          <p style={{ margin: '4px 0 0 0', fontSize: '12.5px', color: 'var(--color-text-secondary)' }}>
            Central repository of venture specifications, reports, PRDs, and structural knowledge bases.
          </p>
        </div>
        <button className="sharp-btn sharp-btn-primary" style={{ gap: '6px' }}>
          Upload Document
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 2.8fr', gap: '24px' }}>
        {/* Composable Files Accordion Tree Explorer */}
        <div className="sharp-card" style={{ margin: 0, padding: '16px' }}>
          <h3 style={{ margin: '0 0 12px 0', fontSize: '11px', fontWeight: 800, color: 'var(--color-text-primary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            Workspace Directory
          </h3>
          
          <Files>
            <FolderItem value="ventures">
              <FolderTrigger>ventures</FolderTrigger>
              <FolderContent>
                {ventures.map(v => (
                  <FolderItem key={v.id} value={v.id}>
                    <FolderTrigger gitStatus="modified">{v.name.toLowerCase()}</FolderTrigger>
                    <FolderContent>
                      {documents.filter(d => d.ventureId === v.id).map(doc => (
                        <FileItem key={doc.id} gitStatus={Number(doc.version) > 1 ? 'modified' : 'untracked'}>
                          {doc.name.toLowerCase()}
                        </FileItem>
                      ))}
                    </FolderContent>
                  </FolderItem>
                ))}
              </FolderContent>
            </FolderItem>
            
            <FolderItem value="templates">
              <FolderTrigger>templates</FolderTrigger>
              <FolderContent>
                <FileItem gitStatus="untracked">nda_agreement_standard.docx</FileItem>
                <FileItem>founder_onboarding_guide.pdf</FileItem>
                <FileItem>prd_reference_template.md</FileItem>
              </FolderContent>
            </FolderItem>
          </Files>
        </div>

        {/* Documents Content Grid */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {/* Filters Bar via ToggleGroup */}
          <div style={{ display: 'flex' }}>
            <ToggleGroup type="single" value={activeFilter} onValueChange={(val) => val && setActiveFilter(val as any)}>
              {DOCUMENT_TYPES.map(type => (
                <ToggleGroupItem key={type.key} value={type.key}>
                  {type.label}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </div>

          {/* Search bar */}
          <div className="search-container">
            <input
              type="text"
              className="search-input"
              placeholder="Search file archive by filename or tag..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Documents Table */}
          <div className="sharp-card" style={{ margin: 0, padding: 0 }}>
            <table className="sharp-table">
              <thead>
                <tr>
                  <th>File Name</th>
                  <th>Type</th>
                  <th>Venture</th>
                  <th>Version</th>
                  <th>Author</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {filteredDocs.length === 0 ? (
                  <tr>
                    <td colSpan={6} style={{ textAlign: 'center', padding: '24px', color: 'var(--color-text-secondary)' }}>
                      No documents found matching the search parameters.
                    </td>
                  </tr>
                ) : (
                  filteredDocs.map(doc => {
                    const venture = ventures.find(v => v.id === doc.ventureId);
                    const owner = members.find(m => m.id === doc.ownerId);
                    return (
                      <tr key={doc.id}>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <FileText size={15} color="var(--color-primary-teal)" />
                            <div>
                              <strong style={{ fontSize: '12px', color: 'var(--color-text-primary)', cursor: 'pointer' }}>
                                {doc.name}
                              </strong>
                              <div style={{ display: 'flex', gap: '4px', marginTop: '4px' }}>
                                {doc.tags.map(t => (
                                  <span key={t} className="sharp-badge" style={{ fontSize: '9px', padding: '0px 4px' }}>
                                    {t}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="mono-text" style={{ fontSize: '11px' }}>{doc.type}</td>
                        <td style={{ fontSize: '11.5px' }}>{venture?.name || 'All Ventures'}</td>
                        <td className="mono-text" style={{ fontSize: '11px' }}>v{doc.version}</td>
                        <td style={{ fontSize: '11.5px' }}>{owner?.name || 'System'}</td>
                        <td className="mono-text" style={{ fontSize: '11px' }}>{doc.date}</td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
