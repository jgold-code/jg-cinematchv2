# CineMatch

A personalized movie and TV show recommendation platform that tailors suggestions based on user preferences.

## Features

- **Personalized Recommendations**: Get movie and TV show suggestions based on your favorite genres, actors, and streaming platforms
- **User Authentication**: Sign up and sign in with email/password, Google, or GitHub
- **Rating System**: Like and rate movies/TV shows to improve recommendations
- **Watchlist**: Save movies and TV shows you want to watch later
- **Beautiful UI**: Clean, responsive design with dark mode by default
- **Movie/TV Details**: View detailed information including trailers, cast, and similar content

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js
- **Styling**: Tailwind CSS with shadcn/ui components
- **API**: The Movie Database (TMDB) API
- **Deployment**: Vercel-ready

## Prerequisites

- Node.js 18+ and npm
- PostgreSQL database (local or hosted)
- TMDB API key ([Get one here](https://www.themoviedb.org/settings/api))

## Setup Instructions

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd CineMatch
```

### 2. Install Dependencies

```bash
npm install
# or
pnpm install
```

### 3. Set Up Environment Variables

Copy `.env.example` to `.env` and fill in your values:

```bash
cp .env.example .env
```

Update the following variables:
- `DATABASE_URL`: Your PostgreSQL connection string
- `NEXTAUTH_SECRET`: Generate with `openssl rand -base64 32`
- `NEXTAUTH_URL`: Your app URL (e.g., `http://localhost:3000` for local dev)
- `TMDB_API_KEY`: Your TMDB API key
- `GOOGLE_CLIENT_ID` & `GOOGLE_CLIENT_SECRET`: (Optional) For Google OAuth
- `GITHUB_ID` & `GITHUB_SECRET`: (Optional) For GitHub OAuth

### 4. Set Up Database

```bash
# Generate Prisma Client
npm run db:generate

# Push schema to database
npm run db:push
```

### 5. Run the Development Server

```bash
npm run dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

1. **Sign Up**: Create a new account or sign in with Google/GitHub
2. **Onboarding**: Select your favorite genres and streaming platforms
3. **Dashboard**: Browse personalized recommendations and popular content
4. **Details**: Click on any movie/TV show to see details, trailers, and cast
5. **Rate & Like**: Rate movies/TV shows and like them to improve recommendations
6. **Watchlist**: Add items to your watchlist for later viewing

## Deployment to Vercel

### 1. Push to GitHub

```bash
git add .
git commit -m "Initial commit"
git push origin main
```

### 2. Deploy to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Import your GitHub repository
3. Add environment variables in Vercel dashboard:
   - `DATABASE_URL`
   - `NEXTAUTH_SECRET`
   - `NEXTAUTH_URL` (your Vercel URL)
   - `TMDB_API_KEY`
   - OAuth credentials (if using)

### 3. Set Up Database

For production, use a hosted PostgreSQL database:
- [Vercel Postgres](https://vercel.com/docs/storage/vercel-postgres)
- [Supabase](https://supabase.com)
- [Neon](https://neon.tech)

After deploying, run:

```bash
npx prisma db push
```

## Project Structure

```
CineMatch/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   ├── auth/              # Authentication pages
│   ├── dashboard/         # Main dashboard
│   ├── onboarding/       # User onboarding
│   ├── watchlist/         # Watchlist page
│   └── [type]/[id]/       # Movie/TV details pages
├── components/            # React components
│   └── ui/               # shadcn/ui components
├── lib/                   # Utility functions
│   ├── auth.ts           # NextAuth configuration
│   ├── prisma.ts         # Prisma client
│   ├── tmdb.ts           # TMDB API integration
│   └── recommendations.ts # Recommendation engine
└── prisma/               # Database schema
    └── schema.prisma
```

## API Routes

- `GET/POST /api/auth/[...nextauth]` - NextAuth authentication
- `POST /api/auth/signup` - Create new user account
- `GET/POST /api/user/preferences` - Get/save user preferences
- `GET/POST /api/ratings` - Get/create ratings
- `GET/POST/DELETE /api/watchlist` - Manage watchlist
- `GET /api/watchlist/list` - Get user's watchlist
- `GET /api/tmdb/popular` - Get popular movies/TV shows
- `GET /api/tmdb/details` - Get movie/TV details
- `GET /api/tmdb/similar` - Get similar content
- `GET /api/tmdb/genres` - Get available genres
- `GET /api/recommendations` - Get personalized recommendations

## Recommendation Algorithm

The recommendation engine uses similarity-based filtering:

1. **Genre Matching**: Prioritizes content matching user's favorite genres
2. **Rating Boost**: Higher-rated content gets preference
3. **Popularity**: Considers overall popularity
4. **User History**: Excludes already-rated content

Future enhancements could include:
- Actor/director matching
- Collaborative filtering
- AI-powered recommendations using OpenAI embeddings

## Stretch Features

- ✅ Watchlist tracking
- ✅ History tracking (database schema ready)
- ⏳ Smart recommendations with GPT-4
- ⏳ Social features (share recommendations)

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

Copyright Anysphere Inc.

## Support

For issues and questions, please open an issue on GitHub.

