import { render, screen } from '@testing-library/react';
import { vi } from 'vitest';
import App from './App';

vi.mock('./services/api', () => ({
  fetchEvents: vi.fn(() => Promise.resolve([])),
}));

test('renders the event booking shell', async () => {
  render(<App />);
  expect(screen.getByText(/event booking/i)).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /upcoming events/i })).toBeInTheDocument();
  expect(await screen.findByText(/no events match your search/i)).toBeInTheDocument();
});
