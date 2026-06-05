import React, { useState } from 'react';
import { Loader2, Mail, TicketPlus, UserRound } from 'lucide-react';
import { registerForEvent } from '../services/api';
import { getSeatsLeft } from '../utils/formatters';

const RegistrationForm = ({ eventId, event, onRegistrationSuccess }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState({ type: '', text: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const isFull = getSeatsLeft(event) === 0;

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!name.trim() || !email.trim()) {
            setMessage({ type: 'error', text: 'Enter your name and email address.' });
            return;
        }

        setIsSubmitting(true);
        setMessage({ type: '', text: '' });

        try {
            const response = await registerForEvent(eventId, { name, email });
            setMessage({ type: 'success', text: response.message });
            setName('');
            setEmail('');
            onRegistrationSuccess?.();
        } catch (error) {
            setMessage({
                type: 'error',
                text: error.response?.data?.error || 'Registration could not be completed.',
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section className="registration-panel" aria-labelledby="registration-title">
            <div className="registration-heading">
                <div>
                    <p className="eyebrow">Reservation</p>
                    <h2 id="registration-title">Register for this event</h2>
                </div>
                {event && <span className="seat-count">{getSeatsLeft(event)} seats left</span>}
            </div>

            <form onSubmit={handleSubmit} className="registration-form">
                <label htmlFor="name">
                    <span>Name</span>
                    <div className="input-with-icon">
                        <UserRound size={18} aria-hidden="true" />
                        <input
                            type="text"
                            id="name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            disabled={isSubmitting || isFull}
                            required
                        />
                    </div>
                </label>

                <label htmlFor="email">
                    <span>Email</span>
                    <div className="input-with-icon">
                        <Mail size={18} aria-hidden="true" />
                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            disabled={isSubmitting || isFull}
                            required
                        />
                    </div>
                </label>

                <button type="submit" className="primary-action form-submit" disabled={isSubmitting || isFull}>
                    {isSubmitting ? <Loader2 size={18} className="spin" /> : <TicketPlus size={18} />}
                    {isFull ? 'Event full' : 'Register'}
                </button>
            </form>

            {message.text && (
                <div className={`form-message ${message.type}`} role="status">
                    {message.text}
                </div>
            )}
        </section>
    );
};

export default RegistrationForm;
