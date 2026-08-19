# Assignment Title: Tripify
## Building a Single Page Application with React and Integrating an LLM-Powered REST API

---

### Problem Statement

In this assignment, you will demonstrate your ability to build a Single Page Application (SPA) using React and consume an existing RESTful API. The backend API has already been developed by another team using **Spring Boot** (or **ASP.NET Core**) and internally calls a Large Language Model through the **OpenAI SDK**.

---

### Scenario

You have joined a travel-tech startup called **"Tripify"**. The company helps people plan holidays without spending hours reading blogs. A traveller tells Tripify where they want to go, how many days they have, their budget, and what they enjoy — and the platform produces a complete day-by-day itinerary.

The backend team has already exposed the REST endpoints. Some are ordinary CRUD endpoints backed by a database, and two are AI endpoints that forward the request to an LLM and return generated content. Your task is to build the entire user-facing web application in React: travellers should be able to generate an itinerary, review it day by day, save the ones they like, revisit them later, add their own notes, and ask the AI to swap out any activity they don't like.

---

### Assignment Objectives

1. Build a multi-view Single Page Application in React using client-side routing.
2. Consume an existing REST API from a React application, including endpoints with noticeably higher latency (AI calls typically take 5–15 seconds).
3. Render **nested data structures** — a trip contains days, and each day contains activities.
4. Implement controlled forms with client-side validation before hitting the API.
5. Manage component state and side effects correctly using `useState` and `useEffect`.
6. Handle the three states of every asynchronous call explicitly: **loading**, **success**, and **error**.
7. Implement conditional rendering and pass data between parent and child components via props and callbacks.
8. Isolate all HTTP calls into a dedicated API service layer rather than scattering `fetch` calls across components.
9. Configure the API base URL through an environment variable so the app can point at either a Spring Boot or an ASP.NET Core backend without code changes.

---

### The Provided REST API

The backend is already running. Assume the base URL is:

- Spring Boot — `http://localhost:8080/api`
- ASP.NET Core — `http://localhost:5000/api`

| Method | Endpoint | Purpose | Type |
|---|---|---|---|
| `POST` | `/trips/generate` | Generate a day-wise itinerary from traveller preferences | **AI (slow)** |
| `POST` | `/trips` | Save a generated itinerary | CRUD |
| `GET` | `/trips` | List all saved trips (supports `?search=` and `?destination=`) | CRUD |
| `GET` | `/trips/{id}` | Retrieve one saved trip with all its days | CRUD |
| `PUT` | `/trips/{id}` | Update a saved trip's `tripName`, `userNotes` and `rating` | CRUD |
| `DELETE` | `/trips/{id}` | Remove a trip | CRUD |
| `POST` | `/trips/{id}/activities/{activityId}/alternatives` | Ask the AI for replacement activities | **AI (slow)** |
| `GET` | `/destinations` | Fetch the list of destinations for the dropdown | CRUD |

**Request body for `POST /trips/generate`**

```json
{
  "destination": "Kerala",
  "days": 4,
  "budgetLevel": "MID_RANGE",
  "interests": ["nature", "food", "culture"],
  "pace": "RELAXED",
  "travellers": 2
}
```

Allowed values — `budgetLevel`: `BUDGET`, `MID_RANGE`, `LUXURY`. `pace`: `RELAXED`, `BALANCED`, `PACKED`.

**Response body (also the shape returned by the CRUD endpoints)**

```json
{
  "id": "t7b2e4a1",
  "tripName": "4 Days in Kerala",
  "destination": "Kerala",
  "days": 4,
  "budgetLevel": "MID_RANGE",
  "interests": ["nature", "food", "culture"],
  "summary": "A relaxed backwaters-and-hills circuit covering Kochi, Alleppey and Munnar.",
  "estimatedCostPerPerson": 18500,
  "currency": "INR",
  "bestTimeToVisit": "September to March",
  "itinerary": [
    {
      "dayNumber": 1,
      "title": "Arrival in Kochi",
      "activities": [
        {
          "activityId": "a1",
          "timeOfDay": "MORNING",
          "name": "Fort Kochi heritage walk",
          "description": "Walk the colonial waterfront and see the Chinese fishing nets.",
          "durationHours": 3,
          "estimatedCost": 500,
          "category": "culture"
        },
        {
          "activityId": "a2",
          "timeOfDay": "EVENING",
          "name": "Kathakali performance",
          "description": "Traditional dance-drama with a pre-show makeup demonstration.",
          "durationHours": 2,
          "estimatedCost": 400,
          "category": "culture"
        }
      ]
    }
  ],
  "generatedAt": "2026-08-17T09:14:00Z",
  "userNotes": "",
  "rating": 0
}
```

`timeOfDay` is one of `MORNING`, `AFTERNOON`, `EVENING`.

**Request body for `POST /trips/{id}/activities/{activityId}/alternatives`**

```json
{ "reason": "too touristy, prefer something outdoors" }
```

**Response**

```json
{
  "activityId": "a1",
  "alternatives": [
    {
      "name": "Kayaking in the Kochi backwaters",
      "description": "A guided two-hour paddle through the village canals.",
      "durationHours": 2,
      "estimatedCost": 1200,
      "category": "nature"
    },
    {
      "name": "Cycling tour of Vypin Island",
      "description": "Quiet coastal roads and a fishing-village stop.",
      "durationHours": 3,
      "estimatedCost": 900,
      "category": "nature"
    }
  ]
}
```

**Error response (all endpoints)**

```json
{ "timestamp": "2026-08-17T09:14:00Z", "status": 400, "message": "Trip length must be between 1 and 14 days." }
```

---

### Required Screens

Your SPA must implement the following four routes:

1. **`/` — Home**
   A landing view introducing the app, with links to the planner and to saved trips. Show a count of how many trips are currently saved.

2. **`/plan` — Trip Planner**
   A form collecting destination (populated from `GET /destinations`), number of days, budget level, pace, number of travellers, and interests (a multi-select or checkbox group). On submit, call `POST /trips/generate`, show a clear loading indicator while waiting, then render the generated itinerary below the form with a **Save Trip** button that calls `POST /trips`.

3. **`/trips` — My Trips**
   A card grid of all saved trips fetched from `GET /trips`. Each card shows trip name, destination, number of days, estimated cost per person, and rating, and links to the detail view. Include a search box that filters trips and a delete action on each card. Show a meaningful empty state when no trips are saved.

4. **`/trips/:id` — Trip Detail**
   Full itinerary fetched from `GET /trips/{id}`. Render the days as tabs or an accordion, with each day's activities grouped by `timeOfDay`. Allow the user to edit `tripName` and `userNotes` and set a `rating` (1–5), saved via `PUT /trips/{id}`. Each activity must have a **"Swap this activity"** control where the user optionally types a reason and calls the alternatives endpoint; display the returned suggestions inline and let the user pick one to replace the activity in the currently displayed itinerary.

---

### Requirements

1. Create the project from scratch using **Vite** (`npm create vite@latest`) with the React template. Do not assume any pre-existing starter code, boilerplate, or component library.
2. Use **`react-router-dom`** for client-side routing. A shared navigation bar must be visible on every route.
3. Place all HTTP calls in a single module (for example `src/services/api.js`). Components must import functions from this module and must not call `fetch` or `axios` directly.
4. Read the backend URL from an environment variable in `.env` (`VITE_API_BASE_URL`). Hardcoding the URL inside components is not acceptable.
5. Every API call must handle all three states — a loading indicator while the request is in flight, the rendered data on success, and a visible error message on failure. Silent failures or bare `console.log` error handling will not be accepted.
6. Because the two AI endpoints are slow, disable the submit button while the request is pending and display a message that sets expectations (for example, *"Planning your trip… this can take up to 15 seconds"*).
7. When swapping an activity, only that activity's card should show a loading state — the rest of the itinerary must stay usable.
8. Validate the planner form on the client before calling the API — a destination must be selected, days must be between 1 and 14, travellers between 1 and 10, and at least one interest must be chosen. Display validation messages next to the offending field.
9. Break the UI into reusable components. At minimum: `NavBar`, `TripForm`, `InterestSelector`, `TripCard`, `DayPanel`, `ActivityCard`, `Loader`, and `ErrorMessage`.
10. Use `trip.id` and `activityId` as `key` values when rendering lists. Do not use the array index.
11. The application must be styled and responsive. Plain CSS, CSS Modules, or Tailwind are all acceptable — the choice is yours, but an unstyled page will lose marks.
12. If the browser blocks requests with a CORS error, document it in your README and note what the backend team would need to change. Do not work around it with an undocumented proxy hack.
