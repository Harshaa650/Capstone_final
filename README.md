# ERABS — Enterprise Resource Allocation & Booking System

> An AI-powered, full-stack enterprise workspace management platform with 3D room previews, intelligent scheduling, and real-time analytics.

![Version](https://img.shields.io/badge/version-1.2.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![Python](https://img.shields.io/badge/python-3.11+-yellow)
![React](https://img.shields.io/badge/react-18.2-61DAFB)

---

## ✨ Features

- **Smart Booking Engine** — Real-time conflict detection with 5-minute buffers, capacity management, and past-date prevention.
- **RBAC (Role-Based Access Control)** — Three roles (Employee, Manager, Admin) with strict permission enforcement.
- **AI Assistant** — Natural-language chatbot powered by Groq LLM for finding rooms, checking availability, and creating bookings.
- **3D Room Viewer** — Interactive Three.js scenes for every resource type (boardrooms, cabins, chess lounges, parking lots).
- **Analytics Dashboard** — KPIs, department-wise booking charts, utilization heatmaps, peak-hour analysis, and idle resource tracking.
- **Maintenance Management** — Schedule maintenance windows that auto-cancel overlapping bookings with specific re-availability messaging.
- **Approval Workflow** — Manager-based booking approval with auto-rejection of conflicting pending requests.
- **Audit Trail** — Complete logging of every create, approve, reject, cancel, and complete action.
- **Dual Database Support** — SQLite for local development, Supabase (PostgreSQL) for production with Row-Level Security.
- **Premium Dark-Mode UI** — Glassmorphism design with smooth animations, responsive layout, and high-contrast accessibility.

---

## 🛠 Tech Stack

### Backend
| Technology | Purpose |
|-----------|---------|
| **FastAPI** | REST API framework |
| **Uvicorn** | ASGI server |
| **SQLAlchemy** | ORM for SQLite |
| **Supabase** | Cloud PostgreSQL + RLS |
| **Groq SDK** | LLM integration |
| **PyJWT** | Authentication |
| **bcrypt** | Password hashing |
| **Pydantic** | Schema validation |

### Frontend
| Technology | Purpose |
|-----------|---------|
| **React 18** | UI framework |
| **Vite** | Build tool & dev server |
| **TailwindCSS** | Utility-first styling |
| **Three.js / R3F** | 3D room rendering |
| **Recharts** | Charts & analytics |
| **Framer Motion** | Animations |
| **Axios** | HTTP client |
| **React Router** | Client routing |

---

## 🏗 Architecture

```
┌─────────────────────────────────────────────┐
│                  Frontend                    │
│  React + Vite + TailwindCSS + Three.js      │
│  Port: 5173                                 │
└──────────────────┬──────────────────────────┘
                   │ Axios (JWT Bearer)
                   ▼
┌─────────────────────────────────────────────┐
│                  Backend                     │
│  FastAPI + Uvicorn                          │
│  Port: 8000                                 │
│  ┌──────────────────────────────────────┐   │
│  │ Database Abstraction Layer           │   │
│  │ (SQLite ←→ Supabase PostgreSQL)      │   │
│  └──────────────────────────────────────┘   │
└──────────────────┬──────────────────────────┘
                   │
          ┌────────┴────────┐
          ▼                 ▼
   ┌──────────┐     ┌──────────────┐
   │  SQLite  │     │  Supabase    │
   │ (dev)    │     │ (production) │
   └──────────┘     └──────────────┘
```

---

## 🚀 Installation & Setup

### Prerequisites

- **Python 3.11+**
- **Node.js 18+** (with npm or yarn)
- **Git**

### 1. Clone the Repository

```bash
git clone https://github.com/your-org/erabs.git
cd erabs/Capstone_erabs_V1.2
```

### 2. Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv .venv

# Activate (Windows)
.venv\Scripts\activate
# Activate (macOS/Linux)
source .venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Configure environment
cp .env.example .env
# Edit .env with your settings
```

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install
# or
yarn install
```

### 4. Run Locally

**Terminal 1 — Backend:**
```bash
cd backend
uvicorn main:app --reload
# Server runs at http://127.0.0.1:8000
```

**Terminal 2 — Frontend:**
```bash
cd frontend
npm run dev
# App runs at http://localhost:5173
```

---

## 🔐 Environment Variables

### Backend (`backend/.env`)

| Variable | Description | Default |
|----------|-------------|---------|
| `DATABASE_URL` | SQLite or PostgreSQL connection string | `sqlite:///./erabs.db` |
| `USE_SUPABASE` | Enable Supabase mode | `false` |
| `SUPABASE_URL` | Supabase project URL | — |
| `SUPABASE_KEY` | Supabase anon key | — |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key | — |
| `SECRET_KEY` | JWT signing secret | `erabs-dev-secret-change-me` |
| `ALGORITHM` | JWT algorithm | `HS256` |
| `TOKEN_EXP_MIN` | Token expiry in minutes | `1440` (24h) |
| `GROQ_API_KEY` | Groq API key (optional, users can provide their own) | — |
| `CORS_ORIGINS` | Allowed CORS origins | `http://localhost:5173` |

---

## 📁 Folder Structure

```
Capstone_erabs_V1.2/
├── backend/
│   ├── main.py                  # FastAPI application (all endpoints)
│   ├── database.py              # Database abstraction layer (SQLite + Supabase)
│   ├── supabase_client.py       # Supabase client configuration
│   ├── requirements.txt         # Python dependencies
│   ├── .env.example             # Environment template
│   ├── erabs.db                 # SQLite database (auto-created)
│   ├── seed_resources_12.py     # Seed 12 resources into Supabase
│   ├── seed_supabase.py         # Full Supabase seed script
│   ├── migrate_to_supabase.py   # SQLite → Supabase migration
│   └── test_*.py                # Test scripts
├── frontend/
│   ├── src/
│   │   ├── App.jsx              # Router & route definitions
│   │   ├── main.jsx             # React entry point
│   │   ├── index.css            # Global styles & design tokens
│   │   ├── components/
│   │   │   ├── AIAssistant.jsx  # AI chat widget
│   │   │   ├── Shell.jsx        # Sidebar navigation layout
│   │   │   ├── KPI.jsx          # KPI card component
│   │   │   ├── ImageCarousel.jsx # Image slideshow
│   │   │   ├── CursorGlow.jsx   # Cursor glow effect
│   │   │   └── ThreeBackground.jsx # 3D background animation
│   │   ├── hooks/
│   │   │   └── useAuth.jsx      # Authentication context & hook
│   │   ├── lib/
│   │   │   ├── api.js           # Axios instance & API helpers
│   │   │   ├── dateUtils.js     # IST date/time formatting
│   │   │   └── fallbackResources.js # Offline resource data
│   │   ├── pages/
│   │   │   ├── LandingPage.jsx  # Public landing page
│   │   │   ├── EmployeeDashboard.jsx # Employee overview
│   │   │   ├── ManagerDashboard.jsx  # Manager panel
│   │   │   ├── AdminDashboard.jsx    # Admin panel
│   │   │   ├── Resources.jsx    # Resource listing
│   │   │   ├── RoomDetail.jsx   # Resource detail + booking form
│   │   │   ├── Room3DViewer.jsx # 3D room viewer
│   │   │   ├── MyBookings.jsx   # User's bookings
│   │   │   ├── Approvals.jsx    # Booking approvals
│   │   │   ├── Analytics.jsx    # Utilization analytics
│   │   │   ├── AuditLogs.jsx    # Audit trail
│   │   │   ├── Settings.jsx     # User settings
│   │   │   └── AssistantPage.jsx # Full-page AI assistant
│   │   └── three-rooms/         # 3D room components (23 files)
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── index.html
├── supabase/
│   └── schema.sql               # Complete database schema with RLS
├── docs/
│   ├── BRD.md                   # Business Requirements Document
│   ├── PRD.md                   # Product Requirements Document
│   └── WORKFLOW.md              # Architecture & workflow diagrams
├── docker-compose.yml           # PostgreSQL for local development
└── README.md                    # This file
```

---

## 🔌 API Endpoints

### Authentication
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/auth/register` | Register new user | — |
| POST | `/api/auth/register-with-department` | Register with department assignment | — |
| POST | `/api/auth/login` | Login and receive JWT | — |
| GET | `/api/auth/me` | Get current user profile | ✅ |

### Resources
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/resources` | List all active resources | ✅ |
| GET | `/api/resources/{id}` | Get resource by ID | ✅ |
| POST | `/api/resources` | Create resource | Admin |
| PUT | `/api/resources/{id}` | Update resource | Admin |
| DELETE | `/api/resources/{id}` | Deactivate resource | Admin |

### Bookings
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/bookings?scope=mine\|pending\|all` | List bookings | ✅ |
| GET | `/api/bookings/resource/{id}` | Get upcoming bookings for resource | ✅ |
| POST | `/api/bookings` | Create booking | ✅ |
| POST | `/api/bookings/validate` | Validate booking (dry run) | ✅ |
| POST | `/api/bookings/{id}/approve` | Approve booking | Manager/Admin |
| POST | `/api/bookings/{id}/reject` | Reject booking | Manager/Admin |
| POST | `/api/bookings/{id}/cancel` | Cancel booking | Owner/Admin |
| POST | `/api/bookings/{id}/complete` | Complete booking | Owner/Manager/Admin |

### Maintenance
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/maintenance` | List maintenance windows | ✅ |
| POST | `/api/maintenance` | Schedule maintenance | Admin |
| DELETE | `/api/maintenance/{id}` | Delete maintenance | Admin |

### Analytics
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/analytics/summary` | KPIs, department charts, trends | ✅ |
| GET | `/api/analytics/utilization` | Peak hours, heatmap, idle resources | ✅ |
| GET | `/api/analytics/availability` | Available resources for a time slot | ✅ |

### AI Assistant
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/ai/chat` | Send message to AI | ✅ |
| POST | `/api/ai/validate-key` | Validate Groq API key | ✅ |
| GET | `/api/ai/history` | Get chat history | ✅ |
| DELETE | `/api/ai/history` | Clear chat history | ✅ |

### Other
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/departments` | List all departments | — |
| GET | `/api/managers` | List managers (optionally by department) | — |
| GET | `/api/audit` | Get audit logs (role-filtered) | ✅ |
| GET | `/api/` | Health check | — |

---

## 🧪 Default Credentials (Development)

| Email | Password | Role |
|-------|----------|------|
| `admin@erabs.io` | `admin123` | Admin |
| `manager@erabs.io` | `manager123` | Manager |
| `employee@erabs.io` | `employee123` | Employee |

---

## 🐳 Docker (Optional)

For local PostgreSQL development:

```bash
docker-compose up -d
```

This starts PostgreSQL 16 on port 5432 with database `erabs`.

---

## 📄 License

MIT License — see LICENSE file for details.
