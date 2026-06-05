export const fallbackEventImage =
  'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=80';

export const formatEventDate = (dateValue, options = {}) => {
  if (!dateValue) {
    return 'Date TBD';
  }

  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    ...options,
  }).format(new Date(dateValue));
};

export const formatEventTime = (dateValue) => {
  if (!dateValue) {
    return 'Time TBD';
  }

  return new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date(dateValue));
};

export const getSeatsLeft = (event) => {
  const capacity = event?.capacity || 0;
  const registrationCount = event?.registrationCount || 0;

  return Math.max(capacity - registrationCount, 0);
};
