# MehndiWalaa Super Admin Panel

Internal dashboard for managing artists, content, leads, memberships, and platform configuration.

## Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- shadcn/ui-style components
- Recharts

## Getting started

```bash
cd mehndiwalaa-admin
npm install
npm run dev
```

Open [http://localhost:3000/admin](http://localhost:3000/admin).

Use the role switcher in the header to toggle **Super Admin** vs **Sub Admin** and see permission differences (e.g. Sub Admin Management is hidden for sub admins).

## Mock data

All data lives in `lib/mock-data/`. Approve, reject, and suspend actions update React state for the current session only.
