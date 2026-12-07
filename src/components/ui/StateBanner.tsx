import { AlertCircle, Loader2 } from 'lucide-react';
import { Card } from './Card';
import { Button } from './Button';

interface StateBannerProps {
  mode: 'loading' | 'error';
  message?: string;
  onRetry?: () => void;
}

export function StateBanner({ mode, message, onRetry }: StateBannerProps) {
  if (mode === 'loading') {
    return (
      <Card style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--text-secondary)' }}>
        <Loader2 size={18} style={{ color: 'var(--color-primary)' }} />
        <span>{message ?? 'Loading SmartCity telemetry...'}</span>
      </Card>
    );
  }

  return (
    <Card
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 12,
        borderColor: 'var(--color-danger)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--color-danger)' }}>
        <AlertCircle size={18} />
        <span>{message ?? 'Unable to reach telemetry endpoint.'}</span>
      </div>
      {onRetry && (
        <Button variant="secondary" onClick={onRetry}>
          Retry
        </Button>
      )}
    </Card>
  );
}
