# Project: AusCarValuation
**Goal:** Build a web app for Australian car valuations (used + EV focus)
**Started:** 2025-03-29
**Target:** Deploy on Vercel + Supabase (free tiers)

## Status (2026-03-31 06:30 AWST)
- [x] Research phase complete (Mazda CX-3 valuation, EV options under 60k)
- [x] Next.js 14 app initialized with TypeScript
- [x] Build valuation engine (simple algorithm based on make/model/year/km/condition)
- [x] Frontend form (app/page.tsx) with responsive Tailwind styling
- [x] API endpoint `/api/valuation` (app/api/valuation/route.ts)
- [x] Dashboard page `/dashboard` with quick links
- [x] Database schema designed for Supabase (supabase/schema.sql)
- [x] Seed script to import sample data (supabase/seed.ts)
- [x] CSV export utility (data-export.csv) and script (export-csv.ts)
- [x] Test script (test-valuation.ts) verifies estimates
- [x] Git repository initialized
- [x] Build compiles without errors
- [x] GitHub repository created and code pushed: DrJonBrock/aus-car-valuation (public)
- [ ] **Action needed:** Create Vercel account (with Gmail) and import GitHub repo
- [ ] **Action needed:** Create Supabase project "AusCarValuation", run schema, obtain anon+service keys
- [ ] After Vercel+Supabase setup: deploy MVP and configure environment variables
- [ ] Test with real data/Luke's CX-3 after deployment
- [ ] Expand dataset with more car models (target 100+ listings)
- [ ] Add authentication and user features (future)

## Credentials (populated / pending)
**Vercel:**
- Account: (pending manual signup)
- API token: (pending)

**Supabase:**
- Project name: AusCarValuation (pending creation)
- URL: (pending)
- Anon key: (pending)
- Service role key: (pending)

**GitHub:**
- Account: DrJonBrock
- Repo: aus-car-valuation (live: https://github.com/DrJonBrock/aus-car-valuation)
- Status: Code pushed, ready for CI/CD

## Notes
- Valuation data currently based on sample listings + simple algorithm
- First MVP: form → estimate using make/model/year/km ranges and adjustments
- Later: implement web scraping for real-time listings, market adjustments, EV depreciation factors
- Monetization ideas: premium detailed reports, dealer API access, affiliate links
- Security: .env.local gitignored, RLS enabled in Supabase schema

## Local Testing
```bash
cd /home/lukef/.openclaw/workspace/projects/aus-car-valuation
npm run dev
# Open http://localhost:3000
# Example: Mazda CX-3, 2017, 80000 km, auto, petrol, good → ~$20k-$24k
```

## Deploy Steps (for Luke)
1. Create Vercel account (use Gmail: BobIsGettingStuffDone@gmail.com or your own)
2. Import GitHub repo: DrJonBrock/aus-car-valuation
3. Add environment variables in Vercel:
   - NEXT_PUBLIC_SUPABASE_URL
   - NEXT_PUBLIC_SUPABASE_ANON_KEY
   - SUPABASE_SERVICE_ROLE_KEY
4. Create Supabase project "AusCarValuation", run supabase/schema.sql in SQL editor
5. Copy Supabase keys to Vercel env vars and local `.env.local`
6. In Vercel, run seed: `npm run seed` (populates DB with sample data)
7. Verify deployment, test form

## Resources
- Workspace files: car-research-spreadsheet.csv (initial data)
- Target users: Australian used car buyers/sellers
- Competitors: Redbook (paid), carsales valuation (limited), CarsGuide

## Project Log
- **2025-03-29 21:00**: Project started, research complete
- **2025-03-29 21:30**: Next.js scaffolded, basic form and API created
- **2025-03-29 22:00**: Expanded dataset with CX-3 variants and EVs, build successful
- **2025-03-29 22:15**: Added Supabase schema, seed script, CSV export, dashboard page
- **2025-03-29 22:16**: Committed to git, ready for Luke to deploy in morning
- **2026-03-31 06:30**: GitHub repo created and pushed during heartbeat. Deployment pending Vercel+Supabase setup.
