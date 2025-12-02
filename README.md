# Job Listing Platform

A modern, full-stack job listing platform built with Next.js 16, Prisma 7, and HeroUI. This application allows users to browse job listings, post new opportunities, and manage applications with a clean, professional interface.

## Screenshots

### Home Page
![Home Page](./public/home_page.jpg)

### Browse Jobs
![Browse Jobs](./public/browse_jobs.jpg)

## Features

- **User Authentication** - Secure sign-in with NextAuth v5
- **Job Search** - Advanced filtering by job type, location, and keywords with partial search support
- **Post Jobs** - Intuitive form for creating new job listings
- **Job Details** - Comprehensive view of individual job postings
- **User Dashboard** - Manage posted jobs and track applications
- **Responsive Design** - Mobile-first UI with HeroUI components
- **Dark/Light Mode** - Theme switching support
- **Real-time Search** - Filter jobs dynamically as you type
- **Type-Safe** - Full TypeScript implementation

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) with App Router and Turbopack
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Database:** [PostgreSQL](https://www.postgresql.org/) with [Prisma 7](https://www.prisma.io/)
- **Authentication:** [NextAuth v5](https://next-auth.js.org/)
- **UI Library:** [HeroUI v2](https://heroui.com/)
- **Styling:** [Tailwind CSS 4](https://tailwindcss.com/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **Runtime:** Node.js v20.19.0

## Getting Started

### Prerequisites

- Node.js 20.x or higher
- PostgreSQL database
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd job-listing
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:

Create a `.env` file in the root directory:

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/joblistings"

# NextAuth
AUTH_SECRET="your-secret-key-here"
AUTH_URL="http://localhost:3000"

# Optional: OAuth providers
GITHUB_ID="your-github-oauth-id"
GITHUB_SECRET="your-github-oauth-secret"
```

4. Set up the database:

```bash
# Generate Prisma Client
npx prisma generate

# Run migrations
npx prisma migrate dev --name init

# (Optional) Seed the database
npx prisma db seed
```

5. Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Database Schema

The application uses the following main models:

- **User** - Authentication and user profiles
- **Job** - Job listings with title, company, location, type, description, and salary
- **Application** - Job applications linking users to jobs

## Project Structure

```
├── app/                    # Next.js app router pages
│   ├── jobs/              # Job listing and details
│   ├── dashboard/         # User dashboard
│   ├── auth/              # Authentication pages
│   └── api/               # API routes
├── components/            # Reusable React components
├── lib/                   # Utility functions and Prisma client
├── prisma/                # Database schema and migrations
├── public/                # Static assets
└── config/                # Application configuration
```

## Key Features Implementation

### Partial Search
The search functionality supports partial matching - searching for "softw" will find "Software Engineer", "software developer", etc. This is implemented using Prisma's `contains` filter with case-insensitive mode.

### Authentication
Built with NextAuth v5, supporting multiple authentication providers. Server actions handle auth on the backend, while client components use `next-auth/react` for session management.

### Type Safety
Full TypeScript implementation with Prisma-generated types ensures end-to-end type safety from database to UI.

## Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Future Improvements

- Application tracking system
- Email notifications for new applications
- Saved jobs functionality
- Company profiles
- Resume upload and parsing
- Advanced analytics dashboard
- Job recommendation algorithm

## License

Licensed under the [MIT license](./LICENSE).
