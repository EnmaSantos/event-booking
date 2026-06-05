# Event Booking App

A full-stack event booking app with a React/Vite frontend, an Express API, and MongoDB persistence. Visitors can browse events, filter by category, view event details, register for open seats, and look up registrations by email.

## Project Structure

- `event-booking-frontend/` - React 18, Vite, Vitest, Axios, and custom responsive CSS.
- `event-booking-backend/` - Express, Mongoose models, registration routes, and a seed script.

## Requirements

- Node.js 20+
- npm 10+
- MongoDB 6+ running locally or a MongoDB Atlas connection string

## Environment

Create `event-booking-backend/.env`:

```bash
MONGODB_URI=mongodb://127.0.0.1:27017/event-booking
CLIENT_ORIGIN=http://localhost:5173
PORT=5000
```

Create `event-booking-frontend/.env` if your API is not on port `5000`:

```bash
VITE_API_URL=http://localhost:5000
```

## Install

```bash
cd event-booking-backend
npm install

cd ../event-booking-frontend
npm install
```

## Run Locally

Start MongoDB, then seed sample events:

```bash
cd event-booking-backend
npm run seed
```

Start the API:

```bash
npm run dev
```

Start the frontend in another terminal:

```bash
cd event-booking-frontend
npm run dev
```

Open `http://localhost:5173`.

## Checks

Backend syntax check:

```bash
cd event-booking-backend
npm test
```

Frontend tests and production build:

```bash
cd event-booking-frontend
npm test
npm run build
```

Dependency audit:

```bash
npm audit
```

## API Endpoints

- `GET /health` - API and database health.
- `GET /events` - events sorted by date with registration counts.
- `GET /events/:id` - one event with registration count.
- `POST /events/:id/register` - register a name and email for an event.
- `GET /registrations?email=name@example.com` - registrations for an email.

## Recent Updates

- Migrated the frontend from Create React App to Vite.
- Added a responsive event browsing interface with search, category tabs, event imagery, capacity indicators, and registration lookup.
- Cleaned up duplicate backend routes and added registration validation, duplicate prevention, capacity checks, and normalized email storage.
- Added seed data and current npm scripts for development, tests, and production builds.
