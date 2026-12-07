import React from 'react';

interface BadgeProps {
  variant?: 'success' | 'warning' | 'danger' | 'info';
  children: React.ReactNode;
}

export function Badge({ variant = 'info', children }: BadgeProps) {
  return <span className={`sc-badge sc-badge-${variant}`}>{children}</span>;
}
