# EventSphere-Backend
EventSphere - Smart Event Scheduler & Manager

A RESTful backend service powering **EventSphere**, built with Spring Boot 3.4.1, Java 17, Spring Security (JWT), and MySQL. Follows a layered architecture (Controller, Service, Repository) with interactive OpenAPI/Swagger documentation.

## Tech Stack
- **Language:** Java 17
- **Framework:** Spring Boot 3.4.1
- **Security:** Spring Security, Stateless JWT (`jjwt` 0.12.6), BCrypt
- **Database:** MySQL, Spring Data JPA
- **Utilities & Docs:** Lombok, Springdoc OpenAPI / Swagger UI

## Features
- **Stateless JWT Authentication:** User registration, login, BCrypt password hashing, and profile/password management.
- **Events CRUD:** Create, retrieve, update, and delete scheduled events scoped to the authenticated user.
- **Milestones CRUD:** Track long-term goals with `0%–100%` progress validation and automatic completion status syncing.
- **Dashboard Aggregation:** Single-endpoint summary of event counts, upcoming deadlines, and milestone stats.
- **CORS & API Docs:** Pre-configured CORS for local React/Vite clients (`localhost:3000`, `localhost:5173`) and Swagger UI.

## API Endpoints

Swagger UI: `http://localhost:8080/swagger-ui.html`

| Module | Method | Endpoint | Access |
| :--- | :--- | :--- | :--- |
| **Auth** | `POST` | `/api/auth/register` | Public |
| **Auth** | `POST` | `/api/auth/login` | Public |
| **Events** | `GET`, `POST` | `/api/events` | Authenticated |
| **Events** | `GET`, `PUT`, `DELETE` | `/api/events/{id}` | Authenticated |
| **Milestones** | `GET`, `POST` | `/api/milestones` | Authenticated |
| **Milestones** | `GET`, `PUT`, `DELETE` | `/api/milestones/{id}` | Authenticated |
| **Dashboard** | `GET` | `/api/dashboard` | Authenticated |

## Getting Started

### Prerequisites
- Java 17+
- Maven
- MySQL 8+

### Setup & Run
1. Clone the repository:
   ```bash
   git clone [https://github.com/naveenrajnr16/EventSphere-Backend.git](https://github.com/naveenrajnr16/EventSphere-Backend.git)
   cd EventSphere-Backend

1. Create the MySQL database:
    CREATE DATABASE eventsphere;

2. Configure src/main/resources/application.properties:
    spring.datasource.url=jdbc:mysql://localhost:3306/eventsphere
    spring.datasource.username=YOUR_MYSQL_USERNAME
    spring.datasource.password=YOUR_MYSQL_PASSWORD
    spring.jpa.hibernate.ddl-auto=update

    jwt.secret=YOUR_256_BIT_SECRET_KEY
    jwt.expiration=86400000

3. Run the application:
    mvn spring-boot:run

    The server will start on http://localhost:8080.

Author
Naveenraju Selvaraju — @naveenrajnr16