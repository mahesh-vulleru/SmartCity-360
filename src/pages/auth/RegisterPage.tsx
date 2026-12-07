import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus } from 'lucide-react';
import { AuthLayout } from '../../components/auth/AuthLayout';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';

export function RegisterPage() {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState('');
  const [department, setDepartment] = useState('Traffic & Mobility');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/otp-verification');
  };

  return (
    <AuthLayout
      title="Create Operator Account"
      subtitle="Register with your municipal department email."
    >
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <Input
          id="fullName"
          label="Full Name"
          placeholder="e.g. Priya Sharma"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          required
        />
        <div className="sc-input-group">
          <label htmlFor="department" className="sc-label">
            Department
          </label>
          <select
            id="department"
            className="sc-input"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
          >
            <option>Traffic &amp; Mobility</option>
            <option>Public Safety</option>
            <option>Utilities &amp; Grid</option>
            <option>City Administration</option>
          </select>
        </div>
        <Input
          id="regEmail"
          label="Official Email"
          type="email"
          placeholder="name@smartcity360.gov"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <Input
          id="regPassword"
          label="Password"
          type="password"
          placeholder="Minimum 12 characters"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <Button type="submit" style={{ width: '100%', marginTop: 6 }}>
          <UserPlus size={16} /> Register &amp; Verify
        </Button>
      </form>
      <div style={{ marginTop: 18, textAlign: 'center', fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
        Already registered?{' '}
        <Link to="/login" style={{ color: 'var(--color-primary)', fontWeight: 500 }}>
          Sign in
        </Link>
      </div>
    </AuthLayout>
  );
}
