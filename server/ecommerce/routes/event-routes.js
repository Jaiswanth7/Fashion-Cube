var express = require('express');
var router = express.Router();
var Event = require('../models/Event');
var OutfitGenerator = require('../modules/OutfitGenerator');
var Outfit = require('../models/Outfit');
var ensureAuthenticated = require('../modules/ensureAuthenticated');

// Get all events for logged in user
router.get('/', ensureAuthenticated, function (req, res, next) {
    Event.getEventsByUserId(req.user._id, function (err, events) {
        if (err) return next(err);
        res.json(events);
    });
});

// Create new event
router.post('/', ensureAuthenticated, function (req, res, next) {
    var newEvent = new Event({
        userId: req.user._id,
        title: req.body.title,
        date: req.body.date,
        eventType: req.body.eventType,
        description: req.body.description
    });

    Event.createEvent(newEvent, function (err, event) {
        if (err) return next(err);
        res.json(event);
    });
});

// Delete event
router.delete('/:id', ensureAuthenticated, function (req, res, next) {
    Event.deleteEvent(req.params.id, function (err) {
        if (err) return next(err);
        res.json({ message: 'Event deleted successfully' });
    });
});

// Get outfit suggestions for an event
router.get('/:id/suggestions', ensureAuthenticated, function (req, res, next) {
    Event.getEventById(req.params.id, function (err, event) {
        if (err) return next(err);
        if (!event) return res.status(404).json({ message: 'Event not found' });

        // Get user's outfits to extract products
        Outfit.getUserOutfits(req.user._id, function (err, outfits) {
            if (err) return next(err);

            // Generate suggestions based on event type
            const suggestions = OutfitGenerator.generateOutfitForEvent(event.eventType, outfits);

            res.json(suggestions);
        });
    });
});

module.exports = router;
