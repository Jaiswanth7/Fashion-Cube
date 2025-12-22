const mongoose = require('mongoose');
const Event = require('./Event');

describe('Event Model', () => {
    beforeAll(async () => {
        // Connect to test database
        await mongoose.connect('mongodb://localhost:27017/fashion-cube-test', {
            useNewUrlParser: true,
            useUnifiedTopology: true
        });
    });

    afterAll(async () => {
        // Clean up and close connection
        await mongoose.connection.dropDatabase();
        await mongoose.connection.close();
    });

    afterEach(async () => {
        // Clear events after each test
        await Event.deleteMany({});
    });

    test('should create a new event successfully', async () => {
        const eventData = {
            userId: new mongoose.Types.ObjectId(),
            title: 'Office Party',
            date: new Date('2025-12-25'),
            eventType: 'formal',
            description: 'Annual office celebration'
        };

        const event = new Event(eventData);
        const savedEvent = await event.save();

        expect(savedEvent._id).toBeDefined();
        expect(savedEvent.title).toBe('Office Party');
        expect(savedEvent.eventType).toBe('formal');
    });

    test('should fail to create event without required fields', async () => {
        const eventData = {
            title: 'Incomplete Event'
            // Missing userId and date
        };

        const event = new Event(eventData);

        await expect(event.save()).rejects.toThrow();
    });

    test('should only accept valid event types', async () => {
        const eventData = {
            userId: new mongoose.Types.ObjectId(),
            title: 'Test Event',
            date: new Date(),
            eventType: 'invalid-type'
        };

        const event = new Event(eventData);

        await expect(event.save()).rejects.toThrow();
    });

    test('should get events by user ID', async () => {
        const userId = new mongoose.Types.ObjectId();

        await Event.create([
            {
                userId,
                title: 'Event 1',
                date: new Date('2025-12-25'),
                eventType: 'casual'
            },
            {
                userId,
                title: 'Event 2',
                date: new Date('2025-12-26'),
                eventType: 'formal'
            }
        ]);

        Event.getEventsByUserId(userId, (err, events) => {
            expect(err).toBeNull();
            expect(events).toHaveLength(2);
            expect(events[0].title).toBe('Event 1');
        });
    });

    test('should delete event by ID', async () => {
        const event = await Event.create({
            userId: new mongoose.Types.ObjectId(),
            title: 'Event to Delete',
            date: new Date(),
            eventType: 'other'
        });

        await Event.deleteEvent(event._id, (err) => {
            expect(err).toBeNull();
        });

        const deletedEvent = await Event.findById(event._id);
        expect(deletedEvent).toBeNull();
    });
});
