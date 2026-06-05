FROM node:22-alpine AS frontend-build

WORKDIR /app/event-booking-frontend
COPY event-booking-frontend/package*.json ./
RUN npm ci
COPY event-booking-frontend/ ./
RUN npm run build

FROM node:22-alpine

ENV NODE_ENV=production
WORKDIR /app/event-booking-backend

COPY event-booking-backend/package*.json ./
RUN npm ci --omit=dev

COPY event-booking-backend/ ./
COPY --from=frontend-build /app/event-booking-frontend/dist /app/event-booking-frontend/dist

EXPOSE 5000
CMD ["npm", "start"]
