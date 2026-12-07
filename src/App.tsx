import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Card } from './components/ui/Card';
import { Badge } from './components/ui/Badge';

function DesignSystemHome() {
  return (
    <div style={{ padding: '40px', maxWidth: 960, margin: '0 auto' }}>
      <Card>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h1 style={{ margin: 0, fontSize: '1.5rem' }}>SmartCity 360 Design System</h1>
            <p style={{ margin: '8px 0 0', color: 'var(--text-secondary)' }}>
              Core tokens, typography, and UI primitives initialized.
            </p>
          </div>
          <Badge variant="success">Phase 01 Ready</Badge>
        </div>
      </Card>
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DesignSystemHome />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
