import { Droplets, Gauge, AlertTriangle, Waves } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';

const TANKS = [
  { name: 'Reservoir North-A', level: 84, ph: '7.2', tds: '148 ppm', status: 'success' as const },
  { name: 'Elevated Tank Sector 4', level: 61, ph: '7.4', tds: '162 ppm', status: 'info' as const },
  { name: 'Harbor Booster Tank', level: 29, ph: '7.1', tds: '195 ppm', status: 'warning' as const },
];

const FLOW_RATES = [
  { label: '06:00', mlh: 58 },
  { label: '09:00', mlh: 88 },
  { label: '12:00', mlh: 72 },
  { label: '15:00', mlh: 64 },
  { label: '18:00', mlh: 91 },
];

export function WaterManagementPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 style={{ margin: 0, fontSize: '1.5rem' }}>Water &amp; Distribution Monitoring</h1>
          <p style={{ margin: '4px 0 0', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
            Tank levels, pH/TDS quality telemetry, flow-rate trends, and leakage alerts.
          </p>
        </div>
        <Badge variant="success">Potable Quality: Compliant</Badge>
      </div>

      {/* Tank Levels & Quality */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
        {TANKS.map((t) => (
          <Card key={t.name}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Droplets size={18} style={{ color: 'var(--color-accent)' }} />
              <Badge variant={t.status}>{t.level}% Level</Badge>
            </div>
            <div style={{ fontWeight: 600, marginTop: 10 }}>{t.name}</div>
            <div style={{ display: 'flex', gap: 16, marginTop: 10, fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
              <span>pH: <strong style={{ color: 'var(--text-primary)' }}>{t.ph}</strong></span>
              <span>TDS: <strong style={{ color: 'var(--text-primary)' }}>{t.tds}</strong></span>
            </div>
          </Card>
        ))}
      </div>

      {/* Flow-rate Chart & Leakage Alerts */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 16 }}>
        <Card>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 600 }}>
              <Waves size={18} style={{ color: 'var(--color-primary)' }} />
              <span>Flow-Rate Telemetry (ML/hr)</span>
            </div>
            <Gauge size={18} style={{ color: 'var(--text-muted)' }} />
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 14, height: 160 }}>
            {FLOW_RATES.map((f) => (
              <div key={f.label} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                <div
                  style={{
                    width: '100%',
                    height: `${f.mlh * 1.3}px`,
                    borderRadius: '6px 6px 0 0',
                    background: 'linear-gradient(180deg, var(--color-accent), var(--color-primary))',
                  }}
                />
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{f.label}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 600, marginBottom: 14 }}>
            <AlertTriangle size={18} style={{ color: 'var(--color-warning)' }} />
            <span>Leakage Alerts &amp; Asset Status</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              { asset: 'Main Pipe B-12 · Ward 3', issue: 'Pressure drop (-14%) detected', level: 'danger' as const },
              { asset: 'Valve Station V-08 · Central', issue: 'Scheduled seal inspection', level: 'warning' as const },
              { asset: 'Pump House P-02 · North', issue: 'Operating at nominal 4.2 bar', level: 'success' as const },
            ].map((a) => (
              <div
                key={a.asset}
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
                  <div style={{ fontWeight: 500, fontSize: '0.875rem' }}>{a.asset}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 2 }}>{a.issue}</div>
                </div>
                <Badge variant={a.level}>{a.level}</Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
