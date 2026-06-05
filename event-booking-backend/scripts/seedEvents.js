require('dotenv').config();
const mongoose = require('mongoose');
const Event = require('../models/Event');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/event-booking';

const events = [
    {
        name: 'Founders Night Market',
        date: new Date('2026-07-18T18:30:00-06:00'),
        location: 'Downtown Plaza',
        category: 'Community',
        capacity: 180,
        imageUrl: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=1200&q=80',
        description: 'Local makers, food vendors, and live music in an open-air evening market.',
    },
    {
        name: 'Product Design Sprint',
        date: new Date('2026-08-06T09:00:00-06:00'),
        location: 'Innovation Lab',
        category: 'Workshop',
        capacity: 45,
        imageUrl: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=80',
        description: 'A hands-on sprint for teams shaping new service ideas from research to prototype.',
    },
    {
        name: 'Summer Jazz Rooftop',
        date: new Date('2026-08-21T19:00:00-06:00'),
        location: 'The Meridian Hotel',
        category: 'Music',
        capacity: 120,
        imageUrl: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=1200&q=80',
        description: 'An outdoor jazz set with city views, small plates, and reserved table seating.',
    },
];

async function seedEvents() {
    await mongoose.connect(MONGODB_URI);

    await Promise.all(events.map((event) => Event.updateOne(
        { name: event.name },
        { $set: event },
        { upsert: true },
    )));

    console.log(`Seeded ${events.length} events.`);
    await mongoose.disconnect();
}

seedEvents().catch(async (error) => {
    console.error('Unable to seed events:', error);
    await mongoose.disconnect();
    process.exit(1);
});
