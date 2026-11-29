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

Frontend foundation in progress.

## Important

This project is under development. Do not use real patient information in development or demonstration environments.
