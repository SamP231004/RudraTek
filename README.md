# ⬡ Forge — Project Management API

Secure, multi-tenant RESTful API built with **Node.js + Express + Supabase**.  
JWT authentication, ownership-enforced CRUD, input validation, modular architecture.

---

## Architecture

```
src/
├── app.js                  # Express server entry point
├── config/
│   └── supabase.js         # Supabase client (service role)
├── controllers/
│   ├── authController.js   # HTTP handler for auth routes
│   └── projectController.js# HTTP handler for project routes
├── middleware/
│   ├── auth.js             # JWT verification middleware
│   └── errorHandler.js     # Global error handler + AppError class
├── routes/
│   ├── auth.js             # POST /auth/register, /login, GET /auth/me
│   └── projects.js         # Full CRUD for /projects
├── services/
│   ├── authService.js      # Register, login, profile business logic
│   └── projectService.js   # Project CRUD + ownership enforcement
└── validators/
    └── index.js            # express-validator rules for all routes
frontend/
└── index.html              # Minimal SPA frontend
supabase_schema.sql         # Run in Supabase SQL editor to set up tables
.env.example                # Environment variable template
```

---

## Supabase Setup

1. Create a project at [supabase.com](https://supabase.com)
2. Go to **SQL Editor** → paste and run `supabase_schema.sql`
3. Copy your project URL and keys from **Project Settings → API**

---

## Environment Setup

```bash
cp .env.example .env
```

Fill in your `.env`:

```env
SUPABASE_URL=https://xxxx.supabase.co
SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...   # Used server-side (keeps bypassing RLS)

JWT_SECRET=your-min-32-char-secret-here
JWT_EXPIRES_IN=7d

PORT=3000
NODE_ENV=development
```

---

## Run

```bash
npm install
npm start          # production
npm run dev        # with nodemon (install separately: npm i -g nodemon)
```

Open `frontend/index.html` in your browser (or serve it statically).  
Edit the `API_BASE` constant at the top of the script to match your server.

---

## API Endpoints

### Auth
| Method | Route | Auth | Description |
|--------|-------|------|-------------|
| POST | `/api/auth/register` | ✗ | Create account |
| POST | `/api/auth/login` | ✗ | Login → JWT token |
| GET | `/api/auth/me` | ✓ | Current user profile |

### Projects
| Method | Route | Auth | Description |
|--------|-------|------|-------------|
| GET | `/api/projects` | ✓ | List your projects (filter by status, paginate) |
| POST | `/api/projects` | ✓ | Create project |
| GET | `/api/projects/:id` | ✓ | Get single project (owner only) |
| PATCH | `/api/projects/:id` | ✓ | Update project (owner only) |
| DELETE | `/api/projects/:id` | ✓ | Delete project (owner only) |

### Query Params for GET /api/projects
- `status` — filter by `active | on_hold | completed | archived`
- `page` — page number (default: 1)
- `limit` — results per page, max 100 (default: 20)

---

## Security Architecture

| Layer | Mechanism |
|-------|-----------|
| Transport | Helmet.js security headers |
| Authentication | JWT (HS256), 7-day expiry, Bearer scheme |
| Authorization | Ownership check in service layer before every mutation |
| Validation | express-validator on all inputs (type, length, enum, UUID) |
| Passwords | bcrypt with 12 salt rounds |
| Multi-tenancy | `company_id` on both users and projects; JWT carries tenant context |
| Error handling | Centralized AppError class; no stack traces in production |

---

## Example Requests

```bash
# Register
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"alice@acme.com","password":"Secret123","name":"Alice"}'

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"alice@acme.com","password":"Secret123"}'

# Create project (use token from login)
curl -X POST http://localhost:3000/api/projects \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{"title":"Website Redesign","status":"active","description":"Q2 initiative"}'

# List projects
curl http://localhost:3000/api/projects?status=active \
  -H "Authorization: Bearer <token>"
```

---

## Project Entity

```typescript
Project {
  id:          UUID (auto)
  title:       string  (3–120 chars, required)
  description: string? (max 2000 chars)
  status:      "active" | "on_hold" | "completed" | "archived"
  owner_id:    UUID    (set from JWT, immutable)
  company_id:  UUID?   (tenant identifier)
  created_at:  timestamp
  updated_at:  timestamp (auto-updated)
}
```
