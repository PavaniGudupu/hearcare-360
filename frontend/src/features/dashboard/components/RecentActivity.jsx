import {
  CalendarPlus,
  CheckCircle2,
  XCircle,
} from 'lucide-react';

import { recentActivities } from '../data/dashboardMockData';

const activityConfig = {
  appointment: {
    icon: CalendarPlus,
    label: 'Appointment',
    color: 'blue',
  },
  completed: {
    icon: CheckCircle2,
    label: 'Completed',
    color: 'green',
  },
  cancelled: {
    icon: XCircle,
    label: 'Cancelled',
    color: 'red',
  },
};

function RecentActivity() {
  return (
    <section className="dashboard-panel">
      <div className="panel-header">
        <div>
          <h2>Recent Activity</h2>
          <p>Latest updates from your clinic</p>
        </div>
      </div>

      <div className="activity-list">
        {recentActivities.length > 0 ? (
          recentActivities.map((activity) => {
            const config = activityConfig[activity.type];

            if (!config) {
              return null;
            }

            const Icon = config.icon;

            return (
              <article className="activity-item" key={activity.id}>
                <div className={`activity-icon activity-${config.color}`}>
                  <Icon size={17} />
                </div>

                <div className="activity-content">
                  <p>{activity.message}</p>
                  <span>{activity.time}</span>
                </div>
              </article>
            );
          })
        ) : (
          <p className="empty-queue">No recent activity.</p>
        )}
      </div>
    </section>
  );
}

export default RecentActivity;
