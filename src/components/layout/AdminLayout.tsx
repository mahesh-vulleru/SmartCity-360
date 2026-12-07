import { useState } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  TrafficCone,
  Trash2,
  Droplets,
  MessageSquareWarning,
  Map,
  Bell,
  Menu,
  X,
  Building2,
  ChevronRight,
  LogOut,
  User,
  Settings,
  Search,
} from 'lucide-react';
import './AdminLayout.css';
import { Badge } from '../ui/Badge';

const NAV_ITEMS = [
  { to: '/admin/overview', label: 'City Overview', icon: LayoutDashboard },
  { to: '/admin/traffic', label: 'Traffic & Mobility', icon: TrafficCone },
  { to: '/admin/waste', label: 'Waste Management', icon: Trash2 },
  { to: '/admin/water', label: 'Water & Utilities', icon: Droplets },
  { to: '/admin/complaints', label: 'Citizen Complaints', icon: MessageSquareWarning },
  { to: '/admin/gis-iot', label: 'GIS & IoT Center', icon: Map },
];

const NOTIFICATIONS = [
  { id: 1, title: 'Junction 14 Signal Fault', time: '2m ago', level: 'danger' as const },
  { id: 2, title: 'Ward 4 Peak Load Warning', time: '14m ago', level: 'warning' as const },
  { id: 3, title: 'Sensor Sync Completed', time: '1h ago', level: 'success' as const },
];

export function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const segments = location.pathname.split('/').filter(Boolean);

  return (
    <div className="admin-shell">
      <div
        className={`admin-backdrop ${sidebarOpen ? 'open' : ''}`}
        onClick={() => setSidebarOpen(false)}
      />

      <aside className={`admin-sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '4px 8px 20px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div
              style={{
                width: 34,
                height: 34,
                borderRadius: 8,
                background: 'var(--color-primary)',
                display: 'grid',
                placeItems: 'center',
                color: '#fff',
              }}
            >
              <Building2 size={18} />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>SmartCity 360</div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Command Center</div>
            </div>
          </div>
          <button
            type="button"
            className="sc-btn-ghost admin-mobile-toggle"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
          >
            <X size={18} />
          </button>
        </div>

        <nav style={{ display: 'flex', flexDirection: 'column', gap: 4, flex: 1 }}>
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) => `admin-nav-link ${isActive ? 'active' : ''}`}
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div
          style={{
            padding: 12,
            borderRadius: 'var(--radius-md)',
            background: 'var(--bg-canvas)',
            border: '1px solid var(--border-subtle)',
            fontSize: '0.75rem',
            color: 'var(--text-secondary)',
          }}
        >
          <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>System Status</div>
          <div style={{ marginTop: 4, display: 'flex', alignItems: 'center', gap: 6 }}>
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: 'var(--color-success)',
              }}
            />
            All 184 IoT nodes online
          </div>
        </div>
      </aside>

      <div className="admin-main">
        <header className="admin-topbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <button
              type="button"
              className="sc-btn-ghost admin-mobile-toggle"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar"
            >
              <Menu size={20} />
            </button>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                fontSize: '0.8125rem',
                color: 'var(--text-secondary)',
              }}
            >
              <span>SmartCity</span>
              {segments.map((seg) => (
                <span key={seg} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <ChevronRight size={14} />
                  <span style={{ textTransform: 'capitalize', color: 'var(--text-primary)' }}>
                    {seg}
                  </span>
                </span>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12, position: 'relative' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                background: 'var(--bg-canvas)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-md)',
                padding: '6px 10px',
              }}
            >
              <Search size={15} style={{ color: 'var(--text-muted)' }} />
              <input
                placeholder="Search wards, sensors..."
                style={{
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  color: 'var(--text-primary)',
                  fontSize: '0.8125rem',
                  width: 160,
                }}
              />
            </div>

            <button
              type="button"
              className="sc-btn sc-btn-ghost"
              style={{ padding: 8, position: 'relative' }}
              onClick={() => {
                setNotifOpen((v) => !v);
                setProfileOpen(false);
              }}
              aria-label="Notifications"
            >
              <Bell size={18} />
              <span
                style={{
                  position: 'absolute',
                  top: 6,
                  right: 6,
                  width: 7,
                  height: 7,
                  borderRadius: '50%',
                  background: 'var(--color-danger)',
                }}
              />
            </button>

            <button
              type="button"
              className="sc-btn sc-btn-secondary"
              style={{ padding: '6px 10px' }}
              onClick={() => {
                setProfileOpen((v) => !v);
                setNotifOpen(false);
              }}
            >
              <User size={16} />
              <span style={{ fontSize: '0.8125rem' }}>Admin</span>
            </button>

            {notifOpen && (
              <div
                className="sc-card"
                style={{
                  position: 'absolute',
                  top: 48,
                  right: 84,
                  width: 300,
                  padding: 14,
                  zIndex: 50,
                  boxShadow: 'var(--shadow-lg)',
                }}
              >
                <div style={{ fontWeight: 600, fontSize: '0.875rem', marginBottom: 10 }}>
                  Live Alerts
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {NOTIFICATIONS.map((n) => (
                    <div
                      key={n.id}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        fontSize: '0.8125rem',
                      }}
                    >
                      <div>
                        <div>{n.title}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                          {n.time}
                        </div>
                      </div>
                      <Badge variant={n.level}>{n.level}</Badge>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {profileOpen && (
              <div
                className="sc-card"
                style={{
                  position: 'absolute',
                  top: 48,
                  right: 0,
                  width: 200,
                  padding: 8,
                  zIndex: 50,
                  boxShadow: 'var(--shadow-lg)',
                }}
              >
                <button
                  type="button"
                  className="sc-btn sc-btn-ghost"
                  style={{ width: '100%', justifyContent: 'flex-start' }}
                  onClick={() => setProfileOpen(false)}
                >
                  <Settings size={15} /> Preferences
                </button>
                <button
                  type="button"
                  className="sc-btn sc-btn-ghost"
                  style={{ width: '100%', justifyContent: 'flex-start', color: 'var(--color-danger)' }}
                  onClick={() => navigate('/login')}
                >
                  <LogOut size={15} /> Sign Out
                </button>
              </div>
            )}
          </div>
        </header>

        <main className="admin-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
