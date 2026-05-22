# Reelax Billing Dashboard

A pixel-perfect, responsive React web application based on a Figma checkout/billing page design.

## Features
- **Pixel-Perfect Implementation:** Close adherence to visual layout, typography, and spacing.
- **Component-Based Architecture:** Modular, reusable common elements.
- **Responsive Design:** Adaptive layout for Mobile, Tablet, and Desktop.
- **No Over-Engineering:** Clean, straightforward React code using modern hooks.

## Tech Stack
- React 19
- Vite
- Tailwind CSS v4
- Lucide React Icons

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run local development server:
   ```bash
   npm run dev
   ```

3. Build for production:
   ```bash
   npm run build
   ```

## Folder Structure
```
src/
├── components/
│   ├── common/      # Reusable UI elements (Button, Input, etc.)
│   ├── layout/      # Shell components (Navbar, LayoutWrapper)
│   └── checkout/    # Feature-specific components for the billing page
├── App.tsx          # Main assembly
├── index.css        # Tailwind config and tokens
└── main.tsx         # Entry point
```

## Deployment
Can be easily deployed to Vercel or Netlify. Just connect your repository and use the defaults for Vite (`npm run build`, `dist` directory).
