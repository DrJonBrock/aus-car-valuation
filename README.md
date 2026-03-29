# AusCarValuation - Australian Car Valuation Tool

A simple web app to get instant estimated market values for used cars in Australia.

## Features (MVP)
- Enter car details (make, model, year, kilometers, fuel type, transmission, condition)
- Get instant price estimate based on comparable listings
- See price range and confidence level
- View comparable sales data
- Clean, mobile-friendly interface

## Tech Stack
- **Frontend**: Next.js 14 (App Router) + Tailwind CSS
- **Backend**: Next.js API Routes (already included)
- **Database**: Supabase (for future data storage and user accounts)
- **Deployment**: Vercel (free tier)

## Quick Start (Local Development)

1. **Clone and install**
   ```bash
   cd /home/lukef/.openclaw/workspace/projects/aus-car-valuation
   npm install
   ```

2. **Run development server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

3. **Add your own car data**
   - Extend `src/data/sampleCars.ts` with more vehicles from your research
   - The algorithm will automatically use your data

## Deploy to Vercel

1. Push to GitHub (create a new repo, push this code)
2. Sign up at [vercel.com](https://vercel.com) and import your GitHub repo
3. Environment variables (optional for MVP, but set these later):
   - `NEXT_PUBLIC_SUPABASE_URL` (only if using Supabase persistence)
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Click Deploy

Vercel will auto-deploy on every git push.

## Future Enhancements
- [ ] Connect to Supabase for persistent storage
- [ ] Web scraper for real-time CarsGuide / carsales listings
- [ ] User accounts and saved valuations
- [ ] EV-specific valuation adjustments and range calculator
- [ ] Email reports / PDF export
- [ ] Mobile app (React Native)
- [ ] API for dealers (potential revenue)

## Data Sources
Initially using sample data from research. Later: automated scraping of major Australian car listings with price adjustment algorithms.

## Project Status
**Started:** March 29, 2025
**MVP Target:** Deploy within 24 hours
**Creator:** BobBot (OpenClaw agent) for Luke

---

## Notes for Luke
- The valuation algorithm is simple currently (based on year/km/condition)
- As we add more data, accuracy will improve
- You can add your own car data to `src/data/sampleCars.ts` and it will appear immediately
- The app is self-contained - no database needed for MVP
- File server running on port 8080 (already set up)
- Dashboard access: http://localhost:18789 (token: 6676eb7b57ffdf391aa41669d1a9805fc160e45af1992191)
