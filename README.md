# Tripify - React SPA Case Study

A React Single Page Application for planning AI-powered itineraries and managing saved trips. This frontend is designed to consume a Spring Boot (or ASP.NET Core) backend API.

## Tech Stack

- React (Vite)
- react-router-dom
- Plain CSS (responsive)

## Environment Setup

1. Install dependencies:

```bash
npm install
```

2. Configure backend URL in `.env`:

```env
VITE_API_BASE_URL=http://localhost:8080/api
```

For ASP.NET Core backend, use:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

3. Run frontend:

```bash
npm run dev
```

4. Build for production:

```bash
npm run build
```

## Implemented Routes

- `/` Home with app intro and saved trips count
- `/plan` Trip planner form with client validation, AI generation, and save flow
- `/trips` Saved trips list with search, destination filter, and delete
- `/trips/:id` Detailed itinerary, trip editing, rating, notes, and per-activity AI swap

## Reusable Components Implemented

- `NavBar`
- `TripForm`
- `InterestSelector`
- `TripCard`
- `DayPanel`
- `ActivityCard`
- `Loader`
- `ErrorMessage`

## API Service Layer

All HTTP calls are centralized in `src/services/api.js`. Components do not call `fetch` directly.

## Slow AI Endpoint Handling

- Planner submit button is disabled while generating itinerary
- Planner shows: "Planning your trip... this can take up to 15 seconds"
- Activity swap loading state is isolated to the single activity card

## Client-side Validation (Planner)

- Destination is required
- Days must be between 1 and 14
- Travellers must be between 1 and 10
- At least one interest is required

Validation messages are displayed inline near each field.

## CORS Note

If the browser blocks API calls due to CORS, the backend team must enable CORS for the frontend origin (for example `http://localhost:5173`) on Spring Boot / ASP.NET Core. This project intentionally does not use an undocumented proxy workaround.

For Spring Boot, backend should configure CORS mappings to allow:

- Origin: frontend dev URL (e.g. `http://localhost:5173`)
- Methods: `GET, POST, PUT, DELETE, OPTIONS`
- Headers: `Content-Type, Authorization` (as needed)

## Assumptions

- `GET /destinations` may return string values or objects; the UI handles both.
- `GET /trips` returns an array.
- Trip IDs and activity IDs are provided by backend and used as render keys where applicable.
# ness-module2-react-case-study-main
