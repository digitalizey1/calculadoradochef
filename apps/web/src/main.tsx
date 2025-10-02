import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './styles/index.css';
import AppLayout from './pages/_layout/AppLayout';
import LoginPage from './pages/LoginPage';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { AppStateProvider } from './context/AppStateContext';
import EventPage from './pages/EventPage';
import TeamPage from './pages/TeamPage';
import FoodsPage from './pages/FoodsPage';
import DrinksPage from './pages/DrinksPage';
import GarnishesPage from './pages/GarnishesPage';
import TablesPage from './pages/TablesPage';
import OperationalPage from './pages/OperationalPage';
import ResultsPage from './pages/ResultsPage';
import OrcamentosPage from './pages/OrcamentosPage';
import HomePage from './pages/HomePage';

// Aplicar tema light globalmente - SEMPRE light na tela de login
console.log('☀️ Main: Aplicando tema light globalmente');

// Função para aplicar tema light
function applyLightTheme() {
  try {
    document.documentElement.classList.remove('dark');
    document.documentElement.classList.add('light');
    document.documentElement.style.backgroundColor = '#ffffff';
    document.documentElement.style.color = '#000000';
    document.body.style.backgroundColor = '#ffffff';
    document.body.style.color = '#000000';
  } catch (error) {
    console.error('❌ Main: Erro ao aplicar tema light:', error);
  }
}

// Aplicar imediatamente
applyLightTheme();

// Aplicar novamente após um pequeno delay para garantir
setTimeout(applyLightTheme, 100);

const router = createBrowserRouter([
  { path: '/login', element: <LoginPage /> },
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'event', element: <EventPage /> },
      { path: 'team', element: <TeamPage /> },
      { path: 'foods', element: <FoodsPage /> },
      { path: 'drinks', element: <DrinksPage /> },
      { path: 'garnishes', element: <GarnishesPage /> },
      { path: 'tables', element: <TablesPage /> },
      { path: 'operational', element: <OperationalPage /> },
      { path: 'results', element: <ResultsPage /> },
      { path: 'orcamentos', element: <OrcamentosPage /> },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ThemeProvider>
      <AuthProvider>
        <AppStateProvider>
          <RouterProvider router={router} />
        </AppStateProvider>
      </AuthProvider>
    </ThemeProvider>
  </React.StrictMode>
);
