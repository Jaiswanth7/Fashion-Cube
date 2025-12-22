var mongoose = require('mongoose');

var outfitSchema = mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    default: ''
  },
  products: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product'
  }],
  imagePath: {
    type: String,
    required: true
  },
  isPublic: {
    type: Boolean,
    default: true
  },
  likes: {
    type: Number,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

var Outfit = module.exports = mongoose.model('Outfit', outfitSchema);

module.exports.createOutfit = function (outfitData, callback) {
  outfitData.save(callback);
}

module.exports.getOutfitById = function (id, callback) {
  Outfit.findById(id)
    .populate('userId', 'fullname email')
    .populate('products')
    .exec(callback);
}

module.exports.getPublicOutfits = function (query, sort, callback) {
  query.isPublic = true;
  Outfit.find(query, null, sort)
    .populate('userId', 'fullname email')
    .populate('products')
    .exec(callback);
}

module.exports.getUserOutfits = function (userId, callback) {
  Outfit.find({ userId: userId })
    .populate('products')
    .sort({ createdAt: -1 })
    .exec(callback);
}

module.exports.updateOutfit = function (id, updates, callback) {
  updates.updatedAt = Date.now();
  Outfit.findByIdAndUpdate(id, updates, { new: true }, callback);
}

module.exports.deleteOutfit = function (id, callback) {
  Outfit.findByIdAndRemove(id, callback);
}

module.exports.incrementLikes = function (id, callback) {
  Outfit.findByIdAndUpdate(
    id,
    { $inc: { likes: 1 } },
    { new: true },
    callback
  );
}

module.exports.decrementLikes = function (id, callback) {
  Outfit.findByIdAndUpdate(
    id,
    { $inc: { likes: -1 } },
    { new: true },
    callback
  );
}

module.exports.getAllOutfits = function (sort, callback) {
  Outfit.find({}, null, sort)
    .populate('userId', 'fullname email')
    .populate('products')
    .exec(callback);
}
