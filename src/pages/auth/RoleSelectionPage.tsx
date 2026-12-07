import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, TrafficCone, Activity, ArrowRight } from 'lucide-react';
import { AuthLayout } from '../../components/auth/AuthLayout';
import { Button } from '../../components/ui/Button';

const ROLES = [
  {
    id: 'city-admin',
    title: 'City Administrator',
    description: 'Full access to all wards, KPIs, alerts, and system settings.',
    icon: Shield,
  },
  {
    id: 'traffic-ops',
    title: 'Traffic Operations Lead',
    description: 'Real-time intersection monitoring, incidents, and congestion control.',
    icon: TrafficCone,
  },
  {
    id: 'field-analyst',
    title: 'Urban Data Analyst',
    description: 'Read-only telemetry, ward statistics, and performance reports.',
    icon: Activity,
  },
];

export function RoleSelectionPage() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState('city-admin');

  return (
    <AuthLayout
      title="Select Operational Role"
      subtitle="Choose the workspace profile for this session."
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {ROLES.map((role) => {
          const Icon = role.icon;
          const active = selected === role.id;
          return (
            <button
              key={role.id}
              type="button"
              onClick={() => setSelected(role.id)}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: 12,
                textAlign: 'left',
                padding: 14,
                borderRadius: 'var(--radius-md)',
                border: `1px solid ${active ? 'var(--color-primary)' : 'var(--border-subtle)'}`,
                background: active ? 'var(--color-primary-soft)' : 'var(--bg-canvas)',
                color: 'var(--text-primary)',
                cursor: 'pointer',
              }}
            >
              <Icon size={20} style={{ color: 'var(--color-primary)', marginTop: 2, flexShrink: 0 }} />
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.9375rem' }}>{role.title}</div>
                <div style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', marginTop: 3 }}>
                  {role.description}
                </div>
              </div>
            </button>
          );
        })}

        <Button onClick={() => navigate('/admin/overview')} style={{ width: '100%', marginTop: 8 }}>
          Enter Workspace <ArrowRight size={16} />
        </Button>
      </div>
    </AuthLayout>
  );
}
