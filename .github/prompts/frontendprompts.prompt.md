---
agent: agent
---
# React & TypeScript Coding Guidelines

## 1. General Principles
- **Functional Components:** Always use functional components with Hooks.
- **TypeScript:** Use Strict Mode. No `any` type allowed. Define interfaces in `/types` or co-located with features.
- **Naming:** - Components: PascalCase (e.g., `RouteCard.tsx`).
  - Functions/Variables: camelCase (e.g., `calculateRoute`).
  - Constants: UPPER_SNAKE_CASE (e.g., `API_BASE_URL`).

## 2. State Management
- **Server State:** Use `TanStack Query` for all API data fetching. Do NOT use `useEffect` for data fetching.
- **Client State:** Use `useState` for local UI state. Use `Context API` only for global settings (Theme, Auth).
- **Forms:** Use `react-hook-form` controlled by `zod` schema. Avoid manual controlled inputs.

## 3. Component Structure
- Use **Early Returns** to avoid deep nesting.
- Break down complex components into smaller sub-components.
- Keep business logic inside custom hooks (e.g., `useRouteCalculation.ts`), keep UI components dumb.

## 4. Styling (Tailwind CSS)
- Use utility classes directly. 
- Avoid `@apply` in CSS files unless necessary for global resets.
- Use `clsx` or `tailwind-merge` for conditional class names.
- Stick to the defined color palette (Primary: #1E3A8A, Secondary: #F59E0B).

## 5. Google Maps Integration
- Use `@vis.gl/react-google-maps`.
- Ensure the API Key is loaded only once in the root provider.
- Handle map loading and error states gracefully.

## 6. Error Handling
- Use Error Boundaries for UI crashes.
- Display user-friendly Toast notifications (e.g., `react-hot-toast`) for API errors.