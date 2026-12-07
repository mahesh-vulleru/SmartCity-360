import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import { AuthLayout } from '../../components/auth/AuthLayout';
import { Button } from '../../components/ui/Button';

export function OtpVerificationPage() {
  const navigate = useNavigate();
  const [digits, setDigits] = useState(['4', '8', '2', '9', '1', '0']);

  const handleChange = (index: number, value: string) => {
    const clean = value.replace(/\D/g, '').slice(-1);
    const next = [...digits];
    next[index] = clean;
    setDigits(next);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/role-selection');
  };

  return (
    <AuthLayout
      title="Two-Factor Verification"
      subtitle="Enter the 6-digit code sent to your registered device."
    >
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 8 }}>
          {digits.map((digit, i) => (
            <input
              key={i}
              aria-label={`OTP digit ${i + 1}`}
              className="sc-input"
              style={{ textAlign: 'center', fontSize: '1.125rem', fontFamily: 'var(--font-mono)' }}
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(i, e.target.value)}
            />
          ))}
        </div>
        <Button type="submit" style={{ width: '100%' }}>
          <ShieldCheck size={16} /> Verify &amp; Continue
        </Button>
      </form>
      <div style={{ marginTop: 18, textAlign: 'center', fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
        Didn&apos;t receive a code?{' '}
        <button
          type="button"
          className="sc-btn-ghost"
          style={{ padding: '2px 6px', fontSize: '0.8125rem', color: 'var(--color-primary)' }}
        >
          Resend OTP
        </button>{' '}
        · <Link to="/login">Sign in</Link>
      </div>
    </AuthLayout>
  );
}
