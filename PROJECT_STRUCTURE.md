# TeacherKhuji Project Structure

Complete overview of the project architecture and file organization.

## 📂 Directory Structure

```
teacher-khuji/
│
├── 📁 app/                              # Next.js App Router (v14)
│   ├── 📁 api/                          # API Routes (Server-side)
│   │   ├── 📁 admin/                    # Admin-only APIs
│   │   │   └── 📁 teachers/
│   │   │       ├── route.ts             # List all teachers (GET)
│   │   │       └── 📁 [id]/
│   │   │           └── route.ts         # Update/Delete teacher (PATCH/DELETE)
│   │   ├── 📁 contact/
│   │   │   └── route.ts                 # Submit contact request (POST)
│   │   └── 📁 search/
│   │       └── route.ts                 # Search teachers (GET)
│   │
│   ├── 📁 admin/                        # Admin Dashboard
│   │   └── page.tsx                     # Admin dashboard page
│   │
│   ├── 📁 auth/                         # Authentication Pages
│   │   ├── 📁 signin/
│   │   │   └── page.tsx                 # Sign in page
│   │   └── 📁 signup/
│   │       └── page.tsx                 # Sign up page
│   │
│   ├── 📁 search/                       # Search Functionality
│   │   └── page.tsx                     # Search teachers page
│   │
│   ├── 📁 teacher/                      # Teacher Features
│   │   └── 📁 profile/
│   │       ├── page.tsx                 # View teacher profile
│   │       ├── 📁 create/
│   │       │   └── page.tsx             # Create profile form
│   │       └── 📁 edit/
│   │           └── page.tsx             # Edit profile form
│   │
│   ├── 📁 teachers/                     # Public Teacher Pages
│   │   └── 📁 [id]/
│   │       └── page.tsx                 # Teacher detail page
│   │
│   ├── globals.css                      # Global CSS with Tailwind
│   ├── layout.tsx                       # Root layout with Header/Footer
│   └── page.tsx                         # Homepage
│
├── 📁 components/                       # Reusable React Components
│   ├── ContactRequestForm.tsx           # Form to contact teachers
│   ├── Footer.tsx                       # Footer component
│   ├── Header.tsx                       # Header with navigation
│   └── TeacherCard.tsx                  # Teacher card for listings
│
├── 📁 e2e/                              # Playwright E2E Tests
│   └── teacher-flow.spec.ts            # Main user flow test
│
├── 📁 lib/                              # Utility Libraries
│   ├── auth.ts                          # Authentication helpers
│   ├── constants.ts                     # App-wide constants
│   ├── serverSupabase.ts                # Server Supabase client (service role)
│   ├── supabaseClient.ts                # Client Supabase client (anon key)
│   ├── types.ts                         # TypeScript type definitions
│   └── validation.ts                    # Form validation functions
│
├── 📁 supabase/                         # Supabase Configuration
│   ├── schema.sql                       # Database schema DDL
│   └── policies.sql                     # Row Level Security policies
│
├── 📁 __tests__/                        # Jest Unit Tests
│   └── validation.test.ts              # Validation function tests
│
├── .env.example                         # Example environment variables
├── .gitignore                           # Git ignore rules
├── DEPLOYMENT_CHECKLIST.md              # Deployment guide
├── jest.config.js                       # Jest configuration
├── jest.setup.js                        # Jest setup file
├── next.config.js                       # Next.js configuration
├── package.json                         # Dependencies and scripts
├── playwright.config.ts                 # Playwright configuration
├── postcss.config.js                    # PostCSS configuration
├── PROJECT_STRUCTURE.md                 # This file
├── README.md                            # Main documentation
├── tailwind.config.ts                   # Tailwind CSS configuration
├── tsconfig.json                        # TypeScript configuration
└── vercel.json                          # Vercel deployment config
```

## 🏗️ Architecture Overview

### Frontend Architecture

**Framework:** Next.js 14 with App Router

**Routing:**
- File-based routing in `app/` directory
- Dynamic routes using `[id]` folders
- API routes in `app/api/`

**Styling:**
- TailwindCSS for utility-first styling
- Global styles in `app/globals.css`
- Responsive design with mobile-first approach

**State Management:**
- React useState for local component state
- useEffect for data fetching
- No global state library (keeping it simple)

### Backend Architecture

**Database:** Supabase (PostgreSQL)

**Authentication:** Supabase Auth
- Email/password authentication
- Session management with JWT tokens
- RLS policies for data security

**Storage:** Supabase Storage
- Profile photos stored in `profile-photos` bucket
- Public access for images
- Size and type validation

**APIs:** Next.js API Routes
- RESTful API design
- Server-side validation
- Protected routes with authentication checks

### Database Schema

```
┌─────────────────┐
│   auth.users    │ (Supabase managed)
└────────┬────────┘
         │
         ├──────────────────────────────┐
         │                              │
┌────────▼────────┐          ┌─────────▼────────┐
│   profiles      │          │     admins       │
├─────────────────┤          ├──────────────────┤
│ id (FK)         │          │ id               │
│ email           │          │ user_id (FK)     │
│ created_at      │          │ created_at       │
└────────┬────────┘          └──────────────────┘
         │
┌────────▼────────────────┐
│  teacher_profiles       │
├─────────────────────────┤
│ id                      │
│ user_id (FK)            │
│ display_name            │
│ about                   │
│ city, country           │
│ lat, lng                │
│ experience_years        │
│ subjects[]              │
│ classes[]               │
│ is_online               │
│ hourly_rate             │
│ whatsapp_number         │
│ profile_photo_url       │
│ is_verified             │
│ is_active               │
└────────┬────────────────┘
         │
┌────────▼────────────────┐
│  contact_requests       │
├─────────────────────────┤
│ id                      │
│ teacher_id (FK)         │
│ student_name            │
│ student_phone           │
│ message                 │
│ created_at              │
└─────────────────────────┘
```

### Security Layers

1. **Row Level Security (RLS)**
   - All tables protected by RLS policies
   - Users can only access their own data
   - Admins use service role key (server-side only)

2. **Authentication**
   - JWT tokens managed by Supabase
   - Secure session storage
   - Token validation on protected routes

3. **Input Validation**
   - Client-side validation for UX
   - Server-side validation for security
   - XSS prevention with text sanitization

4. **API Security**
   - Service role key never exposed to client
   - Admin APIs verify user role
   - Rate limiting on contact requests

### Data Flow Examples

#### Teacher Profile Creation

```
User (Browser)
    │
    ├─> Sign Up (POST /api/auth/signup)
    │       └─> Supabase Auth creates user
    │           └─> Trigger creates profile in profiles table
    │
    ├─> Create Profile (POST /teacher/profile/create)
    │       ├─> Validate form data (client-side)
    │       ├─> Upload photo to Supabase Storage
    │       └─> Insert teacher_profiles record
    │
    └─> View Profile (GET /teacher/profile)
            └─> Fetch teacher_profiles where user_id = current_user
```

#### Student Search & Contact

```
Student (Browser)
    │
    ├─> Search Teachers (GET /api/search?subject=Math)
    │       ├─> Build query with filters
    │       ├─> Apply RLS (only active teachers)
    │       └─> Return paginated results
    │
    ├─> View Teacher Detail (GET /teachers/[id])
    │       └─> Fetch teacher_profiles by id
    │
    └─> Send Contact Request (POST /api/contact)
            ├─> Validate form data (server-side)
            ├─> Check rate limit (24 hours)
            └─> Insert contact_requests record
```

#### Admin Management

```
Admin (Browser)
    │
    ├─> Access Dashboard (GET /admin)
    │       ├─> Verify user is in admins table
    │       └─> Fetch all teachers (using service role)
    │
    └─> Verify Teacher (PATCH /api/admin/teachers/[id])
            ├─> Verify admin role
            ├─> Update is_verified (bypassing RLS)
            └─> Return updated teacher
```

## 🔧 Key Technologies

### Core
- **Next.js 14**: React framework with App Router
- **React 18**: UI library
- **TypeScript**: Type-safe JavaScript
- **TailwindCSS**: Utility-first CSS framework

### Backend & Database
- **Supabase**: Backend as a Service
  - PostgreSQL database
  - Authentication
  - Storage
  - Real-time (not used yet)

### Testing
- **Jest**: Unit testing framework
- **Testing Library**: React component testing
- **Playwright**: End-to-end testing

### Development Tools
- **ESLint**: Code linting
- **Prettier**: Code formatting (optional)
- **TypeScript**: Type checking

## 📊 Performance Optimizations

### Database
- GIN indexes on array columns (subjects, classes)
- Full-text search index on name/about
- Standard indexes on foreign keys
- Pagination to limit results

### Frontend
- Image optimization with Next.js Image (can be added)
- Code splitting via Next.js App Router
- Server-side rendering for SEO
- Lazy loading of components (can be added)

### Caching Strategy (Future)
- Static pages cached at edge (Vercel)
- API responses cached with stale-while-revalidate
- Image CDN for profile photos

## 🚀 Deployment Architecture

```
┌─────────────┐
│   GitHub    │
│ Repository  │
└──────┬──────┘
       │ (git push)
       │
┌──────▼──────┐
│   Vercel    │ (Automatic deployment)
│   Platform  │
└──────┬──────┘
       │
       ├─────────────────────┐
       │                     │
┌──────▼──────┐      ┌───────▼────────┐
│  Next.js    │      │   Supabase     │
│  Frontend   │◄─────┤   Backend      │
│             │      │   - Database   │
│ Static Site │      │   - Auth       │
│ + API       │      │   - Storage    │
└─────────────┘      └────────────────┘
       │
       │
┌──────▼──────┐
│   Users     │
│  (Browser)  │
└─────────────┘
```

## 🔄 Development Workflow

1. **Local Development**
   - Run `npm run dev`
   - Connect to Supabase project
   - Hot reload on file changes

2. **Testing**
   - Unit tests with Jest
   - E2E tests with Playwright
   - Manual testing checklist

3. **Deployment**
   - Push to GitHub
   - Vercel auto-deploys
   - Verify production

## 📝 Code Conventions

### TypeScript
- Strict mode enabled
- Explicit return types for functions
- Interface over type for objects
- Descriptive variable names

### React Components
- Functional components with hooks
- PascalCase for component names
- Props interface defined above component
- Client components marked with 'use client'

### File Naming
- Components: PascalCase (e.g., `TeacherCard.tsx`)
- Utilities: camelCase (e.g., `validation.ts`)
- Pages: lowercase (e.g., `page.tsx`)
- Routes: kebab-case for folders (e.g., `[id]`)

### CSS Classes
- Tailwind utility classes
- Custom classes in globals.css
- Component-scoped styles avoided (use Tailwind)

## 🎯 Future Enhancements

See README.md for planned features and improvements.

---

This structure is designed for:
- ✅ Maintainability
- ✅ Scalability
- ✅ Security
- ✅ Performance
- ✅ Developer Experience
