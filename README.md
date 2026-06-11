## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd ticktock

# Install dependencies
npm install

# Copy environment variables
cp .env.local.example .env.local
# (Already included in project — update NEXTAUTH_SECRET for production)

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Demo Credentials

```
Email:    john@example.com
Password: password123
```

---

## 🧪 Running Tests

```bash
npm test
```

---

## 📦 Tech Stack

| Tool         | Version | Purpose                            |
| ------------ | ------- | ---------------------------------- |
| Next.js      | 16      | Framework (App Router)             |
| TypeScript   | 5       | Type safety                        |
| Tailwind CSS | 4       | Styling                            |
| next-auth    | 4       | Authentication (JWT + Credentials) |

---

## 🔑 Architecture Decisions

### API Layer

All data access goes through internal Next.js API routes (`/api/*`). Components never call mock data directly — they always fetch via the internal API. This simulates a real backend and demonstrates proper API integration patterns.

### Auth

`next-auth` with the `CredentialsProvider` authenticates against mock user data. The JWT strategy stores the session token client-side (secure, HttpOnly cookies in production). Protected routes check `getServerSession` server-side.

### State Management

Local `useState` + `useCallback` hooks manage component state. No external state library was needed given the scope — this keeps the code readable and avoids over-engineering.

### Mock Data

The `entriesStore` array in `lib/mockData.ts` acts as an in-memory "database" that supports full CRUD (POST/PUT/DELETE) within a server session. The `mockTimesheets` array generates 99 weeks of data to demonstrate pagination.

### Form Validation

Implemented in `EntryForm.tsx` — validates required fields, min/max hours, and project selection before calling the API.

---

## 📝 Assumptions

- The "supplied APIs" from the brief were not provided, so internal Next.js API routes with mock data were built as instructed in the API & Data screenshot.
- `MISSING` timesheets become `INCOMPLETE` automatically when the first entry is added.
- `INCOMPLETE` timesheets become `COMPLETED` when `totalHours >= targetHours (40)`.
- Target hours per week is fixed at 40.
- Hours can be set in 0.5 increments (min 0.5, max 24 per entry).

---

## ⏱ Time Spent

~4 hours total:

- Project setup + auth: 30 min
- API routes + mock data: 45 min
- UI components: 90 min
- Pages + routing: 45 min
- Tests + README: 30 min
