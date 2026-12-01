import { UsersRound, Clock3 } from 'lucide-react';
import { patientQueue } from '../data/dashboardMockData';

function PatientQueue() {
  return (
    <section className="dashboard-panel" aria-label="Patient queue">
      <div className="panel-header">
        <div>
          <h2>Patient Queue</h2>
          <p>Current consultation queue</p>
        </div>

        <UsersRound size={21} />
      </div>

      <div className="queue-list">
        {patientQueue.length > 0 ? (
          patientQueue.map((patient, index) => (
            <article className="queue-item" key={patient.id}>
              <div className="queue-number">
                {index + 1}
              </div>

              <div className="queue-patient-info">
                <h3>{patient.patientName}</h3>

                <p>
                  <Clock3 size={14} />
                  {patient.appointmentTime}
                </p>
              </div>

              <span
                className={`status-badge queue-status-${patient.status}`}
              >
                {patient.status === 'waiting'
                  ? 'Waiting'
                  : 'In consultation'}
              </span>
            </article>
          ))
        ) : (
          <p className="empty-queue">
            No patients are currently in the queue.
          </p>
        )}
      </div>
    </section>
  );
}

export default PatientQueue;
