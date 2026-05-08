# Aura Tasks

[![Deploy to Cloudflare][![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/Zeyuzhao/aura-tasks-elegant-task-management)]

A modern, full-stack task management application built with React, Tailwind CSS, and Cloudflare Workers. This project provides a responsive UI with shadcn/ui components, API routes powered by Hono, and seamless deployment to Cloudflare Pages and Workers.

## Features

- **Responsive Design**: Mobile-first layout with Tailwind CSS and shadcn/ui components.
- **Theme Support**: Light/dark mode with automatic system preference detection.
- **API-First Architecture**: Backend routes in Cloudflare Workers using Hono for fast, edge-deployed APIs.
- **State Management**: TanStack Query for data fetching and caching.
- **Error Handling**: Global error boundaries and client-side error reporting.
- **Sidebar Layout**: Collapsible sidebar for navigation (customizable).
- **Type-Safe**: Full TypeScript support with proper type definitions for Workers.
- **Animations & Effects**: Smooth transitions, gradients, and Tailwind animations.
- **Development Tools**: Vite for fast HMR, Bun for package management.

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS, shadcn/ui, Lucide React icons, Framer Motion, TanStack Query, React Router, Sonner (toasts)
- **Backend**: Cloudflare Workers, Hono, TypeScript
- **UI/UX**: Radix UI primitives, Tailwind CSS Animate, clsx, tailwind-merge
- **Utilities**: Zod (validation), Immer, Zustand, date-fns, UUID
- **Dev Tools**: Bun, ESLint, Wrangler, Cloudflare Vite plugin

## Quick Start

1. **Clone the repository**:
   ```
   git clone <your-repo-url>
   cd aura-tasks-szqb8g7anns7depl7k3m0
   ```

2. **Install dependencies** (using Bun):
   ```
   bun install
   ```

3. **Start development server**:
   ```
   bun dev
   ```
   Open [http://localhost:3000](http://localhost:3000) to view the app.

4. **Build for production**:
   ```
   bun run build
   ```

## Development

### Scripts
- `bun dev`: Start Vite dev server (frontend + worker proxy).
- `bun build`: Build for production.
- `bun lint`: Run ESLint.
- `bun preview`: Preview production build.
- `bun cf-typegen`: Generate Worker types with Wrangler.
- `bun deploy`: Build and deploy to Cloudflare.

### Project Structure
```
├── src/              # React app (pages, components, hooks, lib)
├── worker/           # Cloudflare Worker API routes
├── public/           # Static assets
├── tailwind.config.js # Tailwind configuration
└── wrangler.jsonc    # Cloudflare deployment config
```

### Adding API Routes
Edit `worker/userRoutes.ts`:
```typescript
import { Hono } from "hono";

export function userRoutes(app: Hono) {
  app.get("/api/tasks", (c) => c.json({ tasks: [] }));
}
```
Routes are automatically loaded and protected by CORS.

### Customizing UI
- Replace `src/pages/HomePage.tsx` with your pages.
- Use shadcn/ui components from `@/components/ui/*`.
- Sidebar in `src/components/app-sidebar.tsx` – edit or remove `AppLayout`.

### Environment Variables
No env vars needed by default. Add to `wrangler.jsonc` for secrets:
```jsonc
[vars]
API_KEY = "your-key"
```

## Deployment

Deploy to Cloudflare with one command:

```
bun run deploy
```

Or manually:

1. **Login to Wrangler**:
   ```
   bunx wrangler login
   ```

2. **Deploy**:
   ```
   bun run build && bunx wrangler deploy
   ```

Your app will be live at `https://aura-tasks-szqb8g7anns7depl7k3m0.<your-subdomain>.workers.dev`.

[Deploy to Cloudflare][![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/Zeyuzhao/aura-tasks-elegant-task-management)

**Custom Domain**: Update `wrangler.jsonc` with your route and run `wrangler deploy`.

## Contributing

1. Fork the repo.
2. Create a feature branch (`git checkout -b feature-name`).
3. Commit changes (`git commit -m "Add feature"`).
4. Push (`git push origin feature-name`).
5. Open a Pull Request.

## License

MIT License. See [LICENSE](LICENSE) for details.

## Support

- [Cloudflare Workers Docs](https://developers.cloudflare.com/workers/)
- [shadcn/ui](https://ui.shadcn.com/)
- [Wrangler CLI](https://developers.cloudflare.com/workers/wrangler/)

Built with ❤️ for Cloudflare.