# Dental Demo

A full-stack starter project with a **Spring Boot** backend (`backend/`) and a **React + Vite + Tailwind CSS** frontend (`frontend/`).

## Project Structure

```text
DEMO-dental/
├── backend/                 # Spring Boot 3 (Java 21, Maven)
│   ├── pom.xml
│   └── src/
│       ├── main/java/com/dental/demo/
│       │   ├── DentalDemoApplication.java
│       │   └── controller/HealthController.java
│       └── main/resources/application.properties
├── frontend/                # React 19 + Vite + Tailwind CSS v4
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── App.jsx
│       ├── index.css
│       └── main.jsx
└── README.md
```

## Prerequisites

- **Java 21** (e.g., Temurin 21)
- **Maven 3.9+**
- **Node.js 20+** and **npm**

## Getting Started

### 1. Run the Backend (Spring Boot)

```bash
cd backend
mvn spring-boot:run
```

The API starts on `http://localhost:8080`.
- Health endpoint: `GET http://localhost:8080/api/health`
- Actuator health: `GET http://localhost:8080/actuator/health`

To run backend tests:

```bash
cd backend
mvn test
```

### 2. Run the Frontend (React + Tailwind CSS)

```bash
cd frontend
npm install
npm run dev
```

The dev server starts on `http://localhost:5173` and proxies `/api/*` requests to `http://localhost:8080`.

To build for production:

```bash
cd frontend
npm run build
```
