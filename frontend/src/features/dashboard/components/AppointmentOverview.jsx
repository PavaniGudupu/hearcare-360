
import { CalendarDays } from 'lucide-react';
import { appointments } from '../data/dashboardMockData';

const statusLabels = {
  completed: 'Completed',
  'checked-in': 'Checked in',
  'in-progress': 'In progress',
  confirmed: 'Confirmed',
  cancelled: 'Cancelled',
};

function AppointmentOverview() {
  return (
    <section className="dashboard-panel">
      <div className="panel-header">
        <div>
          <h2>Today's Appointments</h2>
          <p>Overview of scheduled appointments</p>
        </div>

        <CalendarDays size={21} />
      </div>

      <div className="table-wrapper">
        <table className="appointment-table">
        <caption className="sr-only">Today's appointment schedule</caption>
          <thead>
            <tr>
              <th>Time</th>
              <th>Patient</th>
              <th>Service</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {appointments.map((appointment) => (
              <tr key={appointment.id}>
                <td>{appointment.time}</td>
                <td className="patient-name">
                  {appointment.patientName}
                </td>
                <td>{appointment.service}</td>
                <td>
                  <span
                    className={`status-badge status-${appointment.status}`}
                  >
                    {statusLabels[appointment.status]}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default AppointmentOverview;
