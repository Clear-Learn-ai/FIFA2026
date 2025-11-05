# 🚀 Quick Start Guide - FIFA 2026 Toronto Map

Get up and running in 5 minutes!

## Prerequisites

- Node.js 18+ installed
- A Mapbox account (free tier works!)

---

## Step 1: Get Your Mapbox Token (2 minutes)

1. Go to [https://account.mapbox.com/](https://account.mapbox.com/)
2. Sign up for a free account
3. Go to **Tokens** page
4. Click "Create a token"
5. Give it a name (e.g., "FIFA2026")
6. Keep default scopes (at minimum: `styles:read`)
7. Click "Create token"
8. **Copy the token** (starts with `pk.`)

---

## Step 2: Install Dependencies (1 minute)

```bash
cd fifa2026
npm install
```

---

## Step 3: Add Your Mapbox Token (30 seconds)

Create a `.env.local` file:

```bash
cp .env.local.example .env.local
```

Edit `.env.local` and replace `your_mapbox_token_here` with your actual token:

```env
NEXT_PUBLIC_MAPBOX_TOKEN=pk.eyJ1IjoieW91cnVzZXJuYW1lIiwiYSI6ImNscXh4eHh4In0.xxxxx
```

---

## Step 4: Run the App! (10 seconds)

```bash
npm run dev
```

Open your browser to:
```
http://localhost:3010
```

**🎉 You should now see the interactive 3D map of Toronto!**

---

## What You'll See

- **8 animated neighborhood markers** - Click them to explore cultural districts
- **18+ restaurant markers** - Find dining spots by culture
- **10+ hotel markers** - See accommodation options with match-day pricing
- **BMO Field stadium** - The main FIFA 2026 venue
- **Interactive sidebar** - Filter neighborhoods, restaurants, transit, hotels
- **3D colorful buildings** - Buildings change color by height

---

## How to Use

### Explore Neighborhoods
1. Click the **sidebar** on the left
2. Click any neighborhood (e.g., "Little Portugal")
3. The map will fly to that location
4. Click the floating marker to see details

### Find Restaurants
1. Toggle "Restaurants & Dining" in the sidebar
2. Green dots with 📺 = viewing venues for matches
3. Click any marker for restaurant details

### View Transit Routes
1. Toggle "TTC Transit Routes" in the sidebar
2. See subway lines (yellow/green) and streetcars (red dashed)
3. Routes show how to get to BMO Field

### Find Hotels
1. Toggle "Hotels & Accommodation" in the sidebar
2. 🏨 = Hotels | 🏠 = Airbnb
3. Red dot = Near BMO Field
4. Click for match-day pricing

---

## Troubleshooting

### Map doesn't load?
- Check that your Mapbox token is correct in `.env.local`
- Make sure the token starts with `pk.`
- Restart the dev server (`Ctrl+C`, then `npm run dev`)

### Port 3010 already in use?
Edit `package.json` and change the port:
```json
"dev": "next dev -p 3011"
```

### TypeScript errors?
Run type check:
```bash
npm run type-check
```

---

## Next Steps

- Add your own favorite restaurants to `/src/data/restaurants.ts`
- Customize neighborhood colors in `/src/data/neighborhoods.ts`
- Add more hotels to `/src/data/hotels.ts`
- Explore the codebase and make it your own!

---

## Project Structure

```
fifa2026/
├── src/
│   ├── app/              # Next.js pages
│   ├── components/       # React components
│   │   ├── EnhancedTorontoMap.tsx    # Main 3D map
│   │   ├── MapSidebar.tsx            # Filter sidebar
│   │   └── Header.tsx                # Top navigation
│   ├── data/             # Data files
│   │   ├── neighborhoods.ts          # 8 cultural areas
│   │   ├── restaurants.ts            # 18+ restaurants
│   │   ├── hotels.ts                 # 10+ hotels
│   │   ├── matches.ts                # FIFA 2026 matches
│   │   └── transit.ts                # TTC routes
│   ├── lib/              # Utilities
│   │   ├── mapStyles.ts              # Marker creators
│   │   └── transitRoutes.ts          # Route visualization
│   └── store/            # State management
│       └── useMapStore.ts            # Zustand store
```

---

## Commands

```bash
npm run dev          # Start development server (port 3010)
npm run build        # Build for production
npm run start        # Start production server
npm run type-check   # Check TypeScript errors
npm run lint         # Run ESLint
```

---

## Need Help?

- Check the main [README.md](./README.md)
- Open an issue on GitHub
- Email: support@fifa2026toronto.ca (placeholder)

---

**Enjoy exploring Toronto for FIFA 2026! 🇨🇦⚽🎉**
