# Standalone Next.js Admin Panel

This folder contains all the self-contained files necessary to run the admin dashboard panel in a Next.js (App Router) codebase.

## Directory Structure

Ensure you place the `src` files in your Next.js project's structure:

```
your-next-project/
  └── src/
      └── app/
          ├── thermo-admin/
          │   └── page.tsx        # Frontend Dashboard UI Route (/thermo-admin)
          └── api/
              └── thermo-admin/
                  ├── route.ts    # Backend read/write endpoints (/api/thermo-admin)
                  └── upload/
                      └── route.ts # Image upload endpoint (/api/thermo-admin/upload)
```

## Setup Requirements

### 1. NPM Dependencies
The panel uses the following npm libraries. If they are not already in your target project, install them:

```bash
npm install framer-motion lucide-react
```

### 2. JSON Data Files (Local DB)
The backend API (`route.ts`) reads from and writes to JSON files located at `src/data`. Ensure this folder exists in your project with the following files (even if empty arrays or objects `[]` / `{}`):
- `blogs.json`
- `services.json`
- `projects.json`
- `pages.json`
- `tracker.json`
- `leads.json`
- `faqs.json`
- `testimonials.json`
- `seo.json`

### 3. Public Directory
The file upload endpoint writes images to `public/images/`. Make sure this directory exists and is writable:
- `public/images/`

### 4. Authentication Passcode
Authentication uses a simple passcode check (`admin123`) saved in `localStorage`. You can modify the passcode in `src/app/thermo-admin/page.tsx` within the `handleLogin` function if desired.
