import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CalendarDays, MapPin, UsersRound } from 'lucide-react';
import RegistrationForm from './RegistrationForm';
import { fetchEvent } from '../services/api';
import {
  fallbackEventImage,
  formatEventDate,
  formatEventTime,
  getSeatsLeft,
} from '../utils/formatters';

const EventDetail = () => {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    fetchEvent(id)
      .then((data) => {
        if (isMounted) {
          setEvent(data);
          setStatus('ready');
        }
      })
      .catch(() => {
        if (isMounted) {
          setError('Unable to load event details.');
          setStatus('error');
        }
      });

    return () => {
      isMounted = false;
    };
  }, [id]);

  const handleRegistrationSuccess = () => {
    setEvent((currentEvent) => {
      if (!currentEvent) {
        return currentEvent;
      }

      return {
        ...currentEvent,
        registrationCount: (currentEvent.registrationCount || 0) + 1,
      };
    });
  };

  if (status === 'loading') {
    return <div className="status-panel">Loading event...</div>;
  }

  if (status === 'error') {
    return <div className="status-panel error">{error}</div>;
  }

  if (!event) {
    return <div className="status-panel">Event not found.</div>;
  }

  const seatsLeft = getSeatsLeft(event);
  const percentFilled = event.capacity
    ? Math.min(((event.registrationCount || 0) / event.capacity) * 100, 100)
    : 0;

  return (
    <section className="event-detail-page">
      <Link to="/" className="back-link">
        <ArrowLeft size={18} />
        Events
      </Link>

      <div className="detail-layout">
        <div className="detail-media">
          <img src={event.imageUrl || fallbackEventImage} alt={event.name} />
        </div>

        <article className="detail-copy">
          <span className="event-category detail-category">{event.category || 'Community'}</span>
          <h1>{event.name}</h1>
          <p className="detail-description">{event.description}</p>

          <div className="detail-facts">
            <span>
              <CalendarDays size={18} />
              {formatEventDate(event.date)} at {formatEventTime(event.date)}
            </span>
            <span>
              <MapPin size={18} />
              {event.location}
            </span>
            <span>
              <UsersRound size={18} />
              {seatsLeft} of {event.capacity} seats available
            </span>
          </div>

          <div className="capacity-summary">
            <div className="capacity-label">
              <span>{event.registrationCount || 0} registered</span>
              <span>{event.capacity} capacity</span>
            </div>
            <div className="capacity-track" aria-label={`${percentFilled.toFixed(0)} percent filled`}>
              <span style={{ width: `${percentFilled}%` }} />
            </div>
          </div>
        </article>
      </div>

      <RegistrationForm
        event={event}
        eventId={id}
        onRegistrationSuccess={handleRegistrationSuccess}
      />
    </section>
  );
};

export default EventDetail;
