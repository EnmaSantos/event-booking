import React from 'react';
import { BrowserRouter as Router, NavLink, Route, Routes } from 'react-router-dom';
import { CalendarDays, TicketCheck } from 'lucide-react';
import EventList from './components/EventList';
import EventDetail from './components/EventDetail';
import MyRegistrations from './components/MyRegistrations';
import './App.css';

const AppShell = () => (
  <Router>
    <div className="app-shell">
      <header className="app-header">
        <nav className="app-nav" aria-label="Primary navigation">
          <NavLink to="/" className="brand-link">
            <span className="brand-icon" aria-hidden="true">
              <CalendarDays size={24} />
            </span>
            <span>Event Booking</span>
          </NavLink>
          <div className="nav-actions">
            <NavLink to="/" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
              Events
            </NavLink>
            <NavLink
              to="/my-registrations"
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            >
              <TicketCheck size={18} />
              My events
            </NavLink>
          </div>
        </nav>
      </header>

      <main className="page-shell">
        <Routes>
          <Route path="/" element={<EventList />} />
          <Route path="/events/:id" element={<EventDetail />} />
          <Route path="/my-registrations" element={<MyRegistrations />} />
          <Route path="*" element={<EventList />} />
        </Routes>
      </main>
    </div>
  </Router>
);

export default AppShell;
