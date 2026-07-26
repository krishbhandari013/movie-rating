# Movie Rating App

A full-stack movie review platform built with Next.js, Prisma, MongoDB, and Tailwind CSS.

**Live:** [movie-rating-alpha-coral.vercel.app](https://movie-rating-alpha-coral.vercel.app/)  
### Admin Login
**Admin Panel:** [movie-rating-alpha-coral.vercel.app/admin](https://movie-rating-alpha-coral.vercel.app/admin)




- **Email:** `admin@example.com`
- **Password:** `admin123`

## Tech Stack

- **Framework:** Next.js (App Router)
- **Language:** TypeScript
- **Database:** MongoDB (via Prisma ORM)
- **Auth:** JWT (httpOnly cookies) + bcrypt
- **UI:** Tailwind CSS + Framer Motion + Lucide icons
- **Validation:** Zod

## Features

### Public
- Browse movies from OMDB API
- View movie details, ratings, and reviews
- Register and login

### Authenticated Users
- Submit reviews (1–5 stars) on movies
- Edit and delete own reviews
- Profile page with review history
- Change password

### Admin Panel (`/admin`)
- **Reviews management** — view all reviews, search by movie name, delete
- **Users management** — view all users, see review counts, delete users

## Environment Variables

Create a `.env` file in the root:

```env
MONGODB_URI="your-mongodb-connection-string"
JWT_SECRET="your-secret-key"
```

## Getting Started

```bash
# Install dependencies
npm install

# Generate Prisma client
npx prisma generate



# Start the dev server
npm run dev
```



## Project Structure

```
├── prisma/schema.prisma    # Database schema (User, Movie, Review)
|    
├── src/
│   ├── app/
│   │   ├── admin/          # Admin dashboard pages
│   │   ├── api/            # API route handlers
│   │   ├── login/          # Login page
│   │   ├── movie/[imdbID]/ # Movie detail + reviews page
│   │   ├── movies/         # Movie search/browse page
│   │   ├── profile/        # User profile page
│   │   └── register/       # Registration page
│   ├── components/         # Reusable UI components
│   ├── context/            # Auth context provider
│   ├── hooks/              # Custom hooks
│   └── lib/                # Auth, JWT, Prisma, validators
└── proxy.ts                # Route protection (admin only)
```
