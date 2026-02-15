# Geniway Case Study - Customer Support Ticket Tracker

A modern, full-stack MVP for tracking customer support tickets, built with **NestJS**, **React**, **Tailwind CSS**, and **Prisma (SQLite)**.

## 🚀 Quick Start

### Prerequisites

- Node.js (v25+)
- npm

### Installation & Run

1.  **Start Backend (NestJS)**

    Open a terminal and run:

    ```bash
    cd server
    npm install
    npx prisma generate  # Generate Prisma Client
    # Optional: Run migrations if setting up fresh
    # npx prisma migrate dev --name init
    npm run start:dev
    ```

    > Server runs on `http://localhost:3000`

2.  **Start Frontend (React)**

    Open a **new** terminal and run:

    ```bash
    cd client
    npm install
    npm run dev
    ```

    > Client runs on `http://localhost:5173`

---

## 🏗 Architecture & Technology Choices

### Core Stack

- **Frontend**: React + Vite (Fast, modern standard)
- **Backend**: NestJS (Scalable, opinionated architecture)
- **Styling**: Tailwind CSS (Utility-first, rapid UI development)
- **Data Layer**: **SQLite** via **Prisma ORM**.
  - A lightweight, file-based SQL database perfect for MVPs.
  - Can be easily swapped for PostgreSQL/MySQL in production by changing the provider in `schema.prisma`.

### "Senior" Engineering Decisions

1.  **Monorepo Structure**: Separate `client` and `server` folders in the root keep code organized.
2.  **Strict Validation**:
    - **Backend**: Uses `class-validator` DTOs and a Global `ValidationPipe`. The API rejects invalid data before it hits logic.
    - **Frontend**: Uses `zod` for form validation, mirroring backend constraints.
3.  **State Management**:
    - Uses **TanStack Query (React Query)** instead of `useEffect` or Redux. This handles caching, loading states, and optimistic updates professionally.
4.  **Service/Repository Pattern**:
    - Business logic is in `TicketsService`.
    - Data access is handled via Prisma Client, providing type safety and abstraction.
5.  **State Machine**:
    - Backend enforces valid status transitions (`OPEN` → `IN_PROGRESS` → `RESOLVED`).

---

## 🎨 UI/UX Design

- **Modern Aesthetic**: Black & White minimal theme with glassmorphism effects (`backdrop-blur`).
- **Feedback**: Loading skeletons, success toasts, and validation errors.
- **Optimistic UI**: The interface feels instant; status changes update immediately while the server processes in the background.

---

## ⚠️ Trade-offs & Future Improvements

Due to the 2-3 hour time constraint:

- **Database**: Used **SQLite** for simplicity and portability (no Docker required). In high-scale production, this would be **PostgreSQL**.
- **Concurrency**: SQLite has limitations on concurrent writes compared to Postgres.
- **Authentication**: Skipped as per requirements, but crucial for a real support tool.
- **Testing**: Manual verification only. I would add `Jest` unit tests for the State Machine and E2E tests with Playwright.

---

## 🤖 AI Usage

- **Tools Used**: Google Antigravity
- **Assistance**:
  - Scaffolding boilerplate code (NestJS Modules, React Components).
  - Generating frontend layout.
- **Human Intervention**:
  - **Architecture Design**: Decided on Monorepo and NestJS over Express for better structure.
  - **Prisma v7 Configuration**: AI struggled to integrate Prisma v7 (ESM-only) with NestJS (CommonJS), requiring manual configuration to resolve module compatibility issues.
  - **Debugging**: Validated Prisma schema and data flow.
  - **Refinement**: Adjusted the "State Machine" logic to be strictly enforced.
