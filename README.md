# DayDock — Smart Event Scheduler & Manager

A production-deployed, full-stack event scheduling, milestone tracking, and privacy-first AI schedule assistant platform. Built with **Spring Boot 3.4.1** (Java 17, Spring Security + JWT, Google OAuth 2.0, AES-256-GCM encryption, Resend API, Google Gemini API) and **React 19** (Vite 8, Tailwind CSS v4, Framer Motion), hosted on **Vercel**, **Render**, and **TiDB Cloud**.

**Live Demo:** [daydock-seven.vercel.app](https://daydock-seven.vercel.app)

## Tech Stack
- **Backend:** Java 17, Spring Boot 3.4.1, Spring Security (stateless JWT + Google OAuth 2.0, BCrypt), Spring Data JPA, Spring Scheduling (`@Scheduled`), Lombok, Springdoc OpenAPI / Swagger UI
- **Frontend:** React 19, Vite 8, Tailwind CSS v4, React Router v7, `@react-oauth/google`, Framer Motion, Recharts, Lucide React
- **Database:** TiDB Cloud (MySQL 8 compatible)
- **Notifications:** Resend HTTP API via Spring `RestClient`
- **AI:** Google Gemini API (`gemini-3.5-flash-lite`) via Spring Boot `RestClient`
- **Deployment:** Vercel (Frontend), Render (Dockerized Backend), TiDB Cloud (Database)

## Features
- **Stateless JWT & Google OAuth 2.0 Authentication:** Register/login with strict email validation and BCrypt password hashing, or sign in seamlessly with Google (`GoogleIdTokenVerifier` server-side verification). Supports profile username updates and password changes.
- **Automated Email Reminders:** Background Spring `@Scheduled` job sends transactional email reminders via the **Resend HTTP API** at user-selected intervals (`15 minutes`, `1 hour`, or `1 day` before an event). For private events, reminder emails automatically mask sensitive titles and details.
- **Events CRUD & Calendar:** Full CRUD with an interactive Apple-style Calendar Date Picker, 12-hour AM/PM time picker, monthly calendar view, reminder badges, and category/priority/status filtering.
- **Private Events (AES-256-GCM):** Optional `isPrivate` toggle encrypts `title`, `description`, and `location` at rest in the database using random IVs and masks them in the UI by default.
- **Milestones CRUD:** User-controlled `0%–100%` progress slider, inline card updates, "Mark Done" shortcut, and automatic status syncing (`COMPLETED` at `100%`).
- **Privacy-First AI Schedule Assistant:** Floating Liquid Glass chat assistant backed by Gemini (`gemini-3.5-flash-lite`). Private events are **never** sent to the LLM—only their count is shared.
- **Dashboard Aggregation:** Summary metric cards, Next Up live countdown banner, Today's Events, Upcoming Events, Mini Calendar, and Event Distribution chart.

## Deployment Architecture
| Layer | Provider | Details |
| :--- | :--- | :--- |
| **Frontend** | Vercel | React + Vite production build (`https://daydock-seven.vercel.app`) |
| **Backend** | Render | Dockerized Spring Boot REST API with `CORS_ALLOWED_ORIGINS` and `TZ=Asia/Kolkata` |
| **Database** | TiDB Cloud | Serverless MySQL-compatible database over TLS |
| **Email** | Resend | HTTP-based transactional reminder delivery |

## API Endpoints

Swagger UI (local): `http://localhost:8080/swagger-ui.html`

| Module | Method | Endpoint | Access |
| :--- | :--- | :--- | :--- |
| **Health** | `GET` | `/api/health` | Public |
| **Auth** | `POST` | `/api/auth/register` | Public |
| **Auth** | `POST` | `/api/auth/login` | Public |
| **Auth** | `POST` | `/api/auth/google` | Public |
| **Users** | `PUT` | `/api/users/profile` | Authenticated |
| **Users** | `PUT` | `/api/users/password` | Authenticated |
| **Events** | `GET`, `POST` | `/api/events` | Authenticated |
| **Events** | `GET`, `PUT`, `DELETE` | `/api/events/{id}` | Authenticated |
| **Milestones** | `GET`, `POST` | `/api/milestones` | Authenticated |
| **Milestones** | `GET`, `PUT`, `DELETE` | `/api/milestones/{id}` | Authenticated |
| **Dashboard** | `GET` | `/api/dashboard` | Authenticated |
| **AI Assistant** | `POST` | `/api/assistant/query` | Authenticated |

## Getting Started

### Prerequisites
- Java 17+
- Maven
- Node.js 18+
- MySQL 8+ (or TiDB Cloud)

### Backend Setup & Run
1. Create the MySQL database (or let Hibernate auto-create it):
   ```sql
   CREATE DATABASE daydock;
2. Configure src/main/resources/application.properties (or set the corresponding environment variables in production):
   spring.application.name=daydock-backend
   spring.datasource.url=jdbc:mysql://localhost:3306/daydock?createDatabaseIfNotExist=true
   spring.datasource.username=YOUR_MYSQL_USERNAME
   spring.datasource.password=YOUR_MYSQL_PASSWORD
   spring.jpa.hibernate.ddl-auto=update

   app.jwt.secret=${JWT_SECRET}
   app.encryption.secret=${ENCRYPTION_SECRET}
   google.client-id=${GOOGLE_CLIENT_ID:}
   resend.api.key=${RESEND_API_KEY:}
   mail.from.email=${MAIL_FROM_EMAIL:onboarding@resend.dev}
   app.frontend.url=${FRONTEND_URL:http://localhost:5173}
   cors.allowed.origins=${CORS_ALLOWED_ORIGINS:http://localhost:5173}

   gemini.api.key=${GEMINI_API_KEY:}
   gemini.model=gemini-3.5-flash-lite

3. Run the backend:
   mvn spring-boot:run

### Frontend Setup & Run
1. Create a frontend/.env file:
   VITE_API_BASE_URL=http://localhost:8080
   VITE_GOOGLE_CLIENT_ID=YOUR_GOOGLE_OAUTH_WEB_CLIENT_ID

2. Install dependencies and start the dev server:
   npm --prefix frontend install
   npm --prefix frontend run dev
The app starts on http://localhost:5173.

### Author
Naveenraju Selvaraju — @naveenrajnr16

---

### What was updated:
* Added the **Live Demo** link ('https://daydock-seven.vercel.app`) right at the top.
* Added **Google OAuth 2.0**, **Automated Email Reminders (Resend + `@Scheduled`)**, and the **Deployment Architecture** table (Vercel, Render, TiDB Cloud, Resend).
* Added `/api/health` and `/api/auth/google` to the API table.
* Updated the backend and frontend setup blocks with all the new environment variables (`GOOGLE_CLIENT_ID`, `RESEND_API_KEY`, `VITE_API_BASE_URL`, `VITE_GOOGLE_CLIENT_ID`, etc.).

