import { createBrowserRouter } from 'react-router-dom';
import { MainLayout } from '@/components/layout';

// Lazy load pages for code splitting
import { DashboardPage } from '@/features/dashboard';
import { PlanningPage } from '@/features/planning';
import { HistoryPage } from '@/features/history';
import { LocationsPage } from '@/features/locations';
import { SettingsPage } from '@/features/settings';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <DashboardPage />,
      },
      {
        path: 'planning',
        element: <PlanningPage />,
      },
      {
        path: 'history',
        element: <HistoryPage />,
      },
      {
        path: 'locations',
        element: <LocationsPage />,
      },
      {
        path: 'settings',
        element: <SettingsPage />,
      },
    ],
  },
]);
