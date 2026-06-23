# Hubblr Polls Frontend

React + TypeScript frontend for the live poll technical interview challenge.

The backend lives in the Laravel API project and exposes:

- `POST /api/polls`
- `GET /api/polls/{poll}`
- `POST /api/polls/{poll}/votes`
- `GET /api/polls/{poll}/results`

## Stack

- React 19
- TypeScript
- Vite
- Motion for UI animations
- pnpm for package management

## Local Setup

Install dependencies:

```bash
pnpm install
```

Create a local env file:

```bash
cp .env.example .env
```

Configure the backend URL:

```env
VITE_API_BASE_URL=http://127.0.0.1:8000
```

Start the Laravel backend first:

```bash
php artisan serve
```

Then start the frontend:

```bash
pnpm run dev
```

The frontend usually runs at:

```text
http://localhost:5173
```

## Available Scripts

```bash
pnpm run dev
pnpm run build
pnpm run lint
pnpm run preview
```

## App Flow

1. Create a poll with one question and 2-5 options.
2. Copy or open the generated voting link.
3. Vote on `/poll/{poll}`.
4. View live-updating results on `/poll/{poll}/results`.

There is intentionally no "all polls" page yet. The backend is designed around shareable poll links, so a poll is discoverable when someone has the ID/link.

## Frontend Structure

```text
src/
|-- api/                 # Backend API client
|-- components/
|   |-- layout/          # App shell
|   `-- ui/              # Reusable UI components
|-- types/               # Poll API types
|-- utils/               # Shared helpers
|-- views/               # Create, vote and results screens
|-- App.tsx              # Small path-based router
`-- App.css              # App styling
```

## Notes

The UI uses short polling for live results. This keeps the frontend simple for
the MVP; Server-Sent Events or WebSockets would be natural next steps if the
interview discussion moves toward real-time scaling.
