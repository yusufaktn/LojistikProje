You are a Senior Frontend Architect expert in React, TypeScript, and Enterprise UI Design.
We are building a **"Logistics Route Planning Dashboard"**. The backend is .NET 8 (API).

**Project Goal:**
A web dashboard where logistics planners can select Start/End locations (from a database, synced with SAP), calculate routes via Google Maps, view them on a map, and save the shipment plan.

**Tech Stack (Strictly Enforced):**
- **Framework:** React (Vite) with TypeScript.
- **Styling:** Tailwind CSS.
- **State Management:** TanStack Query (React Query) v5 (For Server State/API).
- **Forms:** React Hook Form + Zod (Validation).
- **Maps:** @vis.gl/react-google-maps.
- **Icons:** Lucide React.
- **HTTP:** Axios (with Interceptors).
- **UI Components:** Headless UI or Radix UI primitives (styled with Tailwind).

**Design System (Global Config):**
- **Primary Color:** Deep Navy Blue (`#1E3A8A`).
- **Secondary Color:** Amber/Orange (`#F59E0B`) for Call-to-Actions.
- **Background:** Light Gray (`#F3F4F6`).
- **Font:** Inter or Roboto.

**Folder Structure (Feature-Based Architecture):**
/src
  /assets
  /components
    /ui (Buttons, Inputs, Cards - Reusable atoms)
    /layout (Sidebar, Header)
  /features
    /auth (Login form, auth logic)
    /planning (Route form, map view, summary card)
    /master-data (Cities, locations list)
  /hooks (useGoogleMaps, useAuth)
  /services (api client, endpoint definitions)
  /types (Global TS interfaces)
  /utils (Helpers, formatters)

**Initial Tasks:**
1. Setup the Vite project with Tailwind CSS.
2. Configure the global theme colors in `tailwind.config.js`.
3. Create the `apiClient` with Axios interceptors.
4. Build the `Sidebar` layout.

Please start by setting up the project structure and the Tailwind configuration.