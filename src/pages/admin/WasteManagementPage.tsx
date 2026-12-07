import { Truck, Calendar, Users, CheckCircle2 } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';

const SMART_BINS = [
  { id: 'BIN-101', ward: 'Ward 1 · Central', fill: 92, status: 'danger' as const, lastPickup: '4h ago' },
  { id: 'BIN-104', ward: 'Ward 2 · Tech Park', fill: 68, status: 'warning' as const, lastPickup: '2h ago' },
  { id: 'BIN-109', ward: 'Ward 3 · Harbor', fill: 34, status: 'success' as const, lastPickup: '45m ago' },
  { id: 'BIN-112', ward: 'Ward 4 · Northgate', fill: 81, status: 'warning' as const, lastPickup: '3h ago' },
];

const FLEET = [
  { vehicle: 'AP-07-SC-204', driver: 'R. Kumar', route: 'Central Loop A', state: 'En Route', pickups: '14 / 18' },
  { vehicle: 'AP-07-SC-211', driver: 'S. Begum', route: 'Tech Park Express', state: 'Loading', pickups: '9 / 12' },
  { vehicle: 'AP-07-SC-219', driver: 'M. Rao', route: 'Northgate Sector', state: 'Completed', pickups: '16 / 16' },
];

export function WasteManagementPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 style={{ margin: 0, fontSize: '1.5rem' }}>Waste &amp; Sanitation Management</h1>
          <p style={{ margin: '4px 0 0', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
            Smart bin fill-levels, fleet routing, worker assignments, and pickup tracking.
          </p>
        </div>
        <Badge variant="success">3 Active Collection Routes</Badge>
      </div>

      {/* Smart Bin Fill-Level Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
        {SMART_BINS.map((bin) => (
          <Card key={bin.id}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>{bin.id}</span>
              <Badge variant={bin.status}>{bin.fill}% Full</Badge>
            </div>
            <div style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', marginTop: 8 }}>{bin.ward}</div>
            <div
              style={{
                marginTop: 12,
                height: 8,
                borderRadius: 999,
                background: 'var(--bg-canvas)',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: `${bin.fill}%`,
                  height: '100%',
                  background:
                    bin.fill > 85
                      ? 'var(--color-danger)'
                      : bin.fill > 60
                      ? 'var(--color-warning)'
                      : 'var(--color-success)',
                }}
              />
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 8 }}>
              Last pickup: {bin.lastPickup}
            </div>
          </Card>
        ))}
      </div>

      {/* Collection Schedule & Vehicle Fleet */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 16 }}>
        <Card>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 600, marginBottom: 14 }}>
            <Calendar size={18} style={{ color: 'var(--color-primary)' }} />
            <span>Today&apos;s Collection Schedule</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              { slot: '06:00 – 08:30', zone: 'Ward 1 & Market Zone', status: 'Completed' },
              { slot: '09:00 – 12:00', zone: 'Ward 2 Tech Park', status: 'In Progress' },
              { slot: '14:00 – 17:00', zone: 'Ward 3 & 4 Residential', status: 'Scheduled' },
            ].map((s) => (
              <div
                key={s.slot}
                style={{
                  padding: 12,
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--bg-canvas)',
                  border: '1px solid var(--border-subtle)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <div>
                  <div style={{ fontWeight: 500, fontSize: '0.875rem' }}>{s.zone}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{s.slot}</div>
                </div>
                <Badge variant={s.status === 'Completed' ? 'success' : s.status === 'In Progress' ? 'info' : 'warning'}>
                  {s.status}
                </Badge>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 600, marginBottom: 14 }}>
            <Truck size={18} style={{ color: 'var(--color-accent)' }} />
            <span>Vehicle &amp; Worker Assignments</span>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
              <thead>
                <tr style={{ textAlign: 'left', color: 'var(--text-secondary)', borderBottom: '1px solid var(--border-subtle)' }}>
                  <th style={{ padding: '8px 6px' }}>Vehicle</th>
                  <th style={{ padding: '8px 6px' }}>Worker</th>
                  <th style={{ padding: '8px 6px' }}>Pickups</th>
                  <th style={{ padding: '8px 6px' }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {FLEET.map((f) => (
                  <tr key={f.vehicle} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                    <td style={{ padding: '10px 6px', fontFamily: 'var(--font-mono)' }}>{f.vehicle}</td>
                    <td style={{ padding: '10px 6px' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                        <Users size={14} style={{ color: 'var(--text-muted)' }} /> {f.driver}
                      </span>
                    </td>
                    <td style={{ padding: '10px 6px', fontFamily: 'var(--font-mono)' }}>{f.pickups}</td>
                    <td style={{ padding: '10px 6px' }}>
                      <Badge variant={f.state === 'Completed' ? 'success' : 'info'}>
                        <CheckCircle2 size={12} /> {f.state}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}
