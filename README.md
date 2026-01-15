# CLATPrep - CLAT Mock Test Platform

A full-stack web application for practicing CLAT (Common Law Admission Test) mock exams. Built with Next.js 16, it provides a comprehensive platform for students to take subject-based comprehension quizzes while enabling administrators to manage passages, questions, users, and test analytics.

---

## 1. Project Overview

### Purpose
CLATPrep is designed to simulate the CLAT exam experience, allowing law aspirants to:
- Take timed, passage-based MCQ tests
- Receive instant scoring with negative marking support
- Track their performance over time

### Target Users
| Role | Capabilities |
|------|-------------|
| **Students/Users** | Register, login, take quizzes, view results |
| **Admins** | Manage subjects, passages, questions, view user analytics |

### System Summary
A monolithic Next.js application using the App Router, with server-side API routes, MySQL database via Drizzle ORM, and session-based authentication via NextAuth.js.

---

## 2. Key Features

### User-Facing Features
| Feature | Internal Implementation |
|---------|------------------------|
| **User Registration & Login** | NextAuth credentials provider with bcrypt password hashing (`features/auth/services/`) |
| **Quiz Generation** | API randomly selects passages/questions per subject (`/api/test-generate`) |
| **Test Taking Flow** | React state machine with answer persistence (`features/quiz/presentation/`) |
| **Score Calculation** | +1 correct, -0.25 wrong, 0 unanswered (`/api/test-attempts/submit`) |
| **Results Dashboard** | User-specific attempt history (`/dashboard`, `/tests/[attemptId]`) |

### Admin Features
| Feature | Internal Implementation |
|---------|------------------------|
| **Subject Management** | CRUD operations (`/admin/subjects`, `/api/subjects`) |
| **Passage & Question Management** | Full passage editor with multi-question support (`/admin/questions`) |
| **User Analytics** | Date-range filtering, CSV export (`/admin/users`) |
| **Test Attempt Reports** | Detailed answer breakdown with correct/incorrect indicators (`/admin/tests/[testId]`) |
| **Dashboard Stats** | Aggregated metrics via Recharts (`/admin/page.tsx`) |

---

## 3. Tech Stack & Dependencies

### Core Framework
| Technology | Version | Purpose |
|------------|---------|---------|
| **Next.js** | 16.0.3 | Full-stack React framework with App Router |
| **React** | 19.2.0 | UI library |
| **TypeScript** | 5.x | Type safety |

### Database & ORM
| Technology | Version | Purpose |
|------------|---------|---------|
| **MySQL** | 8.x | Primary database (hosted on Hostinger) |
| **Drizzle ORM** | 0.44.7 | Type-safe SQL query builder |
| **mysql2** | 3.15.3 | MySQL driver |

### Authentication
| Technology | Version | Purpose |
|------------|---------|---------|
| **NextAuth.js** | 4.24.13 | Session management, credentials provider |
| **bcrypt** | 6.0.0 | Password hashing |

### UI Components
| Technology | Purpose |
|------------|---------|
| **Tailwind CSS 4** | Utility-first styling |
| **shadcn/ui (Radix)** | Accessible component primitives |
| **Framer Motion** | Animations and transitions |
| **Recharts** | Dashboard charts |
| **Lucide React** | Icon library |

### State & Forms
| Technology | Purpose |
|------------|---------|
| **Zustand** | Global state management |
| **React Hook Form + Zod** | Form validation |
| **TanStack Table** | Data tables with sorting/pagination |

---

## 4. Repository Structure

```
clat-mock-gu/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── (auth)/             # Login/Register pages (grouped route)
│   │   ├── admin/              # Admin dashboard pages
│   │   │   ├── questions/      # Passage & question management
│   │   │   ├── subjects/       # Subject CRUD
│   │   │   ├── tests/          # Test attempt reports
│   │   │   ├── users/          # User management
│   │   │   └── page.tsx        # Dashboard home
│   │   ├── api/                # API route handlers
│   │   │   ├── auth/           # NextAuth endpoints
│   │   │   ├── passages/       # Passage CRUD
│   │   │   ├── subjects/       # Subject CRUD
│   │   │   ├── test-attempts/  # Quiz submission & history
│   │   │   ├── test-generate/  # Random quiz generator
│   │   │   └── users/          # User data API
│   │   ├── dashboard/          # User dashboard
│   │   ├── quiz/               # Quiz taking interface
│   │   ├── tests/              # User test results
│   │   └── layout.tsx          # Root layout with SessionProvider
│   │
│   ├── components/             # Reusable UI components
│   │   ├── ui/                 # shadcn/ui primitives (23 components)
│   │   ├── Quiz-page/          # Quiz-specific components
│   │   ├── app-sidebar.tsx     # Admin navigation sidebar
│   │   ├── nav-main.tsx        # Main navigation with active states
│   │   └── nav-user.tsx        # User profile dropdown
│   │
│   ├── features/               # Domain-organized business logic
│   │   ├── admin/              # Admin presentation layer
│   │   ├── auth/               # Authentication (services, application, presentation)
│   │   ├── landing/            # Marketing/home page
│   │   ├── quiz/               # Quiz logic (domain, application, services, presentation)
│   │   └── user/               # User profile features
│   │
│   ├── lib/                    # Shared utilities
│   │   ├── auth.ts             # Auth helpers (requireAuth, requireAdminAuth)
│   │   ├── db.ts               # Drizzle + MySQL pool
│   │   ├── schema/             # Database table definitions
│   │   ├── mock/               # Mock data for sidebar navigation
│   │   └── utils.ts            # Utility functions (cn for classnames)
│   │
│   ├── hooks/                  # Custom React hooks
│   ├── config/                 # App configuration
│   └── middleware.ts           # Auth middleware for route protection
│
├── public/                     # Static assets
├── package.json                # Dependencies and scripts
├── tailwind.config.js          # Tailwind configuration
├── tsconfig.json               # TypeScript configuration
└── next.config.ts              # Next.js configuration
```

---

## 5. Architecture & Design

### Overall Pattern
**Monolithic with Feature-Based Organization**

The application follows a layered architecture within each feature module:

```
features/{feature}/
├── domain/         # Business entities and rules
├── application/    # Use cases, service orchestration
├── services/       # External service integration, data access
└── presentation/   # React components specific to feature
```

### Data Flow

```mermaid
flowchart LR
    subgraph Client
        A[React Components]
    end
    
    subgraph Server
        B[API Routes]
        C[Drizzle ORM]
        D[(MySQL)]
    end
    
    A -->|fetch/POST| B
    B --> C
    C --> D
    D --> C
    C --> B
    B -->|JSON| A
```

### Authentication Flow

```mermaid
sequenceDiagram
    participant User
    participant Middleware
    participant NextAuth
    participant DB
    
    User->>Middleware: Request protected route
    Middleware->>NextAuth: Validate JWT token
    NextAuth->>Middleware: Return session + role
    
    alt role=admin
        Middleware->>User: Allow /admin/*
    else role=user
        Middleware->>User: Redirect to /
    else no session
        Middleware->>User: Redirect to /login
    end
```

### Key Design Decisions
1. **Role-Based Access Control**: Implemented in `middleware.ts` with three tiers (user, admin, superadmin)
2. **Negative Marking**: Quiz scoring uses decimal arithmetic (+1/-0.25) stored as `DECIMAL(5,2)`
3. **Passage-Question Grouping**: Questions belong to passages, passages belong to subjects
4. **Client-Side Pagination**: Admin tables use TanStack Table for performant filtering

---

## 6. Core Modules & Components

### Auth Module (`features/auth/`)

| Directory | Responsibility |
|-----------|----------------|
| `services/` | `userService.ts` - User CRUD, password hashing |
| `application/` | `route.ts` - NextAuth configuration, session callbacks |
| `presentation/` | Login/Register form components |

**Key Export:**
```ts
// SessionProvider wraps entire app
import SessionProvider from "@/features/auth/application/provider/SessionProvider"
```

### Quiz Module (`features/quiz/`)

| Directory | Responsibility |
|-----------|----------------|
| `domain/` | Quiz state types, answer models |
| `application/` | `useQuizStore.ts` (Zustand store for quiz state) |
| `services/` | API calls for test generation/submission |
| `presentation/` | `QuizShell.tsx`, Timer, Question cards, Submit logic |

### Admin Module (`features/admin/`)

Contains only presentation layer components:
- `columns.tsx` - TanStack Table column definitions for users
- `userTable.tsx` - Paginated user data table
- `testColumns.tsx` - Test attempt table columns
- `testTable.tsx` - Paginated test attempts table

### UI Components (`components/ui/`)

23 shadcn/ui components including:
- Layout: `sidebar`, `sheet`, `dialog`, `card`
- Forms: `input`, `textarea`, `select`, `button`, `form`, `label`
- Data Display: `table`, `avatar`, `skeleton`, `tooltip`
- Navigation: `dropdown-menu`, `collapsible`, `popover`

---

## 7. Configuration & Environment Variables

### Required Environment Variables

Create a `.env.local` file with:

```bash
# NextAuth Configuration
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-random-secret-string

# Database (MySQL)
DB_HOST=your-mysql-host
DB_USER=your-username
DB_PASSWORD=your-password
DB_NAME=your-database-name
DB_PORT=3306
```

### Configuration Files

| File | Purpose |
|------|---------|
| `next.config.ts` | Next.js runtime configuration |
| `tailwind.config.js` | Tailwind CSS customization |
| `tsconfig.json` | TypeScript compiler options |
| `components.json` | shadcn/ui configuration |
| `postcss.config.mjs` | PostCSS + Tailwind setup |

---

## 8. Setup & Installation

### Prerequisites
- **Node.js** >= 18.x
- **npm** or **pnpm**
- **MySQL 8.x** database server

### Local Development Setup

```bash
# 1. Clone repository
git clone <repository-url>
cd clat-mock-gu

# 2. Install dependencies
npm install

# 3. Configure environment
cp .env.local.example .env.local
# Edit .env.local with your database credentials

# 4. Set up database tables
# Run the Drizzle schema migrations (manual SQL or Drizzle Kit)

# 5. Start development server
npm run dev
```

### Database Schema

Create the following tables in MySQL:

```sql
CREATE TABLE subjects (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL
);

CREATE TABLE passages (
    id INT PRIMARY KEY AUTO_INCREMENT,
    subject_id INT NOT NULL,
    content TEXT NOT NULL,
    FOREIGN KEY (subject_id) REFERENCES subjects(id)
);

CREATE TABLE questions (
    id INT PRIMARY KEY AUTO_INCREMENT,
    passage_id INT NOT NULL,
    question TEXT NOT NULL,
    option_a TEXT NOT NULL,
    option_b TEXT NOT NULL,
    option_c TEXT NOT NULL,
    option_d TEXT NOT NULL,
    correct_option CHAR(1) NOT NULL,
    FOREIGN KEY (passage_id) REFERENCES passages(id)
);

CREATE TABLE test_attempts (
    id VARCHAR(36) PRIMARY KEY,
    user_id VARCHAR(36) NOT NULL,
    score DECIMAL(5,2) NOT NULL DEFAULT 0.00,
    total INT NOT NULL DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE test_answers (
    id INT PRIMARY KEY AUTO_INCREMENT,
    attempt_id VARCHAR(36) NOT NULL,
    question_id INT NOT NULL,
    selected_option CHAR(1),
    correct_option CHAR(1),
    FOREIGN KEY (attempt_id) REFERENCES test_attempts(id),
    FOREIGN KEY (question_id) REFERENCES questions(id)
);
```

---

## 9. Running the Project

### Development

```bash
npm run dev
# Server starts at http://localhost:3000
```

### Production Build

```bash
npm run build
npm run start
```

### Available Scripts

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Create production build |
| `npm run start` | Run production server |
| `npm run lint` | Run ESLint checks |

### Debugging

- Check browser DevTools Network tab for API responses
- Server logs appear in the terminal running `npm run dev`
- Database connection status logs on startup: `🟢 MySQL Connected Successfully!`

---

## 10. API / Interface Documentation

### Authentication Endpoints

| Endpoint | Method | Auth | Description |
|----------|--------|------|-------------|
| `/api/auth/[...nextauth]` | ALL | Public | NextAuth.js handler |
| `/api/user` | POST | Public | Create new user account (role forced to student) |
| `/api/user` | GET/PUT/DELETE | User | Manage own profile |

### Subject Management

| Endpoint | Method | Auth | Description |
|----------|--------|------|-------------|
| `/api/subjects` | GET | Public | List all subjects |
| `/api/subjects` | POST/PUT/DELETE | Admin | Manage subjects |

### Passage Management

| Endpoint | Method | Auth | Description |
|----------|--------|------|-------------|
| `/api/passages/all` | GET | Admin | List all passages with question count |
| `/api/passages/full?id={id}` | GET | Admin | Get passage with all questions |
| `/api/passages/full` | POST | Admin | Create passage with questions |
| `/api/passages/full` | PUT | Admin | Update passage and questions |
| `/api/passages/full?id={id}` | DELETE | Admin | Delete passage and questions |

### Quiz Flow

| Endpoint | Method | Auth | Description |
|----------|--------|------|-------------|
| `/api/test-generate` | POST | User | Generate random quiz |
| `/api/test-attempts/submit` | POST | User | Submit quiz answers (uses session userId) |
| `/api/user/attempts` | GET | User | Get own attempt history |
| `/api/test-attempts` | GET | Admin | List all attempts |
| `/api/test-attempts/single?id={id}` | GET | User | Get detailed attempt result |

### Admin Endpoints

| Endpoint | Method | Auth | Description |
|----------|--------|------|-------------|
| `/api/dashboard` | GET | Admin | Dashboard statistics |
| `/api/users` | GET/POST/DELETE | Admin | Manage users |
| `/api/users/export` | GET | Admin | Export users as CSV |

### Request/Response Examples

**Submit Quiz:**
```ts
// POST /api/test-attempts/submit
// Requires: Authenticated session (userId taken from session)
// Request Body:
{
  "answers": {
    "1": "A",      // Question ID 1, selected A
    "2": "C",      // Question ID 2, selected C
    "3": null      // Question ID 3, skipped
  }
}

// Response:
{
  "message": "Submitted",
  "attemptId": "generated-uuid",
  "score": 1.75,   // 2 correct (+2), 0 wrong, score capped at 0
  "total": 3
}
```

---

## 11. Data Models & Persistence

### Entity Relationship Diagram

```mermaid
erDiagram
    SUBJECTS ||--o{ PASSAGES : contains
    PASSAGES ||--o{ QUESTIONS : contains
    TEST_ATTEMPTS ||--o{ TEST_ANSWERS : contains
    QUESTIONS ||--o{ TEST_ANSWERS : references
    
    SUBJECTS {
        int id PK
        varchar name
    }
    
    PASSAGES {
        int id PK
        int subject_id FK
        text content
    }
    
    QUESTIONS {
        int id PK
        int passage_id FK
        text question
        text option_a
        text option_b
        text option_c
        text option_d
        char correct_option
    }
    
    TEST_ATTEMPTS {
        varchar id PK
        varchar user_id FK
        decimal score
        int total
        timestamp created_at
        timestamp updated_at
    }
    
    TEST_ANSWERS {
        int id PK
        varchar attempt_id FK
        int question_id FK
        char selected_option
        char correct_option
    }
```

### Scoring Logic

| Answer State | Points |
|--------------|--------|
| Correct | +1.00 |
| Incorrect | -0.25 |
| Unanswered | 0.00 |

**Note:** Final score is floored at 0 (negative scores not allowed).

---

## 12. Testing

### Current Testing Strategy

This project currently relies on **manual testing** through the UI.

### Recommended Test Commands (if tests are added)

```bash
# Unit tests
npm run test

# E2E tests (if using Playwright/Cypress)
npm run test:e2e
```

### Manual Testing Checklist

**Auth Flow:**
1. Navigate to `/register`, create account
2. Navigate to `/login`, verify credentials
3. Attempt access to `/admin` as regular user → should redirect

**Quiz Flow:**
1. Login as user
2. Navigate to `/quiz/start`
3. Complete quiz, submit answers
4. Verify score calculation on results page

**Admin Flow:**
1. Login as admin
2. Create new subject at `/admin/subjects`
3. Create passage with questions at `/admin/questions`
4. View test attempts at `/admin/tests`

---

## 13. Security

### Authentication
- Passwords hashed with bcrypt (cost factor 10)
- Session tokens stored in HTTP-only cookies
- CSRF protection via NextAuth defaults
- JWT-based session strategy

### API Authorization
All API routes enforce authentication using centralized helpers in `lib/auth.ts`:

| Helper | Purpose |
|--------|---------|
| `requireAuth()` | Returns session or null for user routes |
| `requireAdminAuth()` | Returns session only for admin/superadmin |
| `unauthorizedResponse()` | Standard 401 response |
| `errorResponse()` | Sanitized 500 response (no stack traces) |

### IDOR Prevention
- All user-specific operations use `session.user.id` instead of request parameters
- Users cannot access or modify other users' data

### Role Protection
- Registration always sets `role: "student"` (cannot be overridden via API)
- Role changes require admin/superadmin authentication
- Middleware enforces role-based page access

### Error Handling
- All API errors return generic messages
- Internal errors logged server-side only
- No stack traces or sensitive data in responses


## 14. Performance & Scalability Notes

### Current Optimizations
- **Connection Pooling**: MySQL pool with 5 concurrent connections
- **Client-Side Pagination**: Admin tables paginate locally to reduce API calls
- **Staggered Animations**: Framer Motion animations use staggered entry to prevent layout thrashing



## License

This project is private and proprietary.

---