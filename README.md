# Geniway Case Study - Customer Support Ticket Tracker

A modern, full-stack MVP for tracking customer support tickets, built with **NestJS**, **React**, and **Tailwind CSS**.

## 🚀 Quick Start

### Prerequisites

- Node.js (v18+)
- npm

### Installation & Run

    ```bash
    cd server
    npm install
    npm run start:dev
    ```
    > Server runs on `http://localhost:3000`

    > **Note:** If the `server` folder is still inside `apps/`, please move it to the root manually.

3.  **Start Frontend (React)**

    ```bash
    cd client
    npm install
    npm run dev
    ```

    > Server runs on `http://localhost:3000`

4.  **Start Frontend (React)**
    ```bash
    cd apps/client
    npm install
    npm run dev
    ```
    > Client runs on `http://localhost:5173`

---

## 🏗 Architecture & Technology Choices

### core requirements:

- **Frontend**: React + Vite (Fast, modern standard)
- **Backend**: NestJS (Scalable, opinionated architecture)
- **Styling**: Tailwind CSS (Utility-first, rapid UI development)
- **Data Layer**: File-based persistence (`tickets.json`) handled via a Repository pattern.

### "Senior" Engineering Decisions:

1.  **Monorepo Structure**: Separate `client` and `server` folders in the root keep code organized. Shared logic can be extracted to a `shared` folder if scaling further.
2.  **Strict Validation**:
    - **Backend**: Uses `class-validator` DTOs and a Global `ValidationPipe`. The API rejects invalid data before it hits logic.
    - **Frontend**: Uses `zod` for form validation, mirroring backend constraints.
3.  **State Management**:
    - Uses **TanStack Query (React Query)** instead of `useEffect` or Redux. This handles caching, loading states, and optimistic updates professionally.
4.  **Service/Repository Pattern**:
    - Business logic is in `TicketsService`.
    - Data access is abstracted. If we wanted to swap specific JSON file storage for PostgreSQL, we'd only change the Repository layer.
5.  **State Machine**:
    - Backend enforces valid status transitions (`OPEN` → `IN_PROGRESS` → `RESOLVED`).

---

## 🎨 UI/UX Design

- **Modern Aesthetic**: Black & White minimal theme with glassmorphism effects (`backdrop-blur`).
- **Feedback**: Loading skeletons, success toilets (implied), and validation errors.
- **Optimistic UI**: The interface feels instant; status changes update immediately while the server processes in the background.

---

## ⚠️ Trade-offs & Future Improvements

Due to the 2-3 hour time constraint:

- **Filesystem DB**: Used `fs/promises` for storage. In production, this would be **PostgreSQL** or **MongoDB**.
- **Concurrency**: File writes are not atomic. A real DB handles locking.
- **Authentication**: Skipped as per requirements, but crucial for a real support tool.
- **Testing**: Manual verification only. I would add `Jest` unit tests for the State Machine and E2E tests with Playwright.

---

## 🤖 AI Usage

- **Tools Used**: GitHub Copilot / Cursor (Simulated Agent)
- **Assistance**:
  - Scaffolding boilerplate code (NestJS Modules, React Components).
  - Generating basic Tailwind classes for layout.
- **Human Intervention**:
  - **Architecture Design**: Decided on Monorepo and NestJS over Express for better structure.
  - **Debugging**: Fixed `package.json` script issues in the scaffolded project.
  - **Refinement**: Adjusted the "State Machine" logic to be more practical than simple strict linear flow.
