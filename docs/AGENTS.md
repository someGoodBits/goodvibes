# GoodVibes Project Documentation

## 🎯 Project Overview

**GoodVibes** is a modern React application built with cutting-edge technologies and best practices. This document serves as a guide for AI agents and developers working on this codebase.

---

## 🛠️ Tech Stack

### Core Framework
- **Vite** - Next-generation frontend build tool with instant HMR
- **React 19.2** - UI library with latest features
- **TypeScript 5.9** - Type-safe JavaScript with strict typing

### Styling
- **Tailwind CSS v4** - Utility-first CSS framework (latest version with improved performance)
- **@tailwindcss/vite** - Native Vite integration for optimal DX
- **tw-animate-css** - Animation utilities for Tailwind
- **class-variance-authority (CVA)** - Type-safe variant management for components
- **clsx + tailwind-merge** - Conditional class name composition

### UI Components
- **shadcn/ui** - High-quality, accessible component system built on Radix UI
- **Lucide React** - Beautiful, consistent icon library
- **Sonner** - Toast/notification system

### Routing
- **React Router 7.11** - Declarative routing for React applications
- Uses `createBrowserRouter` for data router pattern

### State Management
- **Zustand 5.0** - Lightweight, performant state management
- Supports middleware (persist, devtools)
- No boilerplate, simple API

### Forms & Validation
- **TanStack Form 1.27** - Powerful, type-safe form hooks
- **Zod 4.3** - TypeScript-first schema validation
- Seamless integration for form validation

### Testing
- **Vitest 4.0** - Fast, Vite-native unit testing framework

### Additional Tools
- **ESLint 9** - Modern flat config for code linting
- **vite-plugin-svgr** - Import SVGs as React components
- **next-themes** - Theme management (light/dark mode)

---

## 📁 Current Folder Structure

```
goodvibes/
├── public/              # Static assets
├── src/
│   ├── assets/          # Images, fonts, etc.
│   ├── components/      # Shared UI components
│   │   └── ui/          # shadcn/ui components
│   ├── features/        # Feature-based modules (RECOMMENDED APPROACH)
│   ├── lib/             # Utility functions
│   │   └── utils.ts     # cn() helper for class merging
│   ├── pages/           # Page components (legacy pattern)
│   │   ├── Home.tsx
│   │   └── NotFound.tsx
│   ├── router/          # Routing configuration
│   │   └── index.tsx
│   ├── store/           # Global state stores
│   │   └── app.ts       # App-wide state (theme, etc.)
│   ├── App.tsx          # Root component
│   ├── main.tsx         # Application entry point
│   └── index.css        # Global styles & Tailwind imports
├── docs/                # Documentation
│   └── AGENTS.md        # This file
├── components.json      # shadcn/ui configuration
├── vite.config.ts       # Vite configuration
├── tsconfig.json        # TypeScript configuration
└── package.json         # Dependencies & scripts
```

---

## 🏗️ Recommended Architecture: Feature-Based Structure

### Why Feature-Based?

Feature-based architecture scales better than the traditional "components/pages" separation. It promotes:
- **Colocation**: Related code lives together
- **Encapsulation**: Features are self-contained modules
- **Maintainability**: Easy to locate and modify feature-specific code
- **Scalability**: Add/remove features without affecting the entire codebase
- **Team Collaboration**: Multiple teams can work on different features independently

### Structure

```
src/
├── features/                    # Feature modules
│   ├── <feature-name>/         # e.g., auth, dashboard, profile, etc.
│   │   ├── routes/             # Feature-specific routes & layouts
│   │   │   ├── index.tsx       # Route configuration
│   │   │   └── FeatureLayout.tsx
│   │   ├── components/         # Feature-specific components (NOT reusable)
│   │   │   ├── FeatureCard.tsx
│   │   │   └── FeatureForm.tsx
│   │   ├── api/                # API calls & data fetching for this feature
│   │   │   ├── queries.ts      # React Query/TanStack Query hooks
│   │   │   └── mutations.ts
│   │   ├── store/              # Feature-specific state (Zustand stores)
│   │   │   └── featureStore.ts
│   │   ├── types/              # TypeScript types/interfaces
│   │   │   └── index.ts
│   │   ├── schemas/            # Zod validation schemas
│   │   │   └── validation.ts
│   │   ├── hooks/              # Feature-specific custom hooks
│   │   │   └── useFeature.ts
│   │   ├── utils/              # Feature-specific utilities
│   │   │   └── helpers.ts
│   │   └── tests/              # Feature tests
│   │       └── Feature.test.tsx
│   │
│   └── index.ts                # Optional: Public API barrel export
│
├── components/                  # Shared UI components (shadcn/ui, custom)
│   ├── ui/                     # shadcn/ui components
│   │   ├── button.tsx
│   │   ├── input.tsx
│   │   └── ...
│   └── layout/                 # Layout components
│       ├── Header.tsx
│       └── Footer.tsx
│
├── lib/                        # Shared utilities & helpers
│   ├── utils.ts
│   ├── api-client.ts
│   └── date.ts
│
├── config/                     # App configuration
│   ├── env.ts
│   └── routes.ts
│
├── constants/                  # App-wide constants
│   └── index.ts
│
├── types/                      # Shared TypeScript types
│   └── common.ts
│
├── hooks/                      # Shared custom hooks
│   ├── useDebounce.ts
│   └── useMediaQuery.ts
│
├── store/                      # Global/shared state
│   └── app.ts
│
├── router/                     # Application routing
│   └── index.tsx
│
├── assets/                     # Static assets
├── App.tsx
├── main.tsx
└── index.css
```

### Migration Path

**Current state**: Using `pages/` and `components/` pattern  
**Target state**: Feature-based with `features/` and top-level shared folders

**Steps to migrate**:
1. Keep existing top-level folders (`components/`, `lib/`, `store/`, etc.)
2. Create `src/features/` directory for new feature modules
3. Organize shared resources at top level:
   - `src/components/ui/` - UI components (already in place)
   - `src/lib/` - Utilities (already in place)
   - `src/store/` - Global state (already in place)
   - Add `src/config/`, `src/constants/`, `src/hooks/`, `src/types/` as needed
4. For each new feature, create under `src/features/<feature-name>/`
5. Gradually migrate existing pages to features

---

## 🎯 Architecture Rules & Best Practices

### 1. **Feature Isolation Rule** ⚠️

**Critical**: Features MUST NOT import from other features directly.

```typescript
// ❌ BAD: Cross-feature imports
import { UserCard } from '@/features/users/components/UserCard';
// Used in features/dashboard/components/DashboardView.tsx

// ✅ GOOD: Import from top-level shared folders
import { Card } from '@/components/ui/card';
// Or move component to top-level components if it's truly reusable
```

**Enforce with ESLint**: Add custom rule to prevent cross-feature imports

```javascript
// eslint.config.js
{
  rules: {
    'no-restricted-imports': ['error', {
      patterns: [{
        group: ['*/features/*/*'],
        message: 'Direct feature-to-feature imports are not allowed. Import from top-level folders (components, lib, store, etc.) instead.'
      }]
    }]
  }
}
```

### 2. **Component Organization**

#### shadcn/ui Components
- Location: `src/components/ui/`
- These are base components, keep them generic
- Use CVA for variants (see `button-variants.ts`)
- Don't add business logic here

```typescript
// button-variants.ts
import { cva } from 'class-variance-authority';

export const buttonVariants = cva(
  'inline-flex items-center justify-center rounded-md transition-colors',
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground hover:bg-primary/90',
        outline: 'border border-input hover:bg-accent',
        // ...
      },
      size: {
        default: 'h-10 px-4 py-2',
        sm: 'h-9 rounded-md px-3',
        lg: 'h-11 rounded-md px-8',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);
```

#### Feature Components
- Location: `src/features/<feature>/components/`
- Specific to the feature's domain
- Can use top-level UI components
- Include business logic

### 3. **State Management with Zustand**

#### Global State Pattern
```typescript
// src/store/app.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AppState {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      theme: 'light',
      toggleTheme: () => set((state) => ({ 
        theme: state.theme === 'light' ? 'dark' : 'light' 
      })),
    }),
    { name: 'app-storage' }
  )
);
```

#### Feature State Pattern
```typescript
// src/features/todos/store/todoStore.ts
import { create } from 'zustand';

interface Todo {
  id: string;
  title: string;
  completed: boolean;
}

interface TodoState {
  todos: Todo[];
  addTodo: (title: string) => void;
  toggleTodo: (id: string) => void;
}

export const useTodoStore = create<TodoState>((set) => ({
  todos: [],
  addTodo: (title) =>
    set((state) => ({
      todos: [...state.todos, { id: crypto.randomUUID(), title, completed: false }],
    })),
  toggleTodo: (id) =>
    set((state) => ({
      todos: state.todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      ),
    })),
}));
```

### 4. **Forms with TanStack Form + Zod**

```typescript
// src/features/auth/schemas/validation.ts
import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
});

export type LoginFormData = z.infer<typeof loginSchema>;
```

```typescript
// src/features/auth/components/LoginForm.tsx
import { useForm } from '@tanstack/react-form';
import { zodValidator } from '@tanstack/zod-form-adapter';
import { loginSchema } from '../schemas/validation';

export function LoginForm() {
  const form = useForm({
    defaultValues: {
      email: '',
      password: '',
    },
    onSubmit: async ({ value }) => {
      // Handle submission
      console.log(value);
    },
    validatorAdapter: zodValidator(),
  });

  return (
    <form onSubmit={(e) => {
      e.preventDefault();
      form.handleSubmit();
    }}>
      {/* Form fields */}
    </form>
  );
}
```

### 5. **Routing Patterns**

```typescript
// src/router/index.tsx
import { createBrowserRouter } from 'react-router';

// Lazy load feature routes
const authRoutes = () => import('@/features/auth/routes');
const dashboardRoutes = () => import('@/features/dashboard/routes');

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      // Feature routes
      {
        path: 'auth',
        lazy: authRoutes,
      },
      {
        path: 'dashboard',
        lazy: dashboardRoutes,
      },
    ],
  },
  {
    path: '*',
    element: <NotFound />,
  },
]);
```

### 6. **Utility Functions**

#### Class Name Management
```typescript
// src/lib/utils.ts
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

Usage:
```typescript
<div className={cn(
  'base-classes',
  isActive && 'active-classes',
  className // Allow override from props
)} />
```

### 7. **TypeScript Best Practices**

- ✅ Use `type` for object shapes, `interface` for extension/declaration merging
- ✅ Leverage `z.infer<typeof schema>` for form types
- ✅ Use strict mode in tsconfig
- ✅ Prefer const assertions for readonly data
- ✅ Use discriminated unions for complex state

```typescript
// Good: Discriminated union for async states
type AsyncState<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; error: Error };
```

### 8. **Import Aliases**

Path aliases are configured for clean imports:

```typescript
// tsconfig.json & vite.config.ts
{
  "@/*": ["./src/*"]
}
```

```typescript
// Usage
import { Button } from '@/components/ui/button';
import { useTodoStore } from '@/features/todos/store/todoStore';
import { cn } from '@/lib/utils';
import { API_URL } from '@/constants';
import { useDebounce } from '@/hooks/useDebounce';
```

### 9. **Styling Guidelines**

#### Tailwind v4 Features
- Mobile-first responsive design
- Use semantic color tokens
- Leverage dark mode with `dark:` prefix
- Compose utilities with `cn()` helper

```typescript
<div className={cn(
  'w-full rounded-lg p-4',
  'bg-white dark:bg-gray-900',
  'text-gray-900 dark:text-gray-100',
  'shadow-sm hover:shadow-md transition-shadow'
)} />
```

#### Component Variants with CVA
```typescript
import { cva, type VariantProps } from 'class-variance-authority';

const cardVariants = cva('rounded-lg border', {
  variants: {
    variant: {
      default: 'bg-white border-gray-200',
      elevated: 'bg-white border-gray-300 shadow-lg',
    },
    padding: {
      none: 'p-0',
      sm: 'p-4',
      lg: 'p-6',
    },
  },
  defaultVariants: {
    variant: 'default',
    padding: 'sm',
  },
});

interface CardProps extends VariantProps<typeof cardVariants> {
  children: React.ReactNode;
}
```

### 10. **Testing Strategy**

```typescript
// src/features/todos/tests/TodoList.test.tsx
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { TodoList } from '../components/TodoList';

describe('TodoList', () => {
  it('renders todos correctly', () => {
    render(<TodoList todos={[{ id: '1', title: 'Test', completed: false }]} />);
    expect(screen.getByText('Test')).toBeInTheDocument();
  });
});
```

---

## 🚀 Development Workflow

### Available Scripts

```bash
npm run dev        # Start dev server (Vite HMR)
npm run build      # Type check + production build
npm run lint       # Run ESLint
npm run preview    # Preview production build
npm run test       # Run Vitest tests
```

### Adding a New Feature

1. **Create feature directory**
   ```bash
   mkdir -p src/features/my-feature/{routes,components,api,store,types,schemas,tests}
   ```

2. **Define types and schemas**
   ```typescript
   // src/features/my-feature/types/index.ts
   // src/features/my-feature/schemas/validation.ts
   ```

3. **Create components**
   ```typescript
   // src/features/my-feature/components/MyComponent.tsx
   ```

4. **Setup state management** (if needed)
   ```typescript
   // src/features/my-feature/store/myFeatureStore.ts
   ```

5. **Configure routes**
   ```typescript
   // src/features/my-feature/routes/index.tsx
   ```

6. **Add to router**
   ```typescript
   // src/router/index.tsx
   ```

### Adding shadcn/ui Components

```bash
npx shadcn@latest add [component-name]
```

Components will be added to `src/components/ui/` (already at the correct location).

---

## 📝 Code Style Guidelines

### File Naming
- Components: PascalCase (`UserCard.tsx`)
- Utilities: camelCase (`formatDate.ts`)
- Constants: UPPER_SNAKE_CASE (`API_ENDPOINTS.ts`)
- Types/Interfaces: PascalCase (`User.ts`)

### Component Structure
```typescript
// 1. Imports (external first, then internal)
import { useState } from 'react';
import { Button } from '@/components/ui/button';

// 2. Types
interface Props {
  title: string;
}

// 3. Component
export function MyComponent({ title }: Props) {
  // 3a. Hooks
  const [state, setState] = useState();
  
  // 3b. Handlers
  const handleClick = () => {};
  
  // 3c. Render
  return <div>{title}</div>;
}
```

### Export Patterns
```typescript
// Named exports (preferred for components)
export function Button() { }

// Default exports (for pages/routes)
export default function HomePage() { }
```

---

## 🔒 Environment & Configuration

### Environment Variables
Create `.env` for environment-specific config:

```bash
# .env
VITE_API_URL=https://api.example.com
VITE_APP_NAME=GoodVibes
```

Access in code:
```typescript
const apiUrl = import.meta.env.VITE_API_URL;
```

### Configuration Files
- `vite.config.ts` - Vite configuration
- `tsconfig.json` - TypeScript configuration
- `eslint.config.js` - ESLint rules
- `components.json` - shadcn/ui configuration

---

## 🎨 Theme Management

The app uses a theme system with Zustand + Tailwind dark mode:

```typescript
// Usage in components
const { theme, toggleTheme } = useAppStore();

// Tailwind automatically handles dark: variants
<div className="bg-white dark:bg-gray-900">
```

---

## 📚 Additional Resources

- [Vite Documentation](https://vitejs.dev)
- [React Documentation](https://react.dev)
- [Tailwind CSS v4](https://tailwindcss.com)
- [shadcn/ui](https://ui.shadcn.com)
- [React Router](https://reactrouter.com)
- [Zustand](https://zustand-demo.pmnd.rs)
- [TanStack Form](https://tanstack.com/form)
- [Zod](https://zod.dev)
- [Vitest](https://vitest.dev)

---

## 🤖 AI Agent Guidelines

When working on this codebase:

1. **Always check feature isolation** - No cross-feature imports
2. **Use TypeScript strictly** - Leverage types from Zod schemas
3. **Follow the feature structure** - Place code in appropriate directories
4. **Maintain consistency** - Match existing patterns and naming conventions
5. **Test your changes** - Write tests for new features
6. **Update this document** - If architecture changes, update AGENTS.md
7. **Use top-level shared folders** - Don't reinvent the wheel, check `components/ui`, `lib`, `hooks` first
8. **Prefer composition** - Build complex UIs from simple, reusable pieces
9. **Keep it simple** - Don't over-engineer, YAGNI principle
10. **Document complex logic** - Add comments for non-obvious code

---

**Last Updated**: January 6, 2026  
**Project Version**: 0.0.0  
**Maintainers**: Development Team

