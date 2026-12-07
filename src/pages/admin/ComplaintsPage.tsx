import { useState } from 'react';
import { MessageSquareWarning, CheckCircle2, Clock, Camera } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';

const COMPLAINTS = [
  {
    id: 'CMP-891',
    title: 'Overflowing bin near Central Market',
    category: 'Waste',
    priority: 'danger' as const,
    assignee: 'Sanitation Unit 2',
    status: 'In Progress',
    timeline: ['Reported by citizen · 09:12', 'Auto-routed to Sanitation Unit 2 · 09:14', 'Crew dispatched · 09:30'],
  },
  {
    id: 'CMP-889',
    title: 'Streetlight flicker on Lane 4',
    category: 'Lighting',
    priority: 'warning' as const,
    assignee: 'Electrical Team B',
    status: 'Assigned',
    timeline: ['Reported by citizen · 08:05', 'Assigned to Electrical Team B · 08:20'],
  },
  {
    id: 'CMP-884',
    title: 'Water main seepage at Ward 3',
    category: 'Water',
    priority: 'danger' as const,
    assignee: 'Water Ops 1',
    status: 'Resolved',
    timeline: ['Reported by citizen · Yesterday', 'Valve isolated · Yesterday', 'Verified resolved · 07:45'],
  },
];

export function ComplaintsPage() {
  const [category, setCategory] = useState('All');
  const [selectedId, setSelectedId] = useState('CMP-891');

  const filtered =
    category === 'All' ? COMPLAINTS : COMPLAINTS.filter((c) => c.category === category);
  const selected = COMPLAINTS.find((c) => c.id === selectedId) ?? COMPLAINTS[0];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 style={{ margin: 0, fontSize: '1.5rem' }}>Citizen Complaints &amp; Grievance</h1>
          <p style={{ margin: '4px 0 0', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
            Filter by category, inspect evidence, track status timelines, and resolve tickets.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {['All', 'Waste', 'Water', 'Lighting'].map((cat) => (
            <Button
              key={cat}
              variant={category === cat ? 'primary' : 'secondary'}
              onClick={() => setCategory(cat)}
              style={{ padding: '6px 12px', fontSize: '0.8125rem' }}
            >
              {cat}
            </Button>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 16 }}>
        <Card>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 600, marginBottom: 14 }}>
            <MessageSquareWarning size={18} style={{ color: 'var(--color-primary)' }} />
            <span>Active Complaints</span>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
              <thead>
                <tr style={{ textAlign: 'left', color: 'var(--text-secondary)', borderBottom: '1px solid var(--border-subtle)' }}>
                  <th style={{ padding: '8px 6px' }}>ID</th>
                  <th style={{ padding: '8px 6px' }}>Issue</th>
                  <th style={{ padding: '8px 6px' }}>Priority</th>
                  <th style={{ padding: '8px 6px' }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((c) => (
                  <tr
                    key={c.id}
                    onClick={() => setSelectedId(c.id)}
                    style={{
                      borderBottom: '1px solid var(--border-subtle)',
                      cursor: 'pointer',
                      background: c.id === selected.id ? 'var(--color-primary-soft)' : 'transparent',
                    }}
                  >
                    <td style={{ padding: '10px 6px', fontFamily: 'var(--font-mono)' }}>{c.id}</td>
                    <td style={{ padding: '10px 6px', fontWeight: 500 }}>{c.title}</td>
                    <td style={{ padding: '10px 6px' }}>
                      <Badge variant={c.priority}>{c.priority}</Badge>
                    </td>
                    <td style={{ padding: '10px 6px' }}>{c.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ fontWeight: 600 }}>{selected.id} · Evidence &amp; Timeline</div>
            <Badge variant={selected.status === 'Resolved' ? 'success' : 'info'}>{selected.status}</Badge>
          </div>
          <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
            Assigned to: <strong style={{ color: 'var(--text-primary)' }}>{selected.assignee}</strong>
          </div>
          <div
            style={{
              padding: 16,
              borderRadius: 'var(--radius-md)',
              background: 'var(--bg-canvas)',
              border: '1px dashed var(--border-strong)',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              fontSize: '0.8125rem',
              color: 'var(--text-secondary)',
            }}
          >
            <Camera size={18} style={{ color: 'var(--color-accent)' }} />
            <span>Citizen photo evidence attached (geo-tagged)</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {selected.timeline.map((step) => (
              <div key={step} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.8125rem' }}>
                <Clock size={14} style={{ color: 'var(--color-primary)', flexShrink: 0 }} />
                <span>{step}</span>
              </div>
            ))}
          </div>
          <Button variant="primary" style={{ alignSelf: 'flex-start' }}>
            <CheckCircle2 size={16} /> Mark Resolved
          </Button>
        </Card>
      </div>
    </div>
  );
}
