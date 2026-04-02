import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import { AppProvider } from './context/AppContext';

// Simple router
import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';
import Insights from './pages/Insights';

function AppContent() {
  const [currentPath, setCurrentPath] = useState('dashboard');

  const renderPage = () => {
    switch (currentPath) {
      case 'dashboard':
        return <Dashboard />;
      case 'transactions':
        return <Transactions />;
      case 'insights':
        return <Insights />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="app-container">
      <Sidebar currentPath={currentPath} setCurrentPath={setCurrentPath} />
      <main className="main-content">
        {renderPage()}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
