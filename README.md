# Reservedd — Event Discovery & Reservation Platform

**Discover. Connect. Experience.**

Reservedd is a full-stack event discovery and reservation platform designed to make finding, exploring, and booking events seamless. It brings event discovery, user authentication, and reservation management together in a modern, responsive application backed by a scalable and security-focused backend architecture.

Built with **React, TypeScript, Node.js, Express, and PostgreSQL**, Reservedd focuses on maintainable architecture, reliable data management, asynchronous processing, and secure authentication.

---

## Overview

Reservedd aims to provide a centralized platform where users can discover events, explore event details, and manage their reservations through an intuitive interface.

The application is designed with a clear separation between frontend, backend, database, caching, and background-processing responsibilities.

### Core Highlights

- **Event Discovery:** Browse and explore events through a clean, intuitive interface.
- **Event Details:** View event information, schedules, venues, and reservation options.
- **Authentication:** Secure user authentication with JWT and Google OAuth.
- **Reservation Management:** Designed to support event booking and reservation workflows.
- **Role-Based Access Control:** Authorization based on user roles and permissions.
- **Background Processing:** Asynchronous task processing using BullMQ and Redis.
- **Data Validation:** Schema-based validation using Zod.
- **Security First:** Multiple layers of application and API protection.

---

## Technology Stack

### Frontend

| Technology | Purpose |
|---|---|
| React | Component-based UI development |
| TypeScript | Static typing and maintainability |
| Vite | Fast development and build tooling |
| React Router | Client-side navigation |
| Tailwind CSS | Utility-first styling |
| shadcn/ui | Reusable and accessible UI components |
| TanStack Query | Server-state management and caching |
| Zustand | Lightweight client-state management |
| React Hook Form | Efficient form handling |
| Zod | Schema validation |
| Axios | HTTP communication with backend APIs |

### Backend

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | REST API development |
| TypeScript | Type-safe backend development |
| PostgreSQL | Relational database |
| pg | PostgreSQL connection and query management |
| Redis | Caching and background-job infrastructure |
| BullMQ | Distributed asynchronous job processing |
| JWT | Token-based authentication |
| Google OAuth | Third-party authentication |
| Bcrypt | Secure password hashing |
| Zod | Request and data validation |
| Pino | Structured application logging |

---

## System Architecture

Reservedd follows a modular client-server architecture that separates presentation, business logic, persistence, and asynchronous processing.

```mermaid
flowchart TD
    A["React + TypeScript Frontend"]
    B["Express REST API"]
    C["Authentication & Authorization"]
    D["Business Logic"]
    E[("PostgreSQL")]
    F[("Redis")]
    G["BullMQ Workers"]
    H["External Services"]

    A -->|"Axios / HTTP"| B
    B --> C
    C --> D
    D --> E
    D --> F
    F --> G
    G --> H
```

### Architectural Responsibilities

- **Frontend:** Handles user interaction, routing, forms, and server-state synchronization.
- **API Layer:** Processes incoming requests and coordinates application operations.
- **Authentication Layer:** Handles identity verification and access control.
- **Business Logic:** Manages application rules and reservation workflows.
- **PostgreSQL:** Provides persistent relational data storage.
- **Redis:** Supports caching and job-queue infrastructure.
- **BullMQ Workers:** Process asynchronous tasks outside the main request-response cycle.

---

## Security & Protection

Security is an important part of Reservedd's architecture.

The application incorporates multiple protection mechanisms to reduce common web application vulnerabilities and unauthorized access.

| Security Measure | Purpose |
|---|---|
| CORS | Controls cross-origin resource access |
| CSRF Protection | Protects against cross-site request forgery |
| XSS Protection | Reduces cross-site scripting risks |
| Rate Limiting | Restricts excessive API requests |
| Account Lockout | Helps mitigate repeated failed login attempts |
| RBAC | Enforces role-based access permissions |
| JWT | Supports authenticated API access |
| Bcrypt | Protects stored user passwords |
| Zod Validation | Validates incoming request data |

### Security Approach

- Validate and sanitize incoming data.
- Enforce authorization on protected endpoints.
- Apply appropriate authentication and session controls.
- Use secure password-hashing practices.
- Protect sensitive API operations.
- Keep secrets and credentials outside source control.
- Use structured logging for application observability.

---

## Project Structure

The project is organized to keep frontend and backend responsibilities separate.

```text
reservedd/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── stores/
│   │   ├── types/
│   │   └── App.tsx
│   └── package.json
│
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── middlewares/
│   │   ├── routes/
│   │   ├── data/
│   │   ├── lib/
│   │   ├── repository/
│   │   ├── queues/
│   │   ├── schemas/
│   │   ├── workers/
│   │   ├── utils/
│   │   ├── types/
│   │   └── server.ts
│   └── package.json
│
├── .gitignore
└── README.md
```

*This represents the recommended logical organization; adjust paths to match the actual repository.*

---

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js (LTS recommended)
- npm
- PostgreSQL
- Redis
- Git

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/reservedd.git

cd reservedd
```

### 2. Configure the frontend

```bash
cd client
npm install
```

Create a `.env` file:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the development server:

```bash
npm run dev
```

### 3. Configure the backend

```bash
cd server
npm install
```

Create a `.env` file:

```env
PORT=5000
NODE_ENV=development

DATABASE_URL=postgresql://USER:PASSWORD@localhost:5432/reservedd

REDIS_URL=redis://localhost:6379

JWT_SECRET=your_secure_secret
JWT_EXPIRES_IN=15m

GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

FRONTEND_URL=http://localhost:5173
```

Configure the database and Redis instances before starting the backend.

Start the backend using the development script configured in `package.json`.

> Environment variables are illustrative. Update them to match your actual configuration and authentication implementation. Never commit real credentials.

---

## Key Engineering Decisions

### 1. TypeScript Across the Stack

Using TypeScript on both frontend and backend provides stronger type safety, clearer contracts, and better maintainability as the application grows.

### 2. Separation of Client and Server State

TanStack Query handles remote server data, caching, and synchronization, while Zustand manages lightweight client-side state.

This separation helps avoid unnecessary complexity in global state management.

### 3. Schema-Based Validation

Zod provides a consistent validation approach across forms and backend request boundaries, helping maintain predictable data contracts.

### 4. Asynchronous Processing

Redis and BullMQ provide the foundation for processing background tasks independently of API request handling.

This architecture can support notifications, email delivery, and other time-consuming operations.

### 5. Relational Data Persistence

PostgreSQL provides reliable relational data storage, while `pg` enables direct database interaction from the Node.js backend.

### 6. Modular Backend Design

Separating controllers, services, routes, middleware, and validation logic makes application responsibilities easier to maintain, test, and extend.

---

## Future Improvements

Potential areas for further development include:

- Real-time event availability updates.
- Email and booking confirmation notifications.
- Payment gateway integration.
- Event organizer dashboard.
- Advanced event search and filtering.
- Event recommendations and personalization.
- Booking cancellation and refund workflows.
- Automated testing and CI/CD pipelines.
- Docker-based development and deployment.
- Application monitoring and performance optimization.

---

## Design Philosophy

Reservedd follows a minimalist design approach focused on clarity, accessibility, and usability.

The interface uses:

- Clean typography and visual hierarchy.
- Consistent spacing and reusable components.
- Responsive layouts across devices.
- Minimal visual distractions.
- Clear navigation and booking interactions.

---

## Author

**Prashant Bajracharya**

Full-Stack Developer

- GitHub: https://github.com/BuZZraa
- LinkedIn: www.linkedin.com/in/prashant-bajracharya-432a19282


**Reservedd — Make room for moments that matter.**
