import { createBrowserRouter, Navigate } from 'react-router-dom';
import { lazy } from 'react';

// Lazy-loaded page components for code splitting
const Layout = lazy(() => import('../components/Layout/Layout').then((m) => ({ default: m.Layout })));
const Home = lazy(() => import('../pages/Home/Home').then((m) => ({ default: m.Home })));
const MemoryLab = lazy(() => import('../pages/MemoryLab/MemoryLab').then((m) => ({ default: m.MemoryLab })));
const GamePreview = lazy(() => import('../pages/GamePreview/GamePreview').then((m) => ({ default: m.GamePreview })));
const AIBuddy = lazy(() => import('../pages/AIBuddy/AIBuddy').then((m) => ({ default: m.AIBuddy })));
const FirstAidRoom = lazy(() => import('../pages/FirstAidRoom/FirstAidRoom').then((m) => ({ default: m.FirstAidRoom })));
const MindCheck = lazy(() => import('../pages/MindCheck/MindCheck').then((m) => ({ default: m.MindCheck })));
const MindMotion = lazy(() => import('../pages/MindMotion/MindMotion').then((m) => ({ default: m.MindMotion })));
const MyGrowth = lazy(() => import('../pages/MyGrowth/MyGrowth').then((m) => ({ default: m.MyGrowth })));
const Support = lazy(() => import('../pages/Support/Support').then((m) => ({ default: m.Support })));
const Notifications = lazy(() => import('../pages/Notifications/Notifications').then((m) => ({ default: m.Notifications })));
const Explore = lazy(() => import('../pages/Explore/Explore').then((m) => ({ default: m.Explore })));
const Settings = lazy(() => import('../pages/Settings/Settings').then((m) => ({ default: m.Settings })));

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/first-aid', element: <FirstAidRoom /> },
      { path: '/memory-lab', element: <MemoryLab /> },
      { path: '/memory-lab/game/:game', element: <GamePreview /> },
      { path: '/ai-buddy', element: <AIBuddy /> },
      { path: '/brain-adventure', element: <Navigate to="/memory-lab" replace /> },
      { path: '/mind-check', element: <MindCheck /> },
      { path: '/mind-motion', element: <MindMotion /> },
      { path: '/my-growth', element: <MyGrowth /> },
      { path: '/support', element: <Support /> },
      { path: '/notifications', element: <Notifications /> },
      { path: '/explore', element: <Explore /> },
      { path: '/settings', element: <Settings /> },
    ],
  },
]);
