# touristspack-fullstack-app

A **full-stack Vodafone‑inspired web application** built with Next.js/React for the frontend and Spring Boot for the backend.  It is a holiday-themed replication of the Vodafone app, achieved during an internship at Vodafone Albania. It represents a mock-up of Vodafone web app, with custom adjustments.

## 📝 Overview

This repository contains two main directories:

- `tourists-pack-fe/` – the Next.js frontend
- `tourists-pack-be/` – the Spring Boot backend

The application lets users browse and purchase telecom packages, manage a cart, and perform account activation. It is designed to be run locally for development and can be deployed to a cloud provider when ready.

---

## 🚀 Getting Started

### Prerequisites

- **Node.js 20+** (for the frontend)
- **Java 17+** and [Maven](https://maven.apache.org/) (for the backend)
- A modern browser for testing ([Chrome](https://www.google.com/chrome/), [Firefox](https://www.mozilla.org/firefox/), etc.)

### Frontend Setup

1. Open a terminal and change to the frontend directory:
   ```bash
   cd tourists-pack-fe
   ```
2. Install dependencies:
   ```bash
   npm install
   # or yarn install
   # or pnpm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   # or yarn dev
   # or pnpm dev
   # or bun dev
   ```
4. Visit `http://localhost:3000` in your browser.

> The frontend assumes the backend is available at `http://localhost:8080`. You can modify this in `lib/utils.ts` if needed.

### Backend Setup

1. Change to the backend directory:
   ```bash
   cd tourists-pack-be
   ```
2. Build and run using Maven:
   ```bash
   ./mvnw spring-boot:run
   # on Windows: mvnw.cmd spring-boot:run
   ```
3. The API will be available at `http://localhost:8080`.

---

## 🔧 Technologies Used

- **Frontend:** Next.js, React, TypeScript, CSS etc.
- **Backend:** Spring Boot, Java
- **Database:**  PostgreSQL

## 📁 Repository Structure

```
README.md
tourists-pack-be/   # Spring Boot backend
tourists-pack-fe/   # Next.js/React frontend
```

## 🛠️ Development Tips

- Use `npm run build` in the frontend directory to create a production build.
- Run backend tests with `./mvnw test`.
- Add new routes/components following existing patterns.

---

## 🙋‍♂️ Author

*Oresti Koni* – original author and maintainer.

---

