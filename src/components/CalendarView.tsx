import React from 'react';
import type { Task, Meeting, Venture } from '../types';

interface CalendarViewProps {
  tasks: Task[];
  meetings: Meeting[];
  ventures: Venture[];
}

export const CalendarView: React.FC<CalendarViewProps> = ({ tasks, meetings, ventures }) => {
  // Generate calendar days for August 2026.
  // Aug 1, 2026 starts on a Saturday.
  // Total days in Aug: 31.
  // Grid needs to show previous month days (Jul 26-31) and next month days (Sep 1-6) to fill 42 cells.

  const calendarCells = [
    // July days
    { dayNum: 26, outside: true, month: 6 },
    { dayNum: 27, outside: true, month: 6 },
    { dayNum: 28, outside: true, month: 6 },
    { dayNum: 29, outside: true, month: 6 },
    { dayNum: 30, outside: true, month: 6 },
    { dayNum: 31, outside: true, month: 6 },
    // August days
    ...Array.from({ length: 31 }, (_, i) => ({ dayNum: i + 1, outside: false, month: 7 })),
    // September days
    { dayNum: 1, outside: true, month: 8 },
    { dayNum: 2, outside: true, month: 8 },
    { dayNum: 3, outside: true, month: 8 },
    { dayNum: 4, outside: true, month: 8 },
    { dayNum: 5, outside: true, month: 8 }
  ];

  const getEventsForDay = (day: number, outside: boolean) => {
    if (outside) return [];
    
    // Format: YYYY-MM-DD
    const dateString = `2026-08-${day.toString().padStart(2, '0')}`;
    
    const dayTasks = tasks.filter(t => t.dueDate === dateString && t.status !== 'COMPLETED');
    const dayMeetings = meetings.filter(m => m.date === dateString);

    return [
      ...dayTasks.map(t => ({ id: t.id, title: `Task: ${t.title}`, type: 'task', ventureId: t.ventureId })),
      ...dayMeetings.map(m => ({ id: m.id, title: `Meet: ${m.title}`, type: 'meeting', ventureId: m.ventureId }))
    ];
  };

  return (
    <div>
      <div className="sharp-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <h2 style={{ margin: 0, fontWeight: 800, color: 'var(--color-primary-dark)' }}>TEAM CALENDAR</h2>
          <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>
            Schedule coordination engine showing deadlines, resource reservations, and meetings.
          </p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span className="sharp-badge sharp-badge-primary">AUGUST 2026</span>
        </div>
      </div>

      <div className="sharp-card">
        <div className="calendar-grid">
          {['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map(d => (
            <div key={d} className="calendar-header-day">
              {d}
            </div>
          ))}

          {calendarCells.map((cell, idx) => {
            const isToday = !cell.outside && cell.dayNum === 26;
            const events = getEventsForDay(cell.dayNum, cell.outside);
            
            return (
              <div key={idx} className={`calendar-cell ${cell.outside ? 'outside' : ''}`} style={{ border: isToday ? '2px solid var(--color-primary-dark)' : 'none' }}>
                <span className={`calendar-cell-num ${isToday ? 'today-num' : ''}`}>
                  {cell.dayNum}
                </span>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', overflowY: 'auto', flex: 1 }}>
                  {events.map((evt, eIdx) => {
                    const venture = ventures.find(v => v.id === evt.ventureId);
                    return (
                      <div 
                        key={eIdx} 
                        className={`calendar-event ${evt.type === 'task' ? 'calendar-event-task' : 'calendar-event-meeting'}`}
                        title={`${evt.title} [${venture?.name || ''}]`}
                      >
                        <span style={{ fontWeight: 800, color: 'var(--color-primary-dark)' }}>[{venture?.logoText}]</span> {evt.title}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
