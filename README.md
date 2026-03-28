# SaaS Starter Kit

[![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![NestJS](https://img.shields.io/badge/NestJS-10-E0234E?style=for-the-badge&logo=nestjs)](https://nestjs.com/)
[![Supabase](https://img.shields.io/badge/Supabase-Auth%20%26%20DB-3ECF8E?style=for-the-badge&logo=supabase)](https://supabase.com/)
[![Stripe](https://img.shields.io/badge/Stripe-Payments-635BFF?style=for-the-badge&logo=stripe)](https://stripe.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript)](https://typescriptlang.org/)
[![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?style=for-the-badge&logo=docker)](https://docker.com/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3-06B6D4?style=for-the-badge&logo=tailwindcss)](https://tailwindcss.com/)

> Production-ready SaaS boilerplate with Next.js, NestJS, Supabase, and Stripe. Launch your SaaS in days, not months.

---

## Features

- **Authentication** - Email/password login and registration via Supabase Auth
- **Authorization** - JWT-based route protection with role-based access control
- **Multi-tenancy** - Team-based workspaces with member invitations and roles
- **Subscription Billing** - Stripe integration with checkout, portal, and webhook handling
- **Dashboard** - Pre-built dashboard with stats cards, sidebar navigation, and settings
- **Landing Page** - Conversion-optimized landing page with hero, features, and pricing
- **Pricing Plans** - Free, Pro, and Enterprise tiers with feature gating
- **Team Management** - Invite members, assign roles (Owner, Admin, Member)
- **User Settings** - Profile management and billing settings in one place
- **API Documentation** - Auto-generated Swagger/OpenAPI docs
- **Database ORM** - Prisma with PostgreSQL for type-safe data access
- **Input Validation** - Request validation pipes on all API endpoints
- **CORS Configuration** - Configurable cross-origin resource sharing
- **Docker Support** - Full Docker Compose setup for local development
- **Environment Config** - Centralized environment variable management
- **Type Safety** - End-to-end TypeScript across frontend and backend
- **Responsive Design** - Mobile-first UI with TailwindCSS
- **Theme Support** - Light/dark mode with ThemeProvider
- **Error Handling** - Consistent error responses across the API
- **Webhook Security** - Stripe webhook signature verification
- **Health Checks** - API health check endpoints for monitoring
- **Modular Architecture** - Clean NestJS module structure for scalability

## Architecture

```
┌─────────────────────────────────────────────────────────┐
│                      Frontend                           │
│                   (Next.js 14)                          │
│         Landing Page / Auth / Dashboard                 │
└────────────────────────┬────────────────────────────────┘
                         │ REST API
┌────────────────────────▼────────────────────────────────┐
│                      Backend                            │
│                    (NestJS 10)                           │
│     Auth Module │ Users Module │ Billing Module          │
└───────┬─────────────────┬──────────────┬────────────────┘
        │                 │              │
   ┌────▼────┐     ┌──────▼──────┐  ┌───▼────┐
   │Supabase │     │ PostgreSQL  │  │ Stripe │
   │  Auth   │     │  (Prisma)   │  │  API   │
   └─────────┘     └─────────────┘  └────────┘
```

## Quick Start

### Prerequisites

- Node.js 18+
- Docker and Docker Compose
- Supabase account
- Stripe account

### 1. Clone the repository

```bash
git clone https://github.com/zouraiz-khan/saas-starter-kit.git
cd saas-starter-kit
```

### 2. Set up environment variables

```bash
cp .env.example .env
cp frontend/.env.example frontend/.env.local
cp backend/.env.example backend/.env
```

### 3. Start with Docker

```bash
docker-compose up -d
```

### 4. Or run locally

```bash
# Install dependencies
cd frontend && npm install && cd ..
cd backend && npm install && cd ..

# Run database migrations
cd backend && npx prisma migrate dev && cd ..

# Start both services
cd frontend && npm run dev &
cd backend && npm run start:dev &
```

The frontend runs at `http://localhost:3000` and the backend at `http://localhost:4000`.

## Environment Variables

| Variable | Description | Required |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL | Yes |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anonymous key | Yes |
| `NEXT_PUBLIC_API_URL` | Backend API URL | Yes |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Stripe publishable key | Yes |
| `SUPABASE_URL` | Supabase project URL (backend) | Yes |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key | Yes |
| `SUPABASE_JWT_SECRET` | Supabase JWT secret for verification | Yes |
| `STRIPE_SECRET_KEY` | Stripe secret key | Yes |
| `STRIPE_WEBHOOK_SECRET` | Stripe webhook signing secret | Yes |
| `DATABASE_URL` | PostgreSQL connection string | Yes |
| `PORT` | Backend server port | No |
| `FRONTEND_URL` | Frontend URL for CORS | No |

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/auth/register` | Register a new user |
| `POST` | `/auth/login` | Login with email and password |
| `GET` | `/auth/me` | Get current authenticated user |

### Users

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/users` | List all users (admin) |
| `GET` | `/users/:id` | Get user by ID |
| `PATCH` | `/users/:id` | Update user profile |
| `DELETE` | `/users/:id` | Delete user account |

### Billing

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/billing/checkout` | Create Stripe checkout session |
| `POST` | `/billing/portal` | Create Stripe billing portal session |
| `GET` | `/billing/subscription` | Get current subscription details |
| `POST` | `/billing/webhook` | Handle Stripe webhook events |

## Pricing Plans

| Feature | Free | Pro | Enterprise |
|---|---|---|---|
| **Price** | $0/mo | $29/mo | $99/mo |
| Team members | 1 | 5 | Unlimited |
| Projects | 3 | 25 | Unlimited |
| Storage | 1 GB | 50 GB | 500 GB |
| API requests | 1,000/mo | 50,000/mo | Unlimited |
| Support | Community | Email | Priority 24/7 |
| Custom domain | - | Yes | Yes |
| Analytics | Basic | Advanced | Advanced |
| SSO | - | - | Yes |
| SLA | - | - | 99.9% |

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 14, React 18, TailwindCSS 3 |
| Backend | NestJS 10, Prisma ORM |
| Database | PostgreSQL (via Supabase or Docker) |
| Auth | Supabase Auth, JWT |
| Payments | Stripe (Checkout, Billing Portal, Webhooks) |
| Language | TypeScript 5 |
| Containerization | Docker, Docker Compose |
| API Docs | Swagger / OpenAPI |

## Deployment

### Vercel + Railway (Recommended)

1. **Frontend**: Deploy the `frontend/` directory to [Vercel](https://vercel.com)
2. **Backend**: Deploy the `backend/` directory to [Railway](https://railway.app)
3. **Database**: Use Supabase managed PostgreSQL or Railway PostgreSQL
4. Set all environment variables in each platform's dashboard

### Docker (Self-hosted)

```bash
docker-compose -f docker-compose.yml up -d --build
```

### Environment Setup

1. Create a [Supabase](https://supabase.com) project and copy the URL, anon key, service role key, and JWT secret
2. Create a [Stripe](https://stripe.com) account, get API keys, and set up webhook endpoints
3. Configure all environment variables as listed above

## Project Structure

```
saas-starter-kit/
├── frontend/                # Next.js 14 application
│   ├── app/                 # App Router pages
│   │   ├── (auth)/          # Auth pages (login, register)
│   │   ├── (dashboard)/     # Dashboard pages
│   │   ├── layout.tsx       # Root layout
│   │   └── page.tsx         # Landing page
│   ├── components/          # Reusable components
│   └── lib/                 # Utilities and clients
├── backend/                 # NestJS application
│   ├── src/
│   │   ├── auth/            # Authentication module
│   │   ├── users/           # Users module
│   │   ├── billing/         # Billing module
│   │   ├── app.module.ts    # Root module
│   │   └── main.ts          # Entry point
│   └── prisma/              # Prisma schema and migrations
├── docker-compose.yml       # Docker services
└── .env.example             # Environment template
```

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

## Author

**Zouraiz Khan**

---

If this project helped you, consider giving it a star.
