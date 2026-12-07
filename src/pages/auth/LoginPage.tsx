import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogIn } from 'lucide-react';
import { AuthLayout } from '../../components/auth/AuthLayout';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';

export function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('operator@smartcity360.gov');
  const [password, setPassword] = useState('••••••••••••');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/role-selection');
  };

  return (
    <AuthLayout
      title="Sign in to Command Center"
      subtitle="Enter your municipal credentials to access city operations."
    >
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <Input
          id="email"
          label="Official Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <Input
          id="password"
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8125rem' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--text-secondary)' }}>
            <input type="checkbox" defaultChecked /> Remember device
          </label>
          <Link to="/forgot-password" style={{ color: 'var(--color-primary)' }}>
            Forgot password?
          </Link>
        </div>
        <Button type="submit" style={{ width: '100%', marginTop: 4 }}>
          <LogIn size={16} /> Sign In
        </Button>
      </form>
      <div style={{ marginTop: 18, textAlign: 'center', fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
        Need an operator account?{' '}
        <Link to="/register" style={{ color: 'var(--color-primary)', fontWeight: 500 }}>
          Request access
        </Link>
      </div>
    </AuthLayout>
  );
}
