import React, { useState } from 'react';
import { 
  User, 
  MapPin, 
  Mail, 
  Cpu, 
  CheckSquare, 
  Clock 
} from 'lucide-react';
import { 
  Progress, 
  ProgressTrack, 
  Tabs, 
  TabsList, 
  TabsTrigger, 
  TabsContents, 
  TabsContent,
  Files,
  FolderItem,
  FolderTrigger,
  FolderContent,
  FileItem
} from './AnimateUiComponents';

interface MyProfileViewProps {
  userPresence: 'Online' | 'Away' | 'Busy' | 'Offline';
  setUserPresence: (presence: 'Online' | 'Away' | 'Busy' | 'Offline') => void;
}

export const MyProfileView: React.FC<MyProfileViewProps> = ({ userPresence, setUserPresence }) => {
  const [bio, setBio] = useState('Lead GNN Architect & Studio Product Manager. Focused on local-first SLM workflows and graph match recommender algorithms.');
  const [skills, setSkills] = useState('React, TypeScript, PyTorch, PyG (GNNs), Local Weight Fine-Tuning');

  const myTasks = [
    { id: 'task-1', title: 'Optimize GNN relation weights alpha values', status: 'IN PROGRESS', deadline: 'Sep 02' },
    { id: 'task-2', title: 'Verify pre-seed startup compliance logs', status: 'BACKLOG', deadline: 'Sep 05' }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      
      {/* Identity Banner */}
      <div className="sharp-card" style={{ margin: 0, padding: '24px', position: 'relative' }}>
        <div style={{ display: 'flex', gap: '20px', alignItems: 'center', flexWrap: 'wrap' }}>
          
          {/* Avatar and Presence Indicator */}
          <div style={{ position: 'relative' }}>
            <div style={{ width: '64px', height: '64px', borderRadius: '50%', backgroundColor: 'var(--color-primary-teal)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', fontWeight: 800 }}>
              AM
            </div>
            <span 
              className="badge-dot" 
              style={{ 
                position: 'absolute', 
                bottom: '2px', 
                right: '2px', 
                width: '12px', 
                height: '12px', 
                border: '2px solid var(--color-surface-secondary)',
                backgroundColor: userPresence === 'Online' 
                  ? 'var(--color-primary-teal)' 
                  : userPresence === 'Away' 
                    ? 'var(--color-health-yellow)' 
                    : userPresence === 'Busy' 
                      ? 'var(--color-health-red)' 
                      : 'var(--color-text-secondary)'
              }}
            ></span>
          </div>

          <div style={{ flex: 1, minWidth: '200px' }}>
            <h2 style={{ margin: '0 0 4px 0', fontSize: '1.5rem', fontWeight: 800 }}>Arjun Mehta</h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', fontSize: '12px', color: 'var(--color-text-secondary)' }}>
              <strong>Studio PM Lead</strong>
              <span>&bull;</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '2px' }}><MapPin size={12} /> Bangalore Edge Node</span>
              <span>&bull;</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '2px' }}><Mail size={12} /> arjun@projectx.net</span>
            </div>
          </div>

          {/* Availability Changer */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <label style={{ fontSize: '9px', fontWeight: 800, color: 'var(--color-text-secondary)', textTransform: 'uppercase' }}>
              Availability Status
            </label>
            <select 
              className="form-control"
              value={userPresence}
              onChange={e => setUserPresence(e.target.value as any)}
              style={{ fontSize: '11.5px', padding: '4px 8px', height: '28px', minWidth: '100px' }}
            >
              <option value="Online">Online</option>
              <option value="Away">Away</option>
              <option value="Busy">Busy</option>
              <option value="Offline">Offline</option>
            </select>
          </div>

        </div>
      </div>

      {/* Tabs implementation */}
      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="work">My Work</TabsTrigger>
          <TabsTrigger value="teams">Teams</TabsTrigger>
          <TabsTrigger value="projects">Projects</TabsTrigger>
          <TabsTrigger value="activity">Activity</TabsTrigger>
          <TabsTrigger value="files">Files</TabsTrigger>
        </TabsList>

        <TabsContents>
          
          <TabsContent value="overview">
            <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1.1fr', gap: '20px', marginTop: '10px' }}>
              
              {/* Left Column: Bio & Professional Info */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div className="sharp-card" style={{ margin: 0 }}>
                  <h3 className="sharp-card-title" style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '14px' }}>
                    <User size={14} /> Professional Workspace
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <label style={{ fontSize: '10px', fontWeight: 800, color: 'var(--color-text-secondary)' }}>BIOGRAPHY</label>
                      <textarea 
                        className="form-control" 
                        rows={2} 
                        value={bio} 
                        onChange={e => setBio(e.target.value)} 
                        style={{ fontSize: '12px', padding: '8px' }}
                      />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <label style={{ fontSize: '10px', fontWeight: 800, color: 'var(--color-text-secondary)' }}>EXPERTISE & SKILLS</label>
                      <input 
                        type="text" 
                        className="form-control" 
                        value={skills} 
                        onChange={e => setSkills(e.target.value)} 
                        style={{ fontSize: '12px', padding: '8px' }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: AI preferences */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div className="sharp-card" style={{ margin: 0 }}>
                  <h3 className="sharp-card-title" style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '12px' }}>
                    <Cpu size={14} /> Personal AI Preferences
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '12px', color: 'var(--color-text-secondary)' }}>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                        <span>Copilot Inference Depth</span>
                        <strong>Deep Context</strong>
                      </div>
                      <Progress value={85}>
                        <ProgressTrack />
                      </Progress>
                    </div>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                        <span>Local RAG Ingestion</span>
                        <strong>Fully Synced</strong>
                      </div>
                      <Progress value={100}>
                        <ProgressTrack />
                      </Progress>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </TabsContent>

          <TabsContent value="work">
            <div className="sharp-card" style={{ margin: 0, marginTop: '10px' }}>
              <h3 className="sharp-card-title" style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '12px' }}>
                <CheckSquare size={14} /> My Assigned Tasks
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {myTasks.map(t => (
                  <div key={t.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 12px', border: 'var(--border-thin)', borderRadius: '6px', backgroundColor: 'var(--color-white)' }}>
                    <div>
                      <div style={{ fontSize: '12px', fontWeight: 700 }}>{t.title}</div>
                      <div style={{ fontSize: '10px', color: 'var(--color-text-secondary)' }}>Deadline: {t.deadline}</div>
                    </div>
                    <span className="sharp-badge" style={{ fontSize: '9px', backgroundColor: 'var(--color-surface-secondary)', color: 'var(--color-text-primary)' }}>
                      {t.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="teams">
            <div className="sharp-card" style={{ margin: 0, marginTop: '10px', fontSize: '12.5px' }}>
              <h3 className="sharp-card-title" style={{ marginBottom: '10px' }}>Assigned Teams</h3>
              <div>&bull; <strong>Alpha Core Devs</strong> &mdash; Lead GNN Architect</div>
              <div style={{ marginTop: '6px' }}>&bull; <strong>UI/UX Branding Studio</strong> &mdash; PM Advisory</div>
            </div>
          </TabsContent>

          <TabsContent value="projects">
            <div className="sharp-card" style={{ margin: 0, marginTop: '10px', fontSize: '12.5px' }}>
              <h3 className="sharp-card-title" style={{ marginBottom: '10px' }}>Active Projects</h3>
              <div>&bull; <strong>PROJECT X</strong> &mdash; System architecture integrations</div>
            </div>
          </TabsContent>

          <TabsContent value="activity">
            <div className="sharp-card" style={{ margin: 0, marginTop: '10px' }}>
              <h3 className="sharp-card-title" style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px' }}>
                <Clock size={14} /> Recent Logs
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '11.5px', color: 'var(--color-text-secondary)' }}>
                <span>&bull; Triggered onboarding automation templates.</span>
                <span>&bull; Structured lead requirement for design role.</span>
                <span>&bull; Fine-tuned GNN learning rate threshold to 0.005.</span>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="files">
            <div className="sharp-card" style={{ margin: 0, marginTop: '10px' }}>
              <h3 className="sharp-card-title" style={{ marginBottom: '12px' }}>Personal Datasets & Files</h3>
              <Files>
                <FolderItem value="datasets">
                  <FolderTrigger>personal-embeddings</FolderTrigger>
                  <FolderContent>
                    <FileItem gitStatus="synced">local_weights_alpha.bin</FileItem>
                    <FileItem gitStatus="modified">rag_context_Bangalore.json</FileItem>
                  </FolderContent>
                </FolderItem>
              </Files>
            </div>
          </TabsContent>

        </TabsContents>
      </Tabs>

    </div>
  );
};
