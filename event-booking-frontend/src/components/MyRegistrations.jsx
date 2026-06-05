import React, { useState } from 'react';
import { CalendarDays, Mail, MapPin, Search } from 'lucide-react';
import { fetchRegistrations } from '../services/api';
import { formatEventDate, formatEventTime } from '../utils/formatters';

const MyRegistrations = () => {
    const [email, setEmail] = useState('');
    const [registrations, setRegistrations] = useState([]);
    const [message, setMessage] = useState('');
    const [status, setStatus] = useState('idle');

    const loadRegistrations = async (e) => {
        e.preventDefault();
        setStatus('loading');
        setMessage('');

        try {
            const data = await fetchRegistrations(email);
            setRegistrations(data);
            setStatus('ready');
            if (data.length === 0) {
                setMessage('No registrations found for that email.');
            }
        } catch (error) {
            setRegistrations([]);
            setStatus('error');
            setMessage(error.response?.data?.error || 'Unable to fetch registrations.');
        }
    };

    return (
        <section className="registrations-page">
            <div className="page-heading">
                <div>
                    <p className="eyebrow">Reservations</p>
                    <h1>My events</h1>
                </div>
            </div>

            <form onSubmit={loadRegistrations} className="lookup-panel">
                <label htmlFor="registration-email">
                    <span>Email</span>
                    <div className="input-with-icon">
                        <Mail size={18} aria-hidden="true" />
                        <input
                            type="email"
                            id="registration-email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                </label>
                <button type="submit" className="primary-action form-submit" disabled={status === 'loading'}>
                    <Search size={18} />
                    {status === 'loading' ? 'Searching' : 'Find registrations'}
                </button>
            </form>

            {message && <div className={`status-panel ${status === 'error' ? 'error' : ''}`}>{message}</div>}

            {registrations.length > 0 && (
                <div className="registration-results">
                    {registrations.map((registration) => (
                        <article key={registration.id} className="registration-card">
                            <div>
                                <p className="eyebrow">Registered as {registration.name}</p>
                                <h2>{registration.event?.name || 'Event unavailable'}</h2>
                            </div>
                            {registration.event && (
                                <div className="event-meta">
                                    <span>
                                        <CalendarDays size={16} />
                                        {formatEventDate(registration.event.date)} at {formatEventTime(registration.event.date)}
                                    </span>
                                    <span>
                                        <MapPin size={16} />
                                        {registration.event.location}
                                    </span>
                                </div>
                            )}
                        </article>
                    ))}
                </div>
            )}
        </section>
    );
};

export default MyRegistrations;
