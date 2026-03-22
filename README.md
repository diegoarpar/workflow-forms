# Workflow Forms

Frontend application for managing workflow forms built with Next.js, React, and Form.io.

## Tech Stack

- **Framework:** Next.js 15 (Turbopack)
- **UI:** React 19, MUI (Material UI), Tailwind CSS
- **Forms:** Form.io (`@formio/react`, `@formio/js`, `@formio/core`)
- **Language:** TypeScript

## Getting Started

### Prerequisites

Ensure the following backend services are running:

| Service           | Default URL                  |
|-------------------|------------------------------|
| Authentication    | http://localhost:8080        |
| Administration    | http://localhost:8081        |
| Workflow Manager  | http://localhost:8082        |
| Forms Manager     | http://localhost:8083        |
| File Manager      | http://localhost:8084        |

### Install dependencies

```bash
npm install
```

### Run development server

```bash
npm run dev
```

The app runs at [http://localhost:3020](http://localhost:3020).

### Build for production

```bash
npm run build
npm run start
```

## Project Structure

```
src/app/
├── api/           # Service layer (auth, forms, users, tenants, workflows)
├── config/        # URL configuration for backend services
├── feature/       # UI feature components (login, portal, form, workflow)
├── pages/         # Next.js page routes
└── page.tsx       # Root page
```
