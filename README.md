# 🇨🇦⚽ FIFA 2026 Toronto - Interactive City Guide

> **A playful, colorful, 3D interactive map to help FIFA World Cup 2026 visitors navigate Toronto like a local**

![FIFA 2026 Toronto](https://img.shields.io/badge/FIFA-2026-B4975A?style=for-the-badge)
![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue?style=for-the-badge&logo=typescript)
![Mapbox](https://img.shields.io/badge/Mapbox-3D-00B2A9?style=for-the-badge)

---

## 🎯 Mission

Create an **immersive, playful, data-rich 3D map** that helps FIFA 2026 visitors:
- 🗺️ Navigate Toronto's cultural neighborhoods
- ⚽ Find match venues and viewing spots
- 🚇 Use smart transit routing to avoid traffic
- 🍽️ Discover authentic restaurants by culture
- 🏨 Book accommodations near/far from venues
- ⏰ Plan travel around match schedules
- 🚦 **Decongest the city** while keeping it fun!

---

## ✨ Features

### 🎨 **Cultural Neighborhoods**
- Little Portugal 🇵🇹
- Greektown 🇬🇷
- Chinatown 🇨🇳
- Little Italy 🇮🇹
- Little India 🇮🇳
- Koreatown 🇰🇷
- Little Caribbean 🇯🇲
- And more!

Each neighborhood is:
- Color-coded and animated
- Highlighted with cultural landmarks
- Packed with restaurant recommendations
- Visually playful and engaging

### ⚽ **Match Information**
- 6 FIFA 2026 matches at BMO Field
- Real-time match schedules
- Capacity: 45,500 fans
- Traffic predictions for each match
- Best arrival times

### 🚇 **Smart Transit**
- TTC subway, streetcar, and bus routes
- GO Transit integration
- Real-time traffic predictions
- Route optimization
- "Leave by" recommendations

### 🏨 **Accommodation**
- Hotels near/far from venues
- Airbnb integration
- Pricing information
- Availability during matches

### 📊 **Data Sources**
- Google Maps API
- Apple Maps data
- Waze traffic data
- TTC real-time API
- FIFA official match data
- Toronto Open Data

---

## 🛠️ Tech Stack

| Category | Technology |
|----------|-----------|
| **Framework** | Next.js 14 (App Router) |
| **Language** | TypeScript 5.6 |
| **3D Mapping** | Mapbox GL JS 3.7 |
| **3D Visualizations** | Deck.gl 9.0 |
| **3D Graphics** | Three.js + React Three Fiber |
| **Styling** | Tailwind CSS 3.4 |
| **Animations** | Framer Motion 11 |
| **State Management** | Zustand 5.0 |
| **Data Fetching** | TanStack Query 5 |
| **Deployment** | Vercel |

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ (20 LTS recommended)
- npm or yarn
- Mapbox account (free tier works!)

### Installation

1. **Clone the repository**
```bash
git clone git@github.com:Clear-Learn-ai/FIFA2026.git
cd FIFA2026
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
```bash
cp .env.local.example .env.local
```

Then edit `.env.local` and add your API keys:
```env
NEXT_PUBLIC_MAPBOX_TOKEN=your_mapbox_token_here
```

4. **Run development server**
```bash
npm run dev
```

5. **Open your browser**
```
http://localhost:3000
```

---

## 📁 Project Structure

```
fifa2026/
├── src/
│   ├── app/                    # Next.js 14 App Router
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx            # Home page
│   │   └── globals.css         # Global styles
│   ├── components/             # React components
│   │   ├── Header.tsx          # Navigation header
│   │   ├── TorontoMap.tsx      # 3D Mapbox map
│   │   ├── InfoPanel.tsx       # Information sidebar
│   │   └── LoadingMap.tsx      # Loading state
│   ├── data/                   # Static data
│   │   ├── neighborhoods.ts    # Cultural areas
│   │   ├── matches.ts          # FIFA match data
│   │   └── transit.ts          # TTC routes & traffic
│   └── lib/                    # Utilities (future)
├── public/                     # Static assets
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.mjs
```

---

## 🎨 Design System

### Colors

**FIFA 2026 Brand**
- Primary: `#B4975A` (FIFA Gold)
- Secondary: `#00205B` (FIFA Dark Blue)
- Accent: `#E4002B` (FIFA Red)

**Toronto Vibrant Palette**
- Teal: `#00B2A9`
- Coral: `#FF6B6B`
- Sunshine: `#FFD93D`
- Green: `#6BCB77`
- Lavender: `#9D84B7`
- Orange: `#FF8C42`
- Pink: `#FF6FB5`

**Neighborhood Colors**
- Portuguese: `#FF4646`
- Italian: `#00843D`
- Greek: `#0D5EAF`
- Chinese: `#DE2910`
- Indian: `#FF9933`
- Korean: `#003478`
- Caribbean: `#FCD116`

### Typography
- **Display**: Poppins (Bold, Playful)
- **Body**: Inter (Clean, Readable)

---

## 🗺️ Mapbox Setup

1. **Get a free Mapbox token**
   - Go to [mapbox.com](https://mapbox.com)
   - Sign up for free account
   - Create a token with `styles:read` permission

2. **Add to `.env.local`**
```env
NEXT_PUBLIC_MAPBOX_TOKEN=pk.eyJ1IjoieW91cnVzZXJuYW1lIiwiYSI6ImNscXh4eHh4In0.xxxxx
```

3. **Customize map style** (optional)
   - Create custom style in Mapbox Studio
   - Replace `mapbox://styles/mapbox/streets-v12` with your style URL

---

## 📊 Data Integration (Future)

### APIs to Integrate
- [ ] **TTC Real-Time API** - Live transit data
- [ ] **Google Maps API** - Places, routing, traffic
- [ ] **Waze API** - Real-time traffic conditions
- [ ] **FIFA Official API** - Match schedules, teams
- [ ] **Airbnb API** - Accommodation availability
- [ ] **Hotels.com API** - Hotel pricing
- [ ] **OpenWeather API** - Match day weather
- [ ] **Toronto Open Data** - City datasets

---

## 🎯 Roadmap

### Phase 1: Foundation ✅
- [x] Next.js 14 setup
- [x] TypeScript configuration
- [x] Tailwind CSS + custom colors
- [x] Mapbox 3D map integration
- [x] Basic components (Header, Map, InfoPanel)
- [x] Cultural neighborhood data
- [x] FIFA match data
- [x] TTC transit routes

### Phase 2: Interactive Features 🚧
- [ ] Click neighborhoods to see details
- [ ] Animated neighborhood highlights
- [ ] Restaurant markers with popups
- [ ] Match day countdown timers
- [ ] Transit route visualization
- [ ] Traffic heatmaps

### Phase 3: Advanced Routing 📅
- [ ] Real-time TTC integration
- [ ] Traffic predictions (match days)
- [ ] Route optimization
- [ ] "Leave by" recommendations
- [ ] Alternative route suggestions

### Phase 4: Accommodation & Dining 📅
- [ ] Hotel markers with pricing
- [ ] Airbnb integration
- [ ] Restaurant filters (by culture)
- [ ] Booking links
- [ ] Reviews integration

### Phase 5: Polish & Deploy 📅
- [ ] Performance optimization
- [ ] Mobile responsive design
- [ ] Accessibility (WCAG 2.1)
- [ ] SEO optimization
- [ ] Vercel deployment

---

## 🤝 Contributing

This project is currently in **active development**. Contributions welcome!

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

---

## 📄 License

MIT License - feel free to use this project as inspiration!

---

## 🙏 Credits

Built with ❤️ for FIFA World Cup 2026 visitors

**Data Sources:**
- Mapbox for 3D mapping
- TTC for transit data
- Toronto Open Data
- FIFA official resources

---

## 📞 Support

Questions? Issues? Suggestions?

- Open an [issue](https://github.com/Clear-Learn-ai/FIFA2026/issues)
- Email: support@fifa2026toronto.ca (placeholder)

---

**Let's make Toronto's FIFA 2026 experience unforgettable! 🇨🇦⚽🎉**
