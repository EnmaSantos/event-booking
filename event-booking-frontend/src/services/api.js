import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || (import.meta.env.DEV ? 'http://localhost:5000/api' : '/api'),
});

export const fetchEvents = async () => {
  const response = await api.get('/events');
  return response.data;
};

export const fetchEvent = async (eventId) => {
  const response = await api.get(`/events/${eventId}`);
  return response.data;
};

export const registerForEvent = async (eventId, registration) => {
  const response = await api.post(`/events/${eventId}/register`, registration);
  return response.data;
};

export const fetchRegistrations = async (email) => {
  const response = await api.get('/registrations', {
    params: { email },
  });
  return response.data;
};
