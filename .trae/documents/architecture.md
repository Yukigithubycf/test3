# Technical Architecture Document

## 1. Tech Stack
- **Framework:** React 18 + Vite (TypeScript via `react-ts` template)
- **Styling:** Tailwind CSS
- **Animations:** 
  - Framer Motion (Element entry/exit)
  - GSAP (Complex timelines, sequences)
- **Interaction:** Swiper (React) for vertical full-page scrolling
- **Icons:** lucide-react

## 2. Directory Structure
```
src/
├── components/
│   ├── IntroSection.tsx
│   ├── MeteorSection.tsx
│   └── FireworkSection.tsx
├── App.tsx       # Main entry with Swiper
├── main.tsx      # Entry point
├── index.css     # Global styles (Tailwind + reset)
└── vite-env.d.ts
```

## 3. Key Dependencies
- `react`, `react-dom`
- `swiper`
- `framer-motion`
- `gsap`
- `lucide-react`
- `tailwindcss`, `postcss`, `autoprefixer`

## 4. Implementation Details
- **Swiper Config:** `direction="vertical"`, `mousewheel={true}`, `modules={[Mousewheel]}`.
- **Responsiveness:** `h-full`, `w-full` on all slides. `overflow-hidden` on body.
