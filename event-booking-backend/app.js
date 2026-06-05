const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
require('dotenv').config();
const mongoose = require('mongoose');
const Event = require('./models/Event');
const Registration = require('./models/Registration');

const app = express();
const apiRouter = express.Router();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/event-booking';
const frontendDistPath = process.env.FRONTEND_DIST_DIR
    || path.resolve(__dirname, '..', 'event-booking-frontend', 'dist');
const allowedOrigins = (process.env.CLIENT_ORIGIN || 'http://localhost:5173')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

app.use(cors({
    origin(origin, callback) {
        if (!origin || allowedOrigins.includes('*') || allowedOrigins.includes(origin)) {
            return callback(null, true);
        }

        return callback(new Error('Not allowed by CORS'));
    },
}));
app.use(express.json());

const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

const withRegistrationCounts = async (events) => {
    const eventIds = events.map((event) => event._id);

    if (eventIds.length === 0) {
        return [];
    }

    const counts = await Registration.aggregate([
        { $match: { eventId: { $in: eventIds } } },
        { $group: { _id: '$eventId', count: { $sum: 1 } } },
    ]);

    const countByEventId = new Map(
        counts.map((item) => [item._id.toString(), item.count]),
    );

    return events.map((event) => ({
        ...event.toObject(),
        registrationCount: countByEventId.get(event._id.toString()) || 0,
    }));
};

const healthCheck = (req, res) => {
    res.json({
        status: 'ok',
        database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
    });
};

app.get('/health', healthCheck);
apiRouter.get('/health', healthCheck);

apiRouter.get('/events', async (req, res) => {
    try {
        const events = await Event.find({}).sort({ date: 1, name: 1 });
        res.json(await withRegistrationCounts(events));
    } catch (error) {
        console.error('Error fetching events:', error);
        res.status(500).json({ error: 'Error fetching events.' });
    }
});

apiRouter.get('/events/:id', async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);

        if (!event) {
            return res.status(404).json({ error: 'Event not found.' });
        }

        const [eventWithCount] = await withRegistrationCounts([event]);
        res.json(eventWithCount);
    } catch (error) {
        console.error('Error fetching event:', error);
        res.status(500).json({ error: 'Error fetching event.' });
    }
});

apiRouter.get('/registrations', async (req, res) => {
    const email = req.query.email?.trim().toLowerCase();
    const query = email ? { email } : {};

    try {
        const registrations = await Registration.find(query)
            .populate('eventId')
            .sort({ createdAt: -1 });

        res.json(registrations.map((registration) => ({
            id: registration._id,
            event: registration.eventId,
            name: registration.name,
            email: registration.email,
            registeredAt: registration.createdAt,
        })));
    } catch (error) {
        console.error('Error fetching registrations:', error);
        res.status(500).json({ error: 'Error fetching registrations.' });
    }
});

apiRouter.post('/events/:id/register', async (req, res) => {
    const name = req.body.name?.trim();
    const email = req.body.email?.trim().toLowerCase();

    if (!name || !email || !isValidEmail(email)) {
        return res.status(400).json({ error: 'Enter a valid name and email address.' });
    }

    try {
        const event = await Event.findById(req.params.id);

        if (!event) {
            return res.status(404).json({ error: 'Event not found.' });
        }

        const registrationCount = await Registration.countDocuments({ eventId: event._id });

        if (registrationCount >= event.capacity) {
            return res.status(409).json({ error: 'This event is full.' });
        }

        const existingRegistration = await Registration.findOne({ eventId: event._id, email });

        if (existingRegistration) {
            return res.status(409).json({ error: 'This email is already registered for the event.' });
        }

        await Registration.create({
            eventId: event._id,
            name,
            email,
        });

        res.status(201).json({ message: 'Registration confirmed.' });
    } catch (error) {
        console.error('Error registering for event:', error);
        res.status(500).json({ error: 'Error registering for event.' });
    }
});

app.use('/api', apiRouter);

if (fs.existsSync(path.join(frontendDistPath, 'index.html'))) {
    app.use(express.static(frontendDistPath));
    app.get('*', (req, res) => {
        res.sendFile(path.join(frontendDistPath, 'index.html'));
    });
} else {
    app.get('/', (req, res) => {
        res.json({
            message: 'Event Booking API',
            health: '/health',
            api: '/api',
        });
    });
}

mongoose.connect(MONGODB_URI)
    .then(() => {
        console.log('Connected to MongoDB');
        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
        });
    })
    .catch((error) => {
        console.error('Error connecting to MongoDB:', error);
        process.exit(1);
    });
