import React from 'react';
import { Building2, ShieldCheck } from 'lucide-react';
import { Card } from '../ui/Card';

interface AuthLayoutProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

export function AuthLayout({ title, subtitle, children }: AuthLayoutProps) {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        padding: '24px',
        background:
          'radial-gradient(circle at top right, rgba(37, 99, 235, 0.16), transparent 45%), var(--bg-canvas)',
      }}
    >
      <div style={{ width: '100%', maxWidth: 440 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 10,
            marginBottom: 24,
          }}
        >
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: '10px',
              background: 'var(--color-primary)',
              display: 'grid',
              placeItems: 'center',
              color: '#fff',
            }}
          >
            <Building2 size={22} />
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: '1.125rem' }}>SmartCity 360</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
              Urban Operations & Command
            </div>
          </div>
        </div>

        <Card style={{ padding: 28 }}>
          <div style={{ marginBottom: 22 }}>
            <h1 style={{ margin: 0, fontSize: '1.375rem', fontWeight: 600 }}>{title}</h1>
            <p style={{ margin: '6px 0 0', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
              {subtitle}
            </p>
          </div>
          {children}
        </Card>

        <div
          style={{
            marginTop: 18,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 6,
            fontSize: '0.75rem',
            color: 'var(--text-muted)',
          }}
        >
          <ShieldCheck size={14} />
          <span>Protected by Municipal Zero-Trust Access</span>
        </div>
      </div>
    </div>
  );
}
