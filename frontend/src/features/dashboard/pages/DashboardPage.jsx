
import {
  CalendarDays,
  Users,
  CheckCircle2,
  XCircle,
} from 'lucide-react';

import DashboardHeader from '../components/DashboardHeader';
import StatCard from '../components/StatCard';
import AppointmentOverview from '../components/AppointmentOverview';
import PatientQueue from '../components/PatientQueue';
import RecentActivity from '../components/RecentActivity';
import QuickActions from '../components/QuickActions';

import { dashboardStats } from '../data/dashboardMockData';
import '../styles/dashboard.css';

const statIcons = {
  appointments: CalendarDays,
  waiting: Users,
  completed: CheckCircle2,
  cancelled: XCircle,
};

const statColors = {
  appointments: 'blue',
  waiting: 'orange',
  completed: 'green',
  cancelled: 'red',
};

function DashboardPage({ onNavigate }) {
  return (
    <section className="dashboard-page">
      <DashboardHeader />

      <div className="dashboard-stats">
        {dashboardStats.map((stat) => (
          <StatCard
            key={stat.id}
            title={stat.title}
            value={stat.value}
            description={stat.description}
            icon={statIcons[stat.type]}
            color={statColors[stat.type]}
          />
        ))}
      </div>

      <div className="dashboard-lower-grid">
        <AppointmentOverview />
        <PatientQueue />
      </div>

      <div className="dashboard-bottom-grid">
        <RecentActivity />
        <QuickActions onNavigate={onNavigate} />
      </div>
    </section>
  );
}

export default DashboardPage;
