var mongoose = require('mongoose');

var eventSchema = mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    title: {
        type: String,
        required: true
    },
    date: {
        type: Date,
        required: true
    },
    eventType: {
        type: String,
        enum: ['casual', 'formal', 'party', 'work', 'other'],
        default: 'other'
    },
    description: {
        type: String
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

var Event = module.exports = mongoose.model('Event', eventSchema);

module.exports.createEvent = function (newEvent, callback) {
    newEvent.save(callback);
}

module.exports.getEventsByUserId = function (userId, callback) {
    Event.find({ userId: userId }).sort({ date: 1 }).exec(callback);
}

module.exports.deleteEvent = function (id, callback) {
    Event.findByIdAndDelete(id, callback);
}

module.exports.getEventById = function (id, callback) {
    Event.findById(id, callback);
}
