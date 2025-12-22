var mongoose = require('mongoose');

var commentSchema = mongoose.Schema({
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
    text: {
        type: String,
        required: true,
        maxlength: 500
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

var Comment = module.exports = mongoose.model('Comment', commentSchema);

module.exports.addComment = function (commentData, callback) {
    commentData.save(callback);
}

module.exports.getOutfitComments = function (outfitId, callback) {
    Comment.find({ outfitId: outfitId })
        .populate('userId', 'fullname email')
        .sort({ createdAt: -1 })
        .exec(callback);
}

module.exports.deleteComment = function (id, callback) {
    Comment.findByIdAndRemove(id, callback);
}

module.exports.getCommentById = function (id, callback) {
    Comment.findById(id, callback);
}
