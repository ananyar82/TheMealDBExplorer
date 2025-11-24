import Home from './pages/Home';
import MealDetailPage from './pages/MealDetailPage';
import type { ReactNode } from 'react';

interface RouteConfig {
  name: string;
  path: string;
  element: ReactNode;
  visible?: boolean;
}

const routes: RouteConfig[] = [
  {
    name: 'Home',
    path: '/',
    element: <Home />
  },
  {
    name: 'Meal Detail',
    path: '/meal/:id',
    element: <MealDetailPage />
  }
];

export default routes;