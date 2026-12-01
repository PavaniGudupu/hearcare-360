# HearCare 360 — Frontend

The frontend application for HearCare 360, a clinic management platform designed for hearing care clinics.

## Technology Stack

- React
- Vite
- JavaScript
- CSS
- Lucide React

## Development Setup

### Prerequisites

- Node.js
- npm

### Installation

From the `frontend` directory:

```bash
npm install
```

### Start Development Server

```bash
npm run dev
```

### Run Lint

```bash
npm run lint
```

### Production Build

```bash
npm run build
```

## Project Structure

```text
src/
├── assets/
├── components/
│   ├── common/
│   └── layout/
├── data/
├── features/
│   ├── dashboard/
│   ├── patients/
│   ├── appointments/
│   ├── billing/
│   └── ai-assistant/
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## Development Guidelines

- Build reusable React components.
- Keep feature-specific code inside its feature folder.
- Maintain responsive layouts.
- Validate all user inputs.
- Include loading, empty and error states where applicable.
- Run lint and production build before submitting changes.
- Use feature branches and pull requests.
- Do not commit credentials, environment secrets or real patient information.

## Project Status

### Completed
- Frontend project foundation
- Responsive application layout and sidebar navigation
- Receptionist dashboard UI prototype
- Dashboard summary cards
- Appointment overview using demo data
- Patient queue using demo data
- Recent activity using demo data
- Quick-action navigation to unfinished sections

### In Progress
- Patient management
- Appointment management
- Billing and invoices
- AI assistant

### Not Yet Implemented
- Backend APIs
- PostgreSQL database integration
- Authentication and role-based access
- Persistent application data
- Production AI integration

## Demo Data and Privacy

- Dashboard information currently comes from local mock data.
- Patient names and appointment records are fictional demonstration data.
- Do not enter real patient information or credentials.
- Do not use this prototype as a production clinic system.

## Important

This project is under development. Do not use real patient information in development or demonstration environments.
