# 🎨 GoodVibes

> A modern, production-ready React template with best practices and a feature-based architecture.

## ✨ Overview

**GoodVibes** is a carefully crafted React starter template built with the latest technologies and architectural patterns. It provides a solid foundation for building scalable web applications with excellent developer experience and maintainable code structure.

## 🚀 Tech Stack

- **[Vite](https://vitejs.dev)** - Lightning-fast build tool with instant HMR
- **[React 19](https://react.dev)** - Latest React with modern features
- **[TypeScript](https://www.typescriptlang.org)** - Type-safe development
- **[Tailwind CSS v4](https://tailwindcss.com)** - Utility-first styling with native Vite integration
- **[shadcn/ui](https://ui.shadcn.com)** - High-quality, accessible component system
- **[React Router 7](https://reactrouter.com)** - Modern routing solution
- **[Zustand](https://zustand-demo.pmnd.rs)** - Lightweight state management
- **[TanStack Form](https://tanstack.com/form)** - Powerful form management
- **[Zod](https://zod.dev)** - TypeScript-first schema validation
- **[Vitest](https://vitest.dev)** - Fast, Vite-native testing

## 🎯 Key Features

### 📁 Feature-Based Architecture
Organized around features rather than file types, promoting:
- **Code colocation** - Related code lives together
- **Encapsulation** - Features are self-contained modules
- **Scalability** - Easy to add/remove features without affecting the entire codebase
- **Team collaboration** - Multiple teams can work on different features independently

```
src/
├── features/          # Feature modules
│   └── <feature>/
│       ├── routes/
│       ├── components/
│       ├── store/
│       └── ...
├── components/        # Shared UI components
├── lib/              # Utilities
├── store/            # Global state
└── ...
```

### 🎨 Modern UI/UX
- **Dark mode support** with persistent theme switching
- **shadcn/ui components** - Beautifully designed, fully accessible
- **Tailwind CSS v4** - Latest features and performance improvements
- **Lucide Icons** - Consistent, beautiful icon library

### 🔧 Developer Experience
- **Type-safe** - Full TypeScript coverage
- **ESLint configured** - Code quality enforcement
- **Path aliases** - Clean imports with `@/` prefix
- **Hot Module Replacement** - Instant feedback during development

### 📦 Best Practices Built-in
- Feature isolation rules (no cross-feature imports)
- Component variant patterns with CVA
- Form validation with Zod schemas
- State management patterns
- Testing setup with Vitest

## 🏃 Quick Start

### Prerequisites
- Node.js 18+ (recommended: 20+)
- npm, pnpm, or yarn

### Installation

```bash
# Clone the repository
git clone <repository-url> my-app
cd my-app

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be running at `http://localhost:5173`

### Available Scripts

```bash
npm run dev        # Start development server
npm run build      # Build for production
npm run preview    # Preview production build
npm run lint       # Run ESLint
npm run test       # Run tests with Vitest
```

## 📖 Project Structure

```
goodvibes/
├── public/              # Static assets
├── src/
│   ├── features/        # Feature modules (recommended pattern)
│   │   └── <feature>/
│   │       ├── routes/       # Feature-specific routes
│   │       ├── components/   # Feature-specific components
│   │       ├── api/          # API calls & data fetching
│   │       ├── store/        # Feature state (Zustand)
│   │       ├── types/        # TypeScript types
│   │       ├── schemas/      # Zod validation schemas
│   │       ├── hooks/        # Feature-specific hooks
│   │       └── tests/        # Feature tests
│   ├── components/      # Shared UI components
│   │   └── ui/          # shadcn/ui components
│   ├── lib/             # Utility functions
│   ├── store/           # Global state (Zustand)
│   ├── router/          # Routing configuration
│   ├── hooks/           # Shared custom hooks
│   ├── types/           # Shared TypeScript types
│   ├── config/          # App configuration
│   ├── constants/       # App constants
│   ├── App.tsx          # Root component
│   ├── main.tsx         # Entry point
│   └── index.css        # Global styles
├── docs/
│   └── AGENTS.md        # Detailed documentation
├── vite.config.ts       # Vite configuration
├── tsconfig.json        # TypeScript configuration
└── package.json         # Dependencies
```

## 🎓 Architecture Philosophy

### Feature-Based Organization

Instead of organizing by file type (components, hooks, utils), GoodVibes uses a **feature-based structure** where each feature is a self-contained module with its own components, state, routes, and business logic.

**Key Rule:** Features should NOT import from other features. Share common code through top-level folders (`components/`, `lib/`, `hooks/`, etc.).

### Shared Resources

Top-level folders contain reusable code that can be imported by any feature:

- **`components/ui/`** - shadcn/ui base components (Button, Card, Input, etc.)
- **`lib/`** - Utility functions (cn helper, date formatters, etc.)
- **`store/`** - Global app state (theme, auth, etc.)
- **`hooks/`** - Shared custom hooks (useDebounce, useMediaQuery, etc.)
- **`types/`** - Shared TypeScript types and interfaces
- **`config/`** - Configuration (API URLs, feature flags, etc.)
- **`constants/`** - App-wide constants

### Component Hierarchy

1. **Base Components** (`src/components/ui/`)
   - Generic, reusable UI components
   - No business logic
   - Use CVA for managing variants

2. **Feature Components** (`src/features/<feature>/components/`)
   - Feature-specific components
   - Include business logic
   - Compose from base components

### State Management Strategy

- **Global State** (Zustand) - App-wide state like theme, authentication, user preferences
- **Feature State** (Zustand) - Feature-specific state that doesn't need to be shared
- **Form State** (TanStack Form + Zod) - Form handling with validation
- **Server State** (TanStack Query) - API data fetching and caching (when needed)

## 🛠️ Development Workflow

### Adding a New Feature

1. **Create feature structure:**
```bash
mkdir -p src/features/my-feature/{routes,components,api,store,types,schemas,tests}
```

2. **Define types and Zod schemas** in `types/` and `schemas/` folders

3. **Create feature components** in `components/` folder

4. **Setup feature state** (if needed) in `store/` folder

5. **Configure feature routes** in `routes/` folder

6. **Add routes to main router** in `src/router/index.tsx`

### Adding shadcn/ui Components

```bash
npx shadcn@latest add button
npx shadcn@latest add card
npx shadcn@latest add input
npx shadcn@latest add form
# ... etc
```

Components are automatically added to `src/components/ui/`

### Path Aliases

The project uses `@/` as an alias for the `src/` directory:

- `@/components/ui/button` → `src/components/ui/button`
- `@/lib/utils` → `src/lib/utils`
- `@/features/todos/store` → `src/features/todos/store`

## 📝 Code Style Guidelines

### File Naming Conventions
- **Components:** `PascalCase.tsx` (e.g., `UserCard.tsx`)
- **Utilities:** `camelCase.ts` (e.g., `formatDate.ts`)
- **Constants:** `UPPER_SNAKE_CASE.ts` (e.g., `API_ENDPOINTS.ts`)
- **Types:** `PascalCase.ts` (e.g., `User.ts`)

### Import Order
1. External dependencies (React, third-party libraries)
2. Internal imports using `@/` alias
3. Relative imports
4. Types (if importing separately)

### Component Structure Pattern
1. Imports at the top
2. Type definitions
3. Component function
   - Hooks first
   - Event handlers
   - Helper functions
   - Render/return statement

## 🧪 Testing

Run tests with Vitest:

```bash
npm run test              # Run all tests
npm run test:watch        # Watch mode
npm run test:coverage     # Generate coverage report
npm run test:ui           # Open Vitest UI
```

Place tests in `tests/` folder within each feature or alongside components.

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```bash
VITE_API_URL=https://api.example.com
VITE_APP_NAME=GoodVibes
VITE_ENABLE_ANALYTICS=true
```

All Vite environment variables must be prefixed with `VITE_` to be accessible in the app.

### TypeScript Configuration

- **`tsconfig.json`** - Base configuration
- **`tsconfig.app.json`** - App-specific settings
- **`tsconfig.node.json`** - Node/build tooling settings

### ESLint Configuration

ESLint is configured with modern flat config in `eslint.config.js`:
- TypeScript rules
- React hooks rules
- React refresh rules

Consider adding feature isolation rules to prevent cross-feature imports.

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

Output will be in the `dist/` directory, optimized and ready to deploy.

### Preview Production Build Locally

```bash
npm run preview
```

### Deployment Platforms

The build output is static and can be deployed to:
- **Vercel** - Zero-config deployment
- **Netlify** - Automatic builds and deploys
- **AWS S3 + CloudFront** - Scalable static hosting
- **GitHub Pages** - Free hosting for public repos
- **Any static hosting service**

## 📚 Documentation

For comprehensive documentation including:
- Detailed architectural patterns
- State management strategies
- Form handling best practices
- TypeScript patterns and tips
- Testing strategies
- Component variant patterns
- ESLint rules for feature isolation
- And much more...

**See [docs/AGENTS.md](./docs/AGENTS.md)** - Complete guide for developers and AI agents.

## 🤝 Contributing

Contributions are welcome! Please follow these guidelines:

1. Follow the existing code style and patterns
2. Respect feature isolation (no cross-feature imports)
3. Write tests for new features
4. Update documentation when adding features
5. Use conventional commit messages

## 📄 License

[Your License Here]

## 🙏 Acknowledgments

Built with amazing open-source tools:
- [Vite](https://vitejs.dev) by Evan You and the Vite team
- [React](https://react.dev) by Meta
- [Tailwind CSS](https://tailwindcss.com) by Tailwind Labs
- [shadcn/ui](https://ui.shadcn.com) by shadcn
- [Zustand](https://zustand-demo.pmnd.rs) by Poimandres
- And many more awesome projects!

---

**Ready for some Good Vibes?** 🎉

Start building your next amazing project with this template!
