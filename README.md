# VendorHub Website — Marketing & Landing Site

The public-facing marketing website for VendorHub, built with **React 19**, **TypeScript**, **React Router v7**, **Framer Motion**, and **Tailwind CSS v4**.

---

## Pages

| Route | Page |
|---|---|
| `/` | Home — hero, features, stats, how-it-works, testimonials, CTA |
| `/features` | Detailed feature breakdown |
| `/pricing` | Subscription plans (monthly / yearly toggle) |
| `/about` | Company story |
| `/blog` | Blog listing |
| `/contact` | Contact form |
| `/login` | User login |
| `/register` | User registration |

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 19 + TypeScript 5 |
| Routing | React Router v7 |
| Styling | Tailwind CSS v4 |
| Animations | Framer Motion |
| Build Tool | Vite 6 |

---

## Getting Started

### Prerequisites

- Node.js 18+

### Setup

```bash
# 1. Install dependencies
npm install

# 2. Configure environment
cp .env.example .env
# Edit .env — set VITE_API_URL and VITE_ADMIN_URL

# 3. Start development server
npm run dev
```

The website will be available at `http://localhost:5174`.

### Environment Variables

| Variable | Description | Default |
|---|---|---|
| `VITE_API_URL` | VendorHub API base URL | `http://localhost:3001/api` |
| `VITE_ADMIN_URL` | Admin dashboard URL (for "Go to Dashboard" links) | `http://localhost:5173` |

### Build for Production

```bash
npm run build
```

Output will be in the `dist/` folder.

---

## Project Structure

```
src/
├── components/
│   ├── layout/          # Navbar, Footer
│   ├── sections/        # Home page sections (Hero, Features, Pricing, etc.)
│   └── ui/              # Reusable UI components (AnimateIn, ScrollToTop)
├── lib/
│   ├── api-client.ts    # Fetch wrapper
│   ├── auth-context.tsx # Authentication context
│   └── utils.ts         # Utility helpers
├── pages/               # Full page components
├── App.tsx              # Router configuration
└── main.tsx             # Entry point
```

---

## License

Regular / Extended License — Envato Market.
