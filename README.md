# Luminary — Next-Gen Learning Dashboard

A premium futuristic dark-mode student learning dashboard built with **Next.js App Router**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Supabase**.

---

## ✦ Architecture Overview

### Server / Client Component Split

| Component | Type | Reason |
|---|---|---|
| `app/dashboard/page.tsx` | **Server** | Async data fetch via `getCourses()` — zero client JS for initial data |
| `CoursesSection` (inline async fn) | **Server** | Direct Supabase call, result passed as prop |
| `CoursesGrid` | **Client** | Manages real-time Supabase subscription, `AnimatePresence` |
| `CourseCard` | **Client** | Hover state, `useInView` progress animation |
| `HeroTile` | **Client** | Floating orb animation, `AnimatedCounter` |
| `StatsTile` | **Client** | Staggered counter animations |
| `ActivityTile` | **Client** | Animated contribution grid cells |
| `BentoGrid` | **Client** | Framer Motion `staggerChildren` orchestration |
| `Sidebar` | **Client** | Collapse state, `layoutId` active indicator |
| `CursorSpotlight` | **Client** | Tracks `mousemove`, spring-lagged glow |
| `CommandPalette` | **Client** | Keyboard shortcut, modal state |
| `AnimatedCounter` | **Client** | `useInView` + `requestAnimationFrame` easing |

**Key principle:** All data fetching lives in Server Components (`lib/data.ts` → async Server Component). Client components receive data as props and handle only UI state and animations.

---

## ✦ Animation Strategy

### Staggered Page Load
```
BentoGrid (staggerContainerVariants)
  staggerChildren: 0.07s, delayChildren: 0.1s
  └─ Each card: fadeUpVariants
       opacity: 0 → 1
       y: 20 → 0  (spring: stiffness 300, damping 30)
```

### Hardware-Accelerated Only
Every animation uses **only** `transform` and `opacity`:
- ✅ `scale`, `translateY`, `translateX`, `scaleX`, `opacity`
- ❌ Never `width`, `height`, `margin`, `padding`

### Spring Physics (all hover states)
```ts
{ type: "spring", stiffness: 300, damping: 20 }
```

### Progress Bars — `useInView`
Progress bars use `useInView({ once: true })` so they fire exactly once when scrolled into the viewport. Animated via `scaleX` on `originX: 0` — never `width`.

### Sidebar Active Indicator
`layoutId="sidebar-active"` shared layout animation morphs the highlight between nav items with spring physics.

### Cursor Spotlight
`useMotionValue` + `useSpring` (stiffness: 120, damping: 20) creates a smooth lagging radial gradient that follows the cursor — hardware-accelerated via CSS `transform`.

### Animated Counters
`requestAnimationFrame` loop with `easeOutCubic` easing, triggered by `useInView`. Numbers count up from 0 on first scroll into view.

---

## ✦ Standout Features

| Feature | Why it stands out |
|---|---|
| **Cursor spotlight** | Radial gradient follows cursor with spring lag — Linear/Vercel aesthetic |
| **Real-time Supabase** | `supabase.channel()` subscription — course progress updates live without refresh |
| **`useInView` progress bars** | Progress only animates when card enters viewport — correct behavior |
| **Animated counters** | Stat numbers count up with easeOutCubic on first view |
| **⌘K Command palette** | Full keyboard-navigable command modal with filtered search |
| **Noise grain texture** | SVG noise overlay on cards — premium "glass" effect |
| **Shimmer on bar fill** | Light sweep across progress bar after it fills |

---

## ✦ Supabase Setup

### 1. Create a project
Go to [supabase.com](https://supabase.com) → New Project. Note your **Project URL** and **anon key**.

### 2. Enable Realtime (for live updates)
In your Supabase dashboard: **Database → Replication → Tables** → enable `courses`.

### 3. Run the SQL
Open **SQL Editor** → New query → paste and run:

```sql
CREATE TABLE public.courses (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title      TEXT NOT NULL,
  progress   INTEGER NOT NULL DEFAULT 0 CHECK (progress >= 0 AND progress <= 100),
  icon_name  TEXT NOT NULL DEFAULT 'BookOpen',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.courses ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read" ON public.courses
  FOR SELECT USING (true);

INSERT INTO public.courses (title, progress, icon_name) VALUES
  ('Advanced TypeScript Patterns', 72, 'Code2'),
  ('System Design Fundamentals',   45, 'Layers'),
  ('Machine Learning with Python', 28, 'Brain'),
  ('Full-Stack React & Next.js',   90, 'Terminal');
```

### 4. Set environment variables
```bash
cp .env.example .env.local
# Fill in:
# NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
# NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
```

---

## ✦ Local Development

```bash
npm install
npm run dev
# Open http://localhost:3000 → redirects to /dashboard
```

---

## ✦ Project Structure

```
app/
  layout.tsx              Root layout (fonts)
  page.tsx                → redirects to /dashboard
  dashboard/
    layout.tsx            Sidebar + TopBar + CursorSpotlight + CommandPalette
    page.tsx              SERVER: fetches Supabase data via async Server Component
    loading.tsx           Skeleton grid shown during initial load
    error.tsx             Error boundary with retry button

components/
  sidebar/Sidebar.tsx     Collapsible sidebar (layoutId animation) + mobile bottom nav
  cards/
    HeroTile.tsx          Welcome card, animated orbs, AnimatedCounter stats
    CourseCard.tsx        Dynamic icon, useInView progress bar, noise texture, glow
    CoursesGrid.tsx       CLIENT: Supabase realtime subscription + AnimatePresence
    ActivityTile.tsx      12-week contribution graph
    StatsTile.tsx         Quick stats with AnimatedCounter
  ui/
    BentoGrid.tsx         staggerChildren animation container
    TopBar.tsx            Sticky header, ⌘K button
    Skeleton.tsx          Pulsing skeleton variants for all tiles
    CursorSpotlight.tsx   Spring-lagged cursor radial glow
    CommandPalette.tsx    ⌘K modal with filtered command search
    AnimatedCounter.tsx   useInView + rAF easeOutCubic counter

lib/
  supabase.ts             createServerClient() factory + browser client
  data.ts                 getCourses() — server-only data fetcher
  animations.ts           All Framer Motion variants
  utils.ts                cn(), color maps, activity data generator

types/index.ts            Course, NavItem, ActivityDay interfaces
supabase-setup.sql        Full schema + RLS policy + seed data
```

---

## ✦ Challenges Faced

**1. Server/Client boundary with animations**
Framer Motion's `motion.*` components require `"use client"`. The solution was a clean split: Server Components fetch and pass data as props; Client Components handle all animation logic. `BentoGrid` is a thin client wrapper that provides the `staggerChildren` context.

**2. Progress bars and layout shifts**
Animating `width` on progress bars causes layout recalculations. The fix: animate `scaleX` from 0 to `progress/100` with `originX: 0`. Combined with `useInView`, bars only animate when visible — preventing invisible animations consuming resources.

**3. Real-time + Server Components**
Supabase real-time subscriptions require a browser WebSocket, so they live in a Client Component (`CoursesGrid`). The initial data comes from the Server Component (fast, SEO-friendly), then the client takes over for live updates — best of both worlds.

**4. Cursor spotlight performance**
Using `useMotionValue` + `useSpring` instead of React state means the cursor position never triggers re-renders. The DOM update happens directly via Framer Motion's optimized animation loop.

---

## ✦ Deployment (Vercel)

```bash
# Option A — CLI
npm i -g vercel
vercel
vercel env add NEXT_PUBLIC_SUPABASE_URL
vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY

# Option B — GitHub Import
# 1. Push to GitHub
# 2. Import at vercel.com/new
# 3. Settings → Environment Variables → add both keys
# 4. Deploy
```

After deploying, also enable **Realtime** in Supabase for the `courses` table so live updates work in production.

---

## ✦ Tech Stack

| Tech | Version | Role |
|---|---|---|
| Next.js | 14.x | App Router, Server Components, Suspense |
| TypeScript | 5.x | Full type safety |
| Tailwind CSS | 3.x | Utility-first styling |
| Framer Motion | 11.x | All animations — spring physics, layout, variants |
| Supabase | 2.x | PostgreSQL + Realtime subscriptions |
| Lucide React | latest | Dynamic icon system |
| Geist | latest | Typography (via `next/font`) |
