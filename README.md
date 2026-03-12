# ⚒️ Forge --- Project Management API

> 🔐 **Secure, Multi-Tenant REST API** built with **Node.js, Express,
> and Supabase**

Forge is a **production-ready backend API** designed for managing
projects in a **secure multi-tenant environment**. It features **JWT
authentication**, **ownership-based authorization**, **input
validation**, and a **modular architecture** that scales well for
real-world applications.

------------------------------------------------------------------------

# 🌍 Live Deployment

🚀 **Backend API** https://rudra-tek.vercel.app/

💻 **Frontend** https://rudra-tek-frontend.vercel.app/

------------------------------------------------------------------------

# 🚀 Features

✨ **Secure Authentication** - JWT authentication with **Bearer token
support** - Password hashing using **bcrypt**

🏢 **Multi-Tenant Architecture** - Supports multiple
companies/organizations - Enforces **tenant isolation** via `company_id`

📦 **Project Management CRUD** - Create, read, update, delete projects -
Ownership enforced on all operations

🛡️ **Security First** - Helmet security headers - Centralized error
handling - Input validation on every endpoint

⚙️ **Production-Ready Architecture** - Modular folder structure -
Service layer abstraction - Environment-based configuration

------------------------------------------------------------------------

# 🏗️ Project Architecture

    src/
    │
    ├── app.js                     # 🚀 Express server entry point
    │
    ├── config/
    │   └── supabase.js            # 🔌 Supabase client (service role)
    │
    ├── controllers/
    │   ├── authController.js      # 🔐 Authentication route handlers
    │   └── projectController.js   # 📦 Project route handlers
    │
    ├── middleware/
    │   ├── auth.js                # 🛡️ JWT verification middleware
    │   └── errorHandler.js        # ⚠️ Global error handler + AppError
    │
    ├── routes/
    │   ├── auth.js                # 🔑 /auth routes
    │   └── projects.js            # 📁 /projects routes
    │
    ├── services/
    │   ├── authService.js         # 🧠 Auth business logic
    │   └── projectService.js      # 📊 Project logic + ownership checks
    │
    └── validators/
        └── index.js               # ✅ express-validator rules

    frontend/
    └── index.html                 # 🌐 Minimal SPA frontend

    supabase_schema.sql            # 🗄️ Database schema
    .env.example                   # ⚙️ Environment variable template

------------------------------------------------------------------------

# 🗄️ Supabase Setup

1.  Create a project at **https://supabase.com**
2.  Open **SQL Editor**
3.  Paste and run:

```{=html}
<!-- -->
```
    supabase_schema.sql

4.  Copy keys from **Project Settings → API**

You will need:

-   `SUPABASE_URL`
-   `SUPABASE_ANON_KEY`
-   `SUPABASE_SERVICE_ROLE_KEY`

------------------------------------------------------------------------

# ⚙️ Environment Setup

Copy the environment template:

    cp .env.example .env

Update variables:

    SUPABASE_URL=https://xxxx.supabase.co
    SUPABASE_ANON_KEY=eyJ...
    SUPABASE_SERVICE_ROLE_KEY=eyJ...

    JWT_SECRET=your-minimum-32-character-secret
    JWT_EXPIRES_IN=7d

    PORT=3000
    NODE_ENV=development

⚠️ `SUPABASE_SERVICE_ROLE_KEY` should **never be exposed to the
frontend**.

------------------------------------------------------------------------

# ▶️ Running the Project

Install dependencies:

    npm install

Development:

    npm run dev

Production:

    npm start

------------------------------------------------------------------------

# 📡 API Endpoints

## 🔐 Authentication

  Method   Route                  Auth   Description
  -------- ---------------------- ------ -----------------------
  POST     `/api/auth/register`   ❌     Create new account
  POST     `/api/auth/login`      ❌     Login and receive JWT
  GET      `/api/auth/me`         ✅     Get current user

------------------------------------------------------------------------

## 📦 Projects

  Method   Route                 Auth   Description
  -------- --------------------- ------ --------------------
  GET      `/api/projects`       ✅     List projects
  POST     `/api/projects`       ✅     Create project
  GET      `/api/projects/:id`   ✅     Get single project
  PATCH    `/api/projects/:id`   ✅     Update project
  DELETE   `/api/projects/:id`   ✅     Delete project

------------------------------------------------------------------------

# 🔒 Security Architecture

  Layer               Mechanism
  ------------------- -------------------------
  🌐 Transport        Helmet security headers
  🔐 Authentication   JWT (HS256)
  🧾 Authorization    Ownership validation
  ✅ Validation       express-validator
  🔑 Passwords        bcrypt (12 rounds)
  🏢 Multi-Tenancy    company_id enforcement
  ⚠️ Errors           Centralized AppError

------------------------------------------------------------------------

# 👨‍💻 Author

**Samarth Patel**

🌐 Portfolio\
https://samp231004.github.io/Portfolio/

💻 GitHub\
https://github.com/SamP231004

👔 LinkedIn\
https://www.linkedin.com/in/samp231004/

🐦 X (Twitter)\
https://x.com/SamP231004

📄 Resume\
https://drive.google.com/file/d/1Ci5U-3jc_Xhmj7oOVeFsdix1uGfOCAom/view?usp=sharing
