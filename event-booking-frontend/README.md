# Event Booking Frontend

React 18 frontend powered by Vite. It connects to the Express API through `VITE_API_URL`.

## Scripts

```bash
npm run dev
npm test
npm run build
npm run preview
```

## Environment

```bash
VITE_API_URL=http://localhost:5000/api
```

The dev server runs at `http://localhost:5173` by default.

For one-service production hosting, leave `VITE_API_URL` unset so the frontend uses same-origin `/api` requests.
