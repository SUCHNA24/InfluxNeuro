import { Outlet } from 'react-router-dom';
import { Suspense, useState } from 'react';
import { Sidebar } from '../Sidebar/Sidebar';
import { Topbar } from '../Topbar/Topbar';
import { MobileOverlay } from '../MobileOverlay/MobileOverlay';
import './Layout.css';

function LoadingFallback() {
  return (
    <div className="loading-fallback" role="status" aria-live="polite">
      <div className="loading-spinner" aria-hidden="true" />
      <span>Loading...</span>
    </div>
  );
}

export function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="app-shell">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <MobileOverlay isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <main className="main-content">
        <Topbar onMenuClick={() => setSidebarOpen(true)} />
        <Suspense fallback={<LoadingFallback />}>
          <Outlet />
        </Suspense>
      </main>
    </div>
  );
}