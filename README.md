# DayDock — Smart Event Scheduler & Manager

A full-stack event scheduling, milestone tracking, and privacy-first AI schedule assistant platform (**DayDock**), built with **Spring Boot 3.4.1** (Java 17, Spring Security + JWT, AES-256-GCM encryption, Google Gemini API, MySQL) and **React 19** (Vite 8, Tailwind CSS v4, Framer Motion).

## Tech Stack
- **Backend:** Java 17, Spring Boot 3.4.1, Spring Security (stateless JWT, BCrypt), Spring Data JPA, MySQL, Lombok, Springdoc OpenAPI / Swagger UI
- **Frontend:** React 19, Vite 8, Tailwind CSS v4, React Router v7, Framer Motion, Recharts, Lucide React
- **AI:** Google Gemini API (`gemini-3.5-flash-lite`) via Spring Boot `RestClient`

## Features
- **Stateless JWT Authentication:** Register, login, profile username updates (email locked), and BCrypt password changes.
- **Events CRUD & Calendar:** Full CRUD with interactive Apple-style Calendar Date Picker, 12-hour AM/PM time picker, monthly calendar view, and category/priority/status filtering.
- **Private Events (AES-256-GCM):** Optional `isPrivate` toggle encrypts `title`, `description`, and `location` at rest in MySQL with random IVs and masks them in the UI by default.
- **Milestones CRUD:** User-controlled `0%–100%` progress slider, inline card updates, "Mark Done" shortcut, and automatic status syncing (`COMPLETED` at `100%`).
- **Privacy-First AI Schedule Assistant:** Floating Liquid Glass chat assistant backed by Gemini (`gemini-3.5-flash-lite`). Private events are **never** sent to the LLM—only their count is shared.
- **Dashboard Aggregation:** Summary metric cards, Next Up live countdown banner, Today's Events, Upcoming Events, Mini Calendar, and Event Distribution chart.

## API Endpoints

Swagger UI: `http://localhost:8080/swagger-ui.html`

| Module | Method | Endpoint | Access |
| :--- | :--- | :--- | :--- |
| **Auth** | `POST` | `/api/auth/register` | Public |
| **Auth** | `POST` | `/api/auth/login` | Public |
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
- MySQL 8+

### Backend Setup & Run
1. Create the MySQL database (or let Hibernate auto-create it):
   ```sql
   CREATE DATABASE daydock;
   ```

2. Configure `src/main/resources/application.properties` (see `application.properties.example`):
   ```properties
   spring.application.name=daydock-backend
   spring.datasource.url=jdbc:mysql://localhost:3306/daydock?createDatabaseIfNotExist=true
   spring.datasource.username=YOUR_MYSQL_USERNAME
   spring.datasource.password=YOUR_MYSQL_PASSWORD
   spring.jpa.hibernate.ddl-auto=update

   app.jwt.secret=YOUR_256_BIT_BASE64_SECRET
   app.encryption.secret=YOUR_STRONG_AES_SECRET
   gemini.api.key=${GEMINI_API_KEY:}
   gemini.model=gemini-3.5-flash-lite
   ```

3. Run the backend (optionally setting `GEMINI_API_KEY` for the AI assistant):
   ```powershell
   $env:GEMINI_API_KEY = 'YOUR_GEMINI_API_KEY'
   mvn spring-boot:run
   ```
   The API starts on `http://localhost:8080`.

### Frontend Setup & Run
```powershell
npm --prefix frontend install
npm --prefix frontend run dev
```
The app starts on `http://localhost:5173`.

## Author
Naveenraju Selvaraju — [@naveenrajnr16](https://github.com/naveenrajnr16)
