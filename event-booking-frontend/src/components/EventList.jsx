import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CalendarDays, MapPin, Search, TicketCheck } from 'lucide-react';
import { fetchEvents } from '../services/api';
import {
  fallbackEventImage,
  formatEventDate,
  formatEventTime,
  getSeatsLeft,
} from '../utils/formatters';

const EventList = () => {
  const [events, setEvents] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    fetchEvents()
      .then((data) => {
        if (isMounted) {
          setEvents(data);
          setStatus('ready');
        }
      })
      .catch(() => {
        if (isMounted) {
          setError('Unable to load events from the server.');
          setStatus('error');
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const categories = ['All', ...new Set(events.map((event) => event.category || 'Community'))];
  const normalizedQuery = query.trim().toLowerCase();
  const visibleEvents = events.filter((event) => {
    const matchesCategory = activeCategory === 'All' || event.category === activeCategory;
    const searchableText = `${event.name} ${event.location} ${event.description}`.toLowerCase();
    return matchesCategory && searchableText.includes(normalizedQuery);
  });

  return (
    <section className="event-list-page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">Live schedule</p>
          <h1>Upcoming events</h1>
        </div>
        <Link to="/my-registrations" className="secondary-action">
          <TicketCheck size={18} />
          My events
        </Link>
      </div>

      <div className="browse-toolbar" aria-label="Event filters">
        <label className="search-control" htmlFor="event-search">
          <Search size={18} aria-hidden="true" />
          <input
            id="event-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search events"
          />
        </label>

        <div className="category-tabs" role="list" aria-label="Categories">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={category === activeCategory ? 'category-tab active' : 'category-tab'}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {status === 'loading' && <div className="status-panel">Loading events...</div>}

      {status === 'error' && <div className="status-panel error">{error}</div>}

      {status === 'ready' && visibleEvents.length === 0 && (
        <div className="status-panel">No events match your search.</div>
      )}

      {status === 'ready' && visibleEvents.length > 0 && (
        <div className="event-grid">
          {visibleEvents.map((event) => {
            const seatsLeft = getSeatsLeft(event);
            const percentFilled = event.capacity
              ? Math.min(((event.registrationCount || 0) / event.capacity) * 100, 100)
              : 0;

            return (
              <article key={event._id} className="event-card">
                <div className="event-image-wrap">
                  <img
                    src={event.imageUrl || fallbackEventImage}
                    alt={event.name}
                    className="event-image"
                  />
                  <span className="event-category">{event.category || 'Community'}</span>
                </div>
                <div className="event-card-body">
                  <div className="event-date-row">
                    <span className="date-block">
                      <strong>{formatEventDate(event.date, { month: 'short', day: 'numeric' })}</strong>
                      <small>{formatEventTime(event.date)}</small>
                    </span>
                    <span className="seat-count">{seatsLeft} seats left</span>
                  </div>

                  <h2>{event.name}</h2>
                  <p>{event.description}</p>

                  <div className="event-meta">
                    <span>
                      <CalendarDays size={16} />
                      {formatEventDate(event.date)}
                    </span>
                    <span>
                      <MapPin size={16} />
                      {event.location}
                    </span>
                  </div>

                  <div className="capacity-track" aria-label={`${percentFilled.toFixed(0)} percent filled`}>
                    <span style={{ width: `${percentFilled}%` }} />
                  </div>

                  <Link to={`/events/${event._id}`} className="primary-action">
                    View details
                    <ArrowRight size={18} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};

export default EventList;
