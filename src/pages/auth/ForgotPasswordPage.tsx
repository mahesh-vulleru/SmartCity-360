import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { KeyRound } from 'lucide-react';
import { AuthLayout } from '../../components/auth/AuthLayout';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';

export function ForgotPasswordPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/otp-verification');
  };

  return (
    <AuthLayout
      title="Reset Password"
      subtitle="We will send a 6-digit verification code to your official email."
    >
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <Input
          id="resetEmail"
          label="Official Email"
          type="email"
          placeholder="operator@smartcity360.gov"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <Button type="submit" style={{ width: '100%' }}>
          <KeyRound size={16} /> Send Verification Code
        </Button>
      </form>
      <div style={{ marginTop: 18, textAlign: 'center', fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
        Remembered your password?{' '}
        <Link to="/login" style={{ color: 'var(--color-primary)', fontWeight: 500 }}>
          Back to sign in
        </Link>
      </div>
    </AuthLayout>
  );
}
