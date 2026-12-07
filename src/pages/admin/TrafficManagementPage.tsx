import { Car, AlertOctagon, Navigation, Radio, Map } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';

const CONGESTION_CORRIDORS = [
  { road: 'Outer Ring Road – Sector 7', load: '86%', speed: '18 km/h', level: 'danger' as const },
  { road: 'MG Avenue – Central', load: '64%', speed: '31 km/h', level: 'warning' as const },
  { road: 'Harbor Expressway', load: '34%', speed: '58 km/h', level: 'success' as const },
];

const INCIDENTS = [
  { id: 'INC-402', location: 'Junction 14 · Northgate', type: 'Signal Outage', severity: 'danger' as const, status: 'Dispatched' },
  { id: 'INC-401', location: 'Tech Park Flyover', type: 'Minor Collision', severity: 'warning' as const, status: 'Clearing' },
  { id: 'INC-399', location: 'Harbor Gate 2', type: 'Lane Closure', severity: 'info' as const, status: 'Monitored' },
];

export function TrafficManagementPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 style={{ margin: 0, fontSize: '1.5rem' }}>Traffic &amp; Mobility Control</h1>
          <p style={{ margin: '4px 0 0', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
            Live corridor congestion, incident dispatch, and road sensor monitoring.
          </p>
        </div>
        <Badge variant="info">142 Intersections Monitored</Badge>
      </div>

      {/* Congestion Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
        {CONGESTION_CORRIDORS.map((c) => (
          <Card key={c.road}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Car size={18} style={{ color: 'var(--color-primary)' }} />
              <Badge variant={c.level}>{c.load} Load</Badge>
            </div>
            <div style={{ fontWeight: 600, marginTop: 12 }}>{c.road}</div>
            <div style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', marginTop: 4 }}>
              Avg Speed: <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-primary)' }}>{c.speed}</span>
            </div>
          </Card>
        ))}
      </div>

      {/* Map Layout + Road Monitoring */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 16 }}>
        <Card style={{ minHeight: 260, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 600 }}>
              <Map size={18} style={{ color: 'var(--color-accent)' }} />
              <span>Live City Traffic Map</span>
            </div>
            <Badge variant="success">GPS Feed Active</Badge>
          </div>
          <div
            style={{
              marginTop: 14,
              flex: 1,
              borderRadius: 'var(--radius-md)',
              background:
                'radial-gradient(circle at 30% 40%, rgba(239, 68, 68, 0.25), transparent 30%), radial-gradient(circle at 70% 60%, rgba(16, 185, 129, 0.2), transparent 35%), var(--bg-canvas)',
              border: '1px dashed var(--border-strong)',
              display: 'grid',
              placeItems: 'center',
              padding: 20,
              textAlign: 'center',
              color: 'var(--text-secondary)',
              fontSize: '0.875rem',
            }}
          >
            <div>
              <Navigation size={28} style={{ color: 'var(--color-primary)', marginBottom: 8 }} />
              <div>Interactive GIS Corridor Overlay</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 4 }}>
                3 active incidents · 18 adaptive signal corridors
              </div>
            </div>
          </div>
        </Card>

        <Card>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 600, marginBottom: 14 }}>
            <Radio size={18} style={{ color: 'var(--color-primary)' }} />
            <span>Road Monitoring Nodes</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              { node: 'CAM-104 · Ring Road', state: 'Streaming 60fps', status: 'success' as const },
              { node: 'LIDAR-22 · Central', state: 'Nominal', status: 'success' as const },
              { node: 'SIG-14 · Northgate', state: 'Manual Override', status: 'warning' as const },
            ].map((item) => (
              <div
                key={item.node}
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
                  <div style={{ fontSize: '0.875rem', fontWeight: 500 }}>{item.node}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{item.state}</div>
                </div>
                <Badge variant={item.status}>Online</Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Incident Table */}
      <Card>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 600, marginBottom: 14 }}>
          <AlertOctagon size={18} style={{ color: 'var(--color-warning)' }} />
          <span>Active Traffic Incidents</span>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
            <thead>
              <tr style={{ textAlign: 'left', color: 'var(--text-secondary)', borderBottom: '1px solid var(--border-subtle)' }}>
                <th style={{ padding: '10px 8px' }}>ID</th>
                <th style={{ padding: '10px 8px' }}>Location</th>
                <th style={{ padding: '10px 8px' }}>Type</th>
                <th style={{ padding: '10px 8px' }}>Severity</th>
                <th style={{ padding: '10px 8px' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {INCIDENTS.map((inc) => (
                <tr key={inc.id} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                  <td style={{ padding: '12px 8px', fontFamily: 'var(--font-mono)' }}>{inc.id}</td>
                  <td style={{ padding: '12px 8px', fontWeight: 500 }}>{inc.location}</td>
                  <td style={{ padding: '12px 8px' }}>{inc.type}</td>
                  <td style={{ padding: '12px 8px' }}>
                    <Badge variant={inc.severity}>{inc.severity}</Badge>
                  </td>
                  <td style={{ padding: '12px 8px', color: 'var(--text-secondary)' }}>{inc.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
