
export const appointments = [
  {
    id: 'APT-1001',
    patientName: 'Arjun Kumar',
    time: '09:00 AM',
    service: 'Hearing Consultation',
    status: 'completed',
  },
  {
    id: 'APT-1002',
    patientName: 'Meera Sharma',
    time: '09:30 AM',
    service: 'Hearing Assessment',
    status: 'checked-in',
  },
  {
    id: 'APT-1003',
    patientName: 'Rahul Verma',
    time: '10:00 AM',
    service: 'Follow-up Visit',
    status: 'in-progress',
  },
  {
    id: 'APT-1004',
    patientName: 'Priya Reddy',
    time: '10:30 AM',
    service: 'Hearing Consultation',
    status: 'confirmed',
  },
  {
    id: 'APT-1005',
    patientName: 'Kiran Rao',
    time: '11:00 AM',
    service: 'Hearing Assessment',
    status: 'cancelled',
  },
  {
    id: 'APT-1006',
    patientName: 'Sneha Patel',
    time: '11:30 AM',
    service: 'Follow-up Visit',
    status: 'confirmed',
  },
];

export const patientQueue = [
  {
    id: 'QUE-001',
    patientName: 'Meera Sharma',
    appointmentTime: '09:30 AM',
    status: 'waiting',
  },
  {
    id: 'QUE-002',
    patientName: 'Rahul Verma',
    appointmentTime: '10:00 AM',
    status: 'in-progress',
  },
];

export const recentActivities = [
  {
    id: 1,
    message: 'New appointment booked for Sneha Patel',
    time: '10 minutes ago',
    type: 'appointment',
  },
  {
    id: 2,
    message: 'Arjun Kumar appointment marked as completed',
    time: '25 minutes ago',
    type: 'completed',
  },
  {
    id: 3,
    message: 'Kiran Rao appointment was cancelled',
    time: '40 minutes ago',
    type: 'cancelled',
  },
];

export const dashboardStats = [
  {
    id: 1,
    title: "Today's Appointments",
    value: appointments.filter(
      (appointment) => appointment.status !== 'cancelled'
    ).length,
    description: 'All scheduled appointments',
    type: 'appointments',
  },
  {
    id: 2,
    title: 'Waiting Patients',
    value: patientQueue.filter(
      (patient) => patient.status === 'waiting'
    ).length,
    description: 'Patients awaiting consultation',
    type: 'waiting',
  },
  {
    id: 3,
    title: 'Completed',
    value: appointments.filter(
      (appointment) => appointment.status === 'completed'
    ).length,
    description: 'Completed appointments',
    type: 'completed',
  },
  {
    id: 4,
    title: 'Cancelled',
    value: appointments.filter(
      (appointment) => appointment.status === 'cancelled'
    ).length,
    description: 'Cancelled appointments',
    type: 'cancelled',
  },
];
