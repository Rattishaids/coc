import { createBrowserRouter, Navigate } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { AgentsPage } from '@/pages/AgentsPage';
import { BattlePage } from '@/pages/BattlePage';
import { DashboardPage } from '@/pages/DashboardPage';
import { HistoryPage } from '@/pages/HistoryPage';
import { RaidPage } from '@/pages/RaidPage';
import { SettingsPage } from '@/pages/SettingsPage';
import { VillagePage } from '@/pages/VillagePage';

export const appRouter = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <Navigate to="/dashboard" replace />,
      },
      {
        path: 'dashboard',
        element: <DashboardPage />,
      },
      {
        path: 'battle',
        element: <BattlePage />,
      },
      {
        path: 'village',
        element: <VillagePage />,
      },
      {
        path: 'agents',
        element: <AgentsPage />,
      },
      {
        path: 'raid',
        element: <RaidPage />,
      },
      {
        path: 'history',
        element: <HistoryPage />,
      },
      {
        path: 'settings',
        element: <SettingsPage />,
      },
      {
        path: '*',
        element: <Navigate to="/dashboard" replace />,
      },
    ],
  },
]);
