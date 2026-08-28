import React, { useState } from 'react';
import type { Venture, Task, Member } from '../types';
import { Send, Bot, User } from 'lucide-react';
import { Code, CodeHeader, CodeBlock } from './AnimateUiComponents';

interface AiAssistantProps {
  ventures: Venture[];
  tasks: Task[];
  members: Member[];
}

interface Message {
  sender: 'user' | 'assistant';
  text: string;
}

export const AiAssistant: React.FC<AiAssistantProps> = ({ ventures: _ventures, tasks, members: _members }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'assistant',
      text: `Hello! I am the Project X Coordinator Agent. I have RAG access to all ventures, requirements, projects, active tasks (currently tracking ${tasks.length} tasks), team workloads, and research documents. Ask me anything about our operations.`
    }
  ]);
  const [input, setInput] = useState('');

  const suggestions = [
    'Why is Veloce at risk?',
    'Who has availability this week?',
    'Show all blocked work'
  ];

  const handleSend = (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim()) return;

    // Add user message
    const updatedMessages: Message[] = [...messages, { sender: 'user', text: query }];
    setMessages(updatedMessages);
    setInput('');

    // Simulate AI thinking and reply
    setTimeout(() => {
      let responseText = "I parsed your query but couldn't find a direct operational match in the local databases. Try asking 'Why is Veloce at risk?' or 'Who has availability this week?'";
      
      const lowerQuery = query.toLowerCase();
      if (lowerQuery.includes('why') && (lowerQuery.includes('veloce') || lowerQuery.includes('risk'))) {
        responseText = `### EXPLAINABLE AI RISK ASSESSMENT: VELOCE [AT RISK]

I have analyzed the Veloce workspace and identified 3 operational risk factors contributing to its delayed timeline:

1. Task Overdue Delay:
   - Upstream task [task-102] "Design adaptive interface wireframes" assigned to Dheeraj Kumar is overdue by 1 day.
2. Downstream Blockage:
   - Task [task-104] "Design teacher dashboard analytics panel" is BLOCKED because it directly depends on task-102.
3. Resource Bottleneck:
   - Dheeraj Kumar (Design Lead) is currently over-allocated at 105% capacity.`;
      } else if (lowerQuery.includes('availability') || lowerQuery.includes('who has') || lowerQuery.includes('utilization')) {
        responseText = `### TEAM RESOURCE CAPACITY REPORT

Active workloads evaluated against weekly availability thresholds:

* Available Capacity:
  - Priya Sharma (Research): 20 hours remaining this week (Assigned: 20h / Available: 40h).
  - Marcus Vance (Operations): 25 hours remaining this week (Assigned: 15h / Available: 40h).
  - Arjun Mehta (Product): 8 hours remaining this week (Assigned: 32h / Available: 40h).
  
* Resource Overload:
  - Dheeraj Kumar (Design Lead): Overloaded by 2 hours (Assigned: 42h / Available: 40h - 105% capacity).`;
      } else if (lowerQuery.includes('blocked') || lowerQuery.includes('bottleneck')) {
        responseText = `### MASTER WORK DATABASE: BLOCKED TASKS

I detected 1 active block matching dependency chains:

* Task [task-104] "Design teacher dashboard analytics panel"
  - Status: BLOCKED
  - Assignee: Dheeraj Kumar
  - Upstream dependency: Waiting for completion of [task-102] "Design adaptive interface wireframes".
  - Impact: Delays milestone "Teacher Interface Signoff" (due September 12).`;
      }

      setMessages(prev => [...prev, { sender: 'assistant', text: responseText }]);
    }, 600);
  };

  return (
    <div 
      style={{ 
        display: 'grid', 
        gridTemplateColumns: '1.2fr 3fr', 
        gap: '20px', 
        height: 'calc(100vh - 120px)'
      }}
    >
      
      {/* Suggestions and Info Sidebar */}
      <div className="sharp-card" style={{ margin: 0, display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div>
          <div className="sharp-card-title" style={{ fontSize: '0.82rem', marginBottom: '8px' }}>
            AI COORDINATOR
          </div>
          <p style={{ margin: 0, fontSize: '12.5px', color: 'var(--color-text-secondary)', lineHeight: '1.4' }}>
            The Project X coordinator has full RAG relational database mapping. Ask queries to receive diagnostic answers.
          </p>
        </div>

        <div>
          <span style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-text-secondary)', display: 'block', marginBottom: '8px' }}>
            Suggested Queries
          </span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {suggestions.map((s, idx) => (
              <button 
                key={idx}
                className="sharp-btn"
                style={{ justifyContent: 'flex-start', textAlign: 'left', fontSize: '11.5px', padding: '8px 12px' }}
                onClick={() => handleSend(s)}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div style={{ border: 'var(--border-thin)', padding: '12px', backgroundColor: 'var(--color-surface-secondary)', marginTop: 'auto', borderRadius: '8px' }}>
          <span style={{ fontSize: '10.5px', fontWeight: 700, color: 'var(--color-primary-teal)', display: 'block', marginBottom: '4px' }}>
            LOCAL PRIVACY SECURE
          </span>
          <span style={{ fontSize: '11px', color: 'var(--color-text-secondary)', lineHeight: '1.3', display: 'block' }}>
            No data leaves the local Project X network. Queries run entirely on internal secure GPU nodes.
          </span>
        </div>
      </div>

      {/* Chat Area */}
      <div 
        className="sharp-card" 
        style={{ 
          margin: 0, 
          display: 'flex', 
          flexDirection: 'column', 
          justifyContent: 'space-between',
          padding: '16px'
        }}
      >
        
        {/* Messages Stream */}
        <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '14px', paddingRight: '4px', marginBottom: '16px' }}>
          {messages.map((m, idx) => (
            <div 
              key={idx}
              style={{ 
                alignSelf: m.sender === 'user' ? 'flex-end' : 'flex-start',
                maxWidth: '85%',
                display: 'flex',
                gap: '10px',
                alignItems: 'flex-start',
                width: m.text.startsWith('###') && m.sender === 'assistant' ? '100%' : 'auto'
              }}
            >
              {m.sender === 'assistant' && (
                <div style={{ width: '28px', height: '28px', backgroundColor: 'var(--color-primary-teal)', display: 'flex', alignItems: 'center', justifyItems: 'center', border: 'var(--border-thin)', flexShrink: 0, borderRadius: '4px' }}>
                  <Bot size={16} style={{ color: 'var(--color-bg-light)', margin: 'auto' }} />
                </div>
              )}
              <div 
                style={{ 
                  backgroundColor: m.sender === 'user' ? 'var(--color-surface-secondary)' : 'var(--color-white)',
                  border: 'var(--border-thin)',
                  padding: m.text.startsWith('###') && m.sender === 'assistant' ? '0' : '12px 14px',
                  fontSize: '12px',
                  lineHeight: '1.45',
                  whiteSpace: 'pre-line',
                  borderRadius: '8px',
                  overflow: 'hidden',
                  width: m.text.startsWith('###') && m.sender === 'assistant' ? '100%' : 'auto'
                }}
              >
                {m.text.startsWith('###') && m.sender === 'assistant' ? (
                  <Code style={{ width: '100%' }}>
                    <CodeHeader filename="ai_diagnostics_report.md" copyButton={true} />
                    <CodeBlock code={m.text} writing={true} />
                  </Code>
                ) : (
                  m.text
                )}
              </div>
              {m.sender === 'user' && (
                <div style={{ width: '28px', height: '28px', backgroundColor: 'var(--color-surface-secondary)', display: 'flex', alignItems: 'center', justifyItems: 'center', border: 'var(--border-thin)', flexShrink: 0, borderRadius: '4px' }}>
                  <User size={16} style={{ color: 'var(--color-text-primary)', margin: 'auto' }} />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Input Bar */}
        <div style={{ display: 'flex', gap: '10px', borderTop: 'var(--border-thin)', paddingTop: '12px' }}>
          <input 
            type="text"
            className="form-control"
            style={{ flex: 1, padding: '10px 14px' }}
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="Ask AI about delayed projects, capacities, or requirements..."
            onKeyDown={e => {
              if (e.key === 'ENTER' || e.key === 'Enter') handleSend();
            }}
          />
          <button 
            className="sharp-btn sharp-btn-primary"
            style={{ padding: '0 20px' }}
            onClick={() => handleSend()}
          >
            Send <Send size={14} style={{ marginLeft: '4px' }} />
          </button>
        </div>

      </div>

    </div>
  );
};
