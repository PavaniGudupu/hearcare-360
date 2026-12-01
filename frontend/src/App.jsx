import { useState } from 'react';
import { Menu } from 'lucide-react';
import Sidebar from './components/layout/Sidebar';
import DashboardPage from './features/dashboard/pages/DashboardPage';
import './App.css';

function App() {
  const [activePage, setActivePage] = useState('Dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="app-layout">
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <main className="main-content">
        <header className="mobile-header">
          <button
            className="mobile-menu-button"
            onClick={() => setIsSidebarOpen(true)}
            aria-label="Open navigation"
          >
            <Menu size={24} />
          </button>

          <h2>HearCare <span>360</span></h2>
        </header>

        <div className="page-content">
          {activePage === 'Dashboard' ? (
            <DashboardPage onNavigate={setActivePage} />
          ) : (
            <>
              <h1>{activePage}</h1>
              <p>This section is under development.</p>
            </>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
