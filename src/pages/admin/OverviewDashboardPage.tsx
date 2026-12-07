import { Activity, AlertTriangle, Cpu, Zap, TrendingUp, MapPin } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';

const KPIS = [
  { label: 'Active IoT Sensors', value: '1,482', delta: '+4.2%', icon: Cpu, tone: 'info' as const },
  { label: 'Grid Efficiency', value: '94.8%', delta: '+1.1%', icon: Zap, tone: 'success' as const },
  { label: 'Open City Alerts', value: '7', delta: '-3 today', icon: AlertTriangle, tone: 'warning' as const },
  { label: 'Air Quality Index', value: '42 AQI', delta: 'Good', icon: Activity, tone: 'success' as const },
];

const HOURLY_LOAD = [
  { hour: '06h', value: 42 },
  { hour: '09h', value: 78 },
  { hour: '12h', value: 65 },
  { hour: '15h', value: 71 },
  { hour: '18h', value: 92 },
  { hour: '21h', value: 58 },
];

const WARDS = [
  { name: 'Ward 1 – Central', sensors: 312, uptime: '99.8%', status: 'Optimal' },
  { name: 'Ward 2 – Tech Park', sensors: 428, uptime: '99.4%', status: 'Optimal' },
  { name: 'Ward 3 – Harbor', sensors: 264, uptime: '96.1%', status: 'Attention' },
  { name: 'Ward 4 – Northgate', sensors: 478, uptime: '98.9%', status: 'Optimal' },
];

const ACTIVITIES = [
  { id: 1, event: 'Smart streetlight dimming profile updated', actor: 'Grid Ops', time: '4m ago' },
  { id: 2, event: 'Ward 3 water pressure normalized', actor: 'Auto-Telemetry', time: '19m ago' },
  { id: 3, event: 'Emergency corridor cleared on Ring Road', actor: 'Traffic AI', time: '41m ago' },
];

export function OverviewDashboardPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 style={{ margin: 0, fontSize: '1.5rem' }}>City Overview</h1>
          <p style={{ margin: '4px 0 0', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
            Real-time municipal telemetry across 4 metropolitan wards.
          </p>
        </div>
        <Badge variant="success">Live Telemetry · 15s refresh</Badge>
      </div>

      {/* KPI Cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: 16,
        }}
      >
        {KPIS.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <Card key={kpi.label}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <div style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>{kpi.label}</div>
                  <div style={{ fontSize: '1.625rem', fontWeight: 700, marginTop: 6 }}>{kpi.value}</div>
                </div>
                <div
                  style={{
                    padding: 10,
                    borderRadius: 'var(--radius-md)',
                    background: 'var(--bg-canvas)',
                    color: 'var(--color-primary)',
                  }}
                >
                  <Icon size={20} />
                </div>
              </div>
              <div style={{ marginTop: 12 }}>
                <Badge variant={kpi.tone}>{kpi.delta}</Badge>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Charts + Alerts */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: 16,
        }}
      >
        <Card>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <div style={{ fontWeight: 600 }}>City Power &amp; Mobility Load</div>
            <TrendingUp size={18} style={{ color: 'var(--color-accent)' }} />
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 14, height: 170, paddingTop: 12 }}>
            {HOURLY_LOAD.map((bar) => (
              <div
                key={bar.hour}
                style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}
              >
                <div
                  style={{
                    width: '100%',
                    height: `${bar.value * 1.4}px`,
                    borderRadius: '6px 6px 0 0',
                    background: 'linear-gradient(180deg, var(--color-primary), var(--color-accent))',
                  }}
                />
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{bar.hour}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <div style={{ fontWeight: 600, marginBottom: 14 }}>Recent Operations &amp; Alerts</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {ACTIVITIES.map((act) => (
              <div
                key={act.id}
                style={{
                  padding: 12,
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--bg-canvas)',
                  border: '1px solid var(--border-subtle)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 12,
                }}
              >
                <div>
                  <div style={{ fontSize: '0.875rem', fontWeight: 500 }}>{act.event}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 2 }}>
                    {act.actor}
                  </div>
                </div>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', whiteSpace: 'nowrap' }}>
                  {act.time}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Ward Statistics */}
      <Card>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 600, marginBottom: 14 }}>
          <MapPin size={18} style={{ color: 'var(--color-primary)' }} />
          <span>Ward Statistics</span>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
            <thead>
              <tr style={{ textAlign: 'left', color: 'var(--text-secondary)', borderBottom: '1px solid var(--border-subtle)' }}>
                <th style={{ padding: '10px 8px' }}>Ward</th>
                <th style={{ padding: '10px 8px' }}>Active Sensors</th>
                <th style={{ padding: '10px 8px' }}>Uptime</th>
                <th style={{ padding: '10px 8px' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {WARDS.map((w) => (
                <tr key={w.name} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                  <td style={{ padding: '12px 8px', fontWeight: 500 }}>{w.name}</td>
                  <td style={{ padding: '12px 8px', fontFamily: 'var(--font-mono)' }}>{w.sensors}</td>
                  <td style={{ padding: '12px 8px', fontFamily: 'var(--font-mono)' }}>{w.uptime}</td>
                  <td style={{ padding: '12px 8px' }}>
                    <Badge variant={w.status === 'Optimal' ? 'success' : 'warning'}>{w.status}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
