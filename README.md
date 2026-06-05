# Event Booking App

A full-stack event booking app with a React/Vite frontend, an Express API, and MongoDB persistence. Visitors can browse events, filter by category, view event details, register for open seats, and look up registrations by email.

## Project Structure

- `event-booking-frontend/` - React 18, Vite, Vitest, Axios, and custom responsive CSS.
- `event-booking-backend/` - Express, Mongoose models, registration routes, and a seed script.
- `Dockerfile` - Builds the frontend and serves it from the Express app for one-service hosting.

## Requirements

- Node.js 22+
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
VITE_API_URL=http://localhost:5000/api
```

When the app is hosted as one service, leave `VITE_API_URL` unset. The frontend will call `/api` on the same host.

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

## Host the App

The project can run as one deployable Node service:

1. Build the frontend with Vite.
2. Start the Express API.
3. Express serves `event-booking-frontend/dist` and exposes API routes under `/api`.

Use these commands on a Node host:

```bash
npm run install:all
npm run build
npm start
```

Set these production environment variables:

```bash
MONGODB_URI=<your MongoDB Atlas connection string>
PORT=5000
```

For Docker-based hosts:

```bash
docker build -t event-booking .
docker run -p 5000:5000 -e MONGODB_URI=<your MongoDB URI> event-booking
```

For local container testing with MongoDB included:

```bash
docker compose up --build
```

Then open `http://localhost:5000`.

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

- `GET /health` - API and database health for platform health checks.
- `GET /api/health` - API health under the API namespace.
- `GET /api/events` - events sorted by date with registration counts.
- `GET /api/events/:id` - one event with registration count.
- `POST /api/events/:id/register` - register a name and email for an event.
- `GET /api/registrations?email=name@example.com` - registrations for an email.

## Recent Updates

- Migrated the frontend from Create React App to Vite.
- Added a responsive event browsing interface with search, category tabs, event imagery, capacity indicators, and registration lookup.
- Cleaned up duplicate backend routes and added registration validation, duplicate prevention, capacity checks, and normalized email storage.
- Added seed data and current npm scripts for development, tests, and production builds.
- Added one-service hosting support, Docker deployment files, and GitHub Actions CI.
