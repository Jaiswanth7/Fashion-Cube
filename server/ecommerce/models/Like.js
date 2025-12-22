var mongoose = require('mongoose');

var likeSchema = mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    outfitId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Outfit',
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

// Create compound index to ensure one like per user per outfit
likeSchema.index({ userId: 1, outfitId: 1 }, { unique: true });

var Like = module.exports = mongoose.model('Like', likeSchema);

module.exports.addLike = function (userId, outfitId, callback) {
    var newLike = new Like({
        userId: userId,
        outfitId: outfitId
    });
    newLike.save(callback);
}

module.exports.removeLike = function (userId, outfitId, callback) {
    Like.findOneAndRemove({ userId: userId, outfitId: outfitId }, callback);
}

module.exports.getUserLikes = function (userId, callback) {
    Like.find({ userId: userId })
        .populate('outfitId')
        .exec(callback);
}

module.exports.checkIfLiked = function (userId, outfitId, callback) {
    Like.findOne({ userId: userId, outfitId: outfitId }, callback);
}

module.exports.getOutfitLikes = function (outfitId, callback) {
    Like.find({ outfitId: outfitId })
        .populate('userId', 'fullname email')
        .exec(callback);
}
