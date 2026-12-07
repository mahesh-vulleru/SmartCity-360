import { MapPin, Cpu, Radio, Layers } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';

const SENSORS = [
  { id: 'GNT-TRF-014', domain: 'Traffic', ward: 'Brodipet (Ward 1)', reading: '48 veh/min', status: 'success' as const },
  { id: 'GNT-WST-082', domain: 'Waste', ward: 'Arundelpet (Ward 2)', reading: '91% Fill', status: 'danger' as const },
  { id: 'GNT-WTR-031', domain: 'Water', ward: 'Lakshmipuram (Ward 3)', reading: '7.2 pH · 4.1 bar', status: 'success' as const },
  { id: 'GNT-ENV-019', domain: 'Air Quality', ward: 'Pattabhipuram (Ward 4)', reading: '44 AQI', status: 'info' as const },
];

export function GisIotPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 style={{ margin: 0, fontSize: '1.5rem' }}>Guntur GIS Map &amp; IoT Device Center</h1>
          <p style={{ margin: '4px 0 0', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
            Ward boundaries, multi-domain markers, sensor registry, and simulated telemetry labels.
          </p>
        </div>
        <Badge variant="info">Guntur Municipal Grid · 16.3067° N, 80.4365° E</Badge>
      </div>

      {/* Guntur GIS Map Canvas */}
      <Card>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 600 }}>
            <Layers size={18} style={{ color: 'var(--color-accent)' }} />
            <span>Guntur Ward Boundaries &amp; Live Markers</span>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <Badge variant="info">Traffic</Badge>
            <Badge variant="warning">Waste</Badge>
            <Badge variant="success">Water</Badge>
          </div>
        </div>

        <div
          style={{
            minHeight: 260,
            borderRadius: 'var(--radius-md)',
            background:
              'radial-gradient(circle at 25% 35%, rgba(37, 99, 235, 0.22), transparent 28%), radial-gradient(circle at 65% 45%, rgba(245, 158, 11, 0.2), transparent 25%), radial-gradient(circle at 50% 75%, rgba(16, 185, 129, 0.2), transparent 28%), var(--bg-canvas)',
            border: '1px dashed var(--border-strong)',
            padding: 20,
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: 12,
            alignItems: 'center',
          }}
        >
          {[
            { ward: 'Ward 1 · Brodipet', marker: 'Traffic Node #14', tone: 'info' as const },
            { ward: 'Ward 2 · Arundelpet', marker: 'Smart Bin #82 (91%)', tone: 'danger' as const },
            { ward: 'Ward 3 · Lakshmipuram', marker: 'Water Main #31', tone: 'success' as const },
            { ward: 'Ward 4 · Pattabhipuram', marker: 'AQI Station #19', tone: 'info' as const },
          ].map((m) => (
            <div
              key={m.ward}
              style={{
                padding: 12,
                borderRadius: 'var(--radius-md)',
                background: 'rgba(17, 24, 39, 0.85)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.8125rem', fontWeight: 600 }}>
                <MapPin size={14} style={{ color: 'var(--color-primary)' }} />
                {m.ward}
              </div>
              <div style={{ marginTop: 8 }}>
                <Badge variant={m.tone}>{m.marker}</Badge>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Sensor Registry */}
      <Card>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 600, marginBottom: 14 }}>
          <Cpu size={18} style={{ color: 'var(--color-primary)' }} />
          <span>IoT Sensor Registry (Simulated Live Labels)</span>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
            <thead>
              <tr style={{ textAlign: 'left', color: 'var(--text-secondary)', borderBottom: '1px solid var(--border-subtle)' }}>
                <th style={{ padding: '8px 6px' }}>Device ID</th>
                <th style={{ padding: '8px 6px' }}>Domain</th>
                <th style={{ padding: '8px 6px' }}>Ward</th>
                <th style={{ padding: '8px 6px' }}>Simulated Reading</th>
                <th style={{ padding: '8px 6px' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {SENSORS.map((s) => (
                <tr key={s.id} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                  <td style={{ padding: '10px 6px', fontFamily: 'var(--font-mono)' }}>{s.id}</td>
                  <td style={{ padding: '10px 6px' }}>{s.domain}</td>
                  <td style={{ padding: '10px 6px' }}>{s.ward}</td>
                  <td style={{ padding: '10px 6px', fontFamily: 'var(--font-mono)' }}>{s.reading}</td>
                  <td style={{ padding: '10px 6px' }}>
                    <Badge variant={s.status}>
                      <Radio size={12} /> Online
                    </Badge>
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
