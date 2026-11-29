import {
  LayoutDashboard,
  Users,
  CalendarDays,
  Receipt,
  BarChart3,
  X,
} from 'lucide-react';

import './Sidebar.css';

function Sidebar({ activePage, setActivePage, isOpen, onClose }) {
  const menuItems = [
    { label: 'Dashboard', icon: LayoutDashboard },
    { label: 'Patients', icon: Users },
    { label: 'Appointments', icon: CalendarDays },
    { label: 'Billing & Invoices', icon: Receipt },
    { label: 'Reports', icon: BarChart3 },
  ];

  function handleNavigation(page) {
    setActivePage(page);
    onClose();
  }

  return (
    <>
      <aside className={`sidebar ${isOpen ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <div className="brand-icon">H</div>
          <div>
            <h2>HearCare <span>360</span></h2>
            <p>CLINIC MANAGEMENT</p>
          </div>

          <button className="sidebar-close" onClick={onClose} aria-label="Close menu">
            <X size={22} />
          </button>
        </div>

        <p className="nav-heading">WORKSPACE</p>

        <nav className="sidebar-nav">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.label}
                className={`nav-item ${activePage === item.label ? 'active' : ''}`}
                onClick={() => handleNavigation(item.label)}
              >
                <Icon size={19} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </aside>

      {isOpen && (
        <button
          className="sidebar-overlay"
          onClick={onClose}
          aria-label="Close navigation"
        />
      )}
    </>
  );
}

export default Sidebar;
