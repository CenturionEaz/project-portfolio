# Developer Project Portfolio

A modern, animated personal developer portfolio built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, and **Framer Motion**.

## Features

- **Animated Page Transitions & Loading Screen**: Smooth entrance animations powered by `framer-motion` and `AnimatePresence`.
- **Interactive Project Showcase**: Filterable project cards across categories (`frontend`, `ml`, `ai`) with technology badges, descriptions, and demo/repository links.
- **Multi-Route Navigation**: Client-side routing via `react-router-dom` (`/` for the main portfolio and `/more/*` for extended sections).
- **Responsive Design**: Styled with Tailwind CSS and crisp iconography from `lucide-react`.

## Tech Stack

- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite 5
- **Styling**: Tailwind CSS + PostCSS + Autoprefixer
- **Animations**: Framer Motion
- **Routing**: React Router v6
- **Icons**: Lucide React

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite development server |
| `npm run build` | Build production bundle into `dist/` |
| `npm run lint` | Run ESLint across the project |
| `npm run preview` | Preview the production build locally |
