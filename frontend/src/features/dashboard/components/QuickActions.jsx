
import {
  UserPlus,
  CalendarPlus,
  Search,
  ArrowRight,
} from 'lucide-react';

const actions = [
  {
    id: 'register',
    title: 'Register Patient',
    description: 'Add a new patient record',
    icon: UserPlus,
    page: 'Patients',
    color: 'teal',
  },
  {
    id: 'booking',
    title: 'Book Appointment',
    description: 'Schedule a patient visit',
    icon: CalendarPlus,
    page: 'Appointments',
    color: 'blue',
  },
  {
    id: 'search',
    title: 'Find Patient',
    description: 'Open patient management',
    icon: Search,
    page: 'Patients',
    color: 'purple',
  },
];

function QuickActions({ onNavigate }) {
  return (
    <section className="dashboard-panel">
      <div className="panel-header">
        <div>
          <h2>Quick Actions</h2>
          <p>Common receptionist tasks</p>
        </div>
      </div>

      <div className="quick-actions-list">
        {actions.map((action) => {
          const Icon = action.icon;

          return (
            <button
              className="quick-action-button"
              key={action.id}
              type="button"
              onClick={() => onNavigate(action.page)}
            >
              <span className={`quick-action-icon action-${action.color}`}>
                <Icon size={19} />
              </span>

              <span className="quick-action-content">
                <strong>{action.title}</strong>
                <small>{action.description}</small>
              </span>

              <ArrowRight className="quick-action-arrow" size={17} />
            </button>
          );
        })}
      </div>
    </section>
  );
}

export default QuickActions;
