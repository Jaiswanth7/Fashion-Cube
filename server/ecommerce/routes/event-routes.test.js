const request = require('supertest');
const express = require('express');
const eventRoutes = require('./event-routes');
const Event = require('../models/Event');
const Outfit = require('../models/Outfit');

// Mock the models
jest.mock('../models/Event');
jest.mock('../models/Outfit');
jest.mock('../modules/ensureAuthenticated', () => (req, res, next) => {
    req.user = { _id: 'test-user-id' };
    next();
});

const app = express();
app.use(express.json());
app.use('/events', eventRoutes);

describe('Event Routes', () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    describe('GET /events', () => {
        test('should return all events for authenticated user', async () => {
            const mockEvents = [
                { _id: '1', title: 'Event 1', eventType: 'casual' },
                { _id: '2', title: 'Event 2', eventType: 'formal' }
            ];

            Event.getEventsByUserId.mockImplementation((userId, callback) => {
                callback(null, mockEvents);
            });

            const response = await request(app).get('/events');

            expect(response.status).toBe(200);
            expect(response.body).toEqual(mockEvents);
            expect(Event.getEventsByUserId).toHaveBeenCalledWith(
                'test-user-id',
                expect.any(Function)
            );
        });

        test('should handle errors when fetching events', async () => {
            Event.getEventsByUserId.mockImplementation((userId, callback) => {
                callback(new Error('Database error'), null);
            });

            const response = await request(app).get('/events');

            expect(response.status).toBe(500);
        });
    });

    describe('POST /events', () => {
        test('should create a new event', async () => {
            const newEventData = {
                title: 'New Event',
                date: '2025-12-25',
                eventType: 'party',
                description: 'Test event'
            };

            const savedEvent = {
                _id: 'new-event-id',
                userId: 'test-user-id',
                ...newEventData
            };

            Event.mockImplementation(() => ({
                save: jest.fn()
            }));

            Event.createEvent = jest.fn((event, callback) => {
                callback(null, savedEvent);
            });

            const response = await request(app)
                .post('/events')
                .send(newEventData);

            expect(response.status).toBe(200);
            expect(response.body.title).toBe('New Event');
        });
    });

    describe('DELETE /events/:id', () => {
        test('should delete an event by ID', async () => {
            Event.deleteEvent = jest.fn((id, callback) => {
                callback(null);
            });

            const response = await request(app).delete('/events/test-event-id');

            expect(response.status).toBe(200);
            expect(response.body.message).toBe('Event deleted successfully');
            expect(Event.deleteEvent).toHaveBeenCalledWith(
                'test-event-id',
                expect.any(Function)
            );
        });
    });

    describe('GET /events/:id/suggestions', () => {
        test('should return outfit suggestions for an event', async () => {
            const mockEvent = {
                _id: 'event-id',
                eventType: 'formal'
            };

            const mockOutfits = [
                { _id: 'outfit1', products: [] },
                { _id: 'outfit2', products: [] }
            ];

            Event.getEventById = jest.fn((id, callback) => {
                callback(null, mockEvent);
            });

            Outfit.getUserOutfits = jest.fn((userId, callback) => {
                callback(null, mockOutfits);
            });

            const response = await request(app).get('/events/event-id/suggestions');

            expect(response.status).toBe(200);
            expect(response.body).toBeDefined();
        });

        test('should return 404 if event not found', async () => {
            Event.getEventById = jest.fn((id, callback) => {
                callback(null, null);
            });

            const response = await request(app).get('/events/nonexistent-id/suggestions');

            expect(response.status).toBe(404);
            expect(response.body.message).toBe('Event not found');
        });
    });
});
