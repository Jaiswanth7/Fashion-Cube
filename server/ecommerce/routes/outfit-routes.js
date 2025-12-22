/*
 ** Outfit Routes
 ** All routes for outfit management, likes, and comments
 */

var express = require('express');
var router = express.Router();
const ensureAuthenticated = require('../modules/ensureAuthenticated');
const TypedError = require('../modules/ErrorHandler');
const Outfit = require('../models/Outfit');
const Like = require('../models/Like');
const Comment = require('../models/Comment');
const SustainabilityService = require('../modules/SustainabilityService');
const OutfitGenerator = require('../modules/OutfitGenerator');

// Helper function to categorize query strings
function categorizeQueryString(queryObj) {
    let query = {};
    let order = {};
    for (const i in queryObj) {
        if (queryObj[i]) {
            if (i === 'order') {
                order['sort'] = queryObj[i];
                continue;
            }
            query[i] = queryObj[i];
        }
    }
    return { query, order };
}

// POST /outfits - Create a new outfit
router.post('/outfits', ensureAuthenticated, function (req, res, next) {
    try {
        const { title, description, products, imagePath, isPublic } = req.body;

        if (!title || !products || products.length === 0) {
            let error = new TypedError('/outfits', 400, 'invalid_field', {
                message: 'Title and at least one product are required'
            });
            return next(error);
        }

        const newOutfit = new Outfit({
            userId: req.user._id,
            title: title,
            description: description || '',
            products: products,
            imagePath: imagePath || (products[0]?.imagePath || ''),
            isPublic: isPublic !== undefined ? isPublic : true
        });

        Outfit.createOutfit(newOutfit, function (err, outfit) {
            if (err) return next(err);
            res.status(201).json({ outfit: outfit });
        });
    } catch (error) {
        console.log(error);
        let err = new TypedError('outfit error', 404, 'not_found', { message: "create outfit failed" });
        return next(err);
    }
});

// GET /outfits - Get public outfits feed
router.get('/outfits', function (req, res, next) {
    try {
        const { query, order } = categorizeQueryString(req.query);
        const sort = order.sort ? { [order.sort]: -1 } : { createdAt: -1 };

        Outfit.getPublicOutfits(query, { sort: sort }, function (err, outfits) {
            if (err) return next(err);
            res.json({ outfits: outfits });
        });
    } catch (error) {
        console.log(error);
        let err = new TypedError('outfit error', 404, 'not_found', { message: "get outfit failed" });
        return next(err);
    }
});

// GET /outfits/:id - Get specific outfit details
router.get('/outfits/:id', function (req, res, next) {
    const outfitId = req.params.id;

    Outfit.getOutfitById(outfitId, function (err, outfit) {
        if (err) return next(err);
        if (!outfit) {
            let error = new TypedError('/outfits', 404, 'not_found', {
                message: 'Outfit not found'
            });
            return next(error);
        }
        res.json({ outfit: outfit });
    });
});

// PUT /outfits/:id - Update outfit
router.put('/outfits/:id', ensureAuthenticated, function (req, res, next) {
    const outfitId = req.params.id;

    Outfit.getOutfitById(outfitId, function (err, outfit) {
        if (err) return next(err);
        if (!outfit) {
            let error = new TypedError('/outfits', 404, 'not_found', {
                message: 'Outfit not found'
            });
            return next(error);
        }

        // Check if user owns the outfit
        if (outfit.userId._id.toString() !== req.user._id.toString()) {
            let error = new TypedError('/outfits', 403, 'forbidden', {
                message: 'You can only edit your own outfits'
            });
            return next(error);
        }

        const updates = {};
        if (req.body.title) updates.title = req.body.title;
        if (req.body.description !== undefined) updates.description = req.body.description;
        if (req.body.products) updates.products = req.body.products;
        if (req.body.imagePath) updates.imagePath = req.body.imagePath;
        if (req.body.isPublic !== undefined) updates.isPublic = req.body.isPublic;

        Outfit.updateOutfit(outfitId, updates, function (err, updatedOutfit) {
            if (err) return next(err);
            res.json({ outfit: updatedOutfit });
        });
    });
});

// DELETE /outfits/:id - Delete outfit
router.delete('/outfits/:id', ensureAuthenticated, function (req, res, next) {
    const outfitId = req.params.id;

    Outfit.getOutfitById(outfitId, function (err, outfit) {
        if (err) return next(err);
        if (!outfit) {
            let error = new TypedError('/outfits', 404, 'not_found', {
                message: 'Outfit not found'
            });
            return next(error);
        }

        // Check if user owns the outfit
        if (outfit.userId._id.toString() !== req.user._id.toString()) {
            let error = new TypedError('/outfits', 403, 'forbidden', {
                message: 'You can only delete your own outfits'
            });
            return next(error);
        }

        Outfit.deleteOutfit(outfitId, function (err) {
            if (err) return next(err);
            // Also delete associated likes and comments
            Like.removeLike(null, outfitId, function () { });
            Comment.deleteComment(outfitId, function () { });
            res.json({ message: 'Outfit deleted successfully' });
        });
    });
});

// GET /users/:userId/outfits - Get user's outfits (FIXED to show private outfits to owner)
router.get('/users/:userId/outfits', ensureAuthenticated, function (req, res, next) {
    const userId = req.params.userId;

    Outfit.getUserOutfits(userId, function (err, outfits) {
        if (err) return next(err);

        console.log('GET /users/:userId/outfits - userId:', userId);
        console.log('req.user:', req.user);
        console.log('Total outfits found:', outfits.length);

        // If user is authenticated and viewing their own outfits, show ALL (public + private)
        // Otherwise, filter to only public outfits
        if (!req.user || req.user._id.toString() !== userId) {
            outfits = outfits.filter(outfit => outfit.isPublic);
            console.log('Filtered to public only:', outfits.length);
        } else {
            console.log('Showing all outfits (user is owner)');
        }

        res.json({ outfits: outfits });
    });
});

// POST /outfits/:id/like - Like an outfit
router.post('/outfits/:id/like', ensureAuthenticated, function (req, res, next) {
    const outfitId = req.params.id;
    const userId = req.user._id;

    // Check if already liked
    Like.checkIfLiked(userId, outfitId, function (err, existingLike) {
        if (err) return next(err);
        if (existingLike) {
            return res.status(400).json({ message: 'Already liked this outfit' });
        }

        // Add like
        Like.addLike(userId, outfitId, function (err, like) {
            if (err) return next(err);

            // Increment outfit likes count
            Outfit.incrementLikes(outfitId, function (err, outfit) {
                if (err) return next(err);
                res.json({ message: 'Outfit liked', likes: outfit.likes });
            });
        });
    });
});

// DELETE /outfits/:id/like - Unlike an outfit
router.delete('/outfits/:id/like', ensureAuthenticated, function (req, res, next) {
    const outfitId = req.params.id;
    const userId = req.user._id;

    Like.removeLike(userId, outfitId, function (err, result) {
        if (err) return next(err);
        if (!result) {
            return res.status(400).json({ message: 'You have not liked this outfit' });
        }

        // Decrement outfit likes count
        Outfit.decrementLikes(outfitId, function (err, outfit) {
            if (err) return next(err);
            res.json({ message: 'Outfit unliked', likes: outfit.likes });
        });
    });
});

// GET /outfits/:id/likes - Get users who liked the outfit
router.get('/outfits/:id/likes', function (req, res, next) {
    const outfitId = req.params.id;

    Like.getOutfitLikes(outfitId, function (err, likes) {
        if (err) return next(err);
        res.json({ likes: likes });
    });
});

// POST /outfits/:id/comments - Add comment
router.post('/outfits/:id/comments', ensureAuthenticated, function (req, res, next) {
    const outfitId = req.params.id;
    const { text } = req.body;

    if (!text || text.trim() === '') {
        let error = new TypedError('/comments', 400, 'invalid_field', {
            message: 'Comment text is required'
        });
        return next(error);
    }

    const newComment = new Comment({
        userId: req.user._id,
        outfitId: outfitId,
        text: text.trim()
    });

    Comment.addComment(newComment, function (err, comment) {
        if (err) return next(err);
        // Populate user info
        Comment.findById(comment._id)
            .populate('userId', 'fullname email')
            .exec(function (err, populatedComment) {
                if (err) return next(err);
                res.status(201).json({ comment: populatedComment });
            });
    });
});

// GET /outfits/:id/comments - Get outfit comments
router.get('/outfits/:id/comments', function (req, res, next) {
    const outfitId = req.params.id;

    Comment.getOutfitComments(outfitId, function (err, comments) {
        if (err) return next(err);
        res.json({ comments: comments });
    });
});

// DELETE /comments/:id - Delete comment
router.delete('/comments/:id', ensureAuthenticated, function (req, res, next) {
    const commentId = req.params.id;
    const User = require('../models/User'); // Ensure User model is available

    Comment.getCommentById(commentId, function (err, comment) {
        if (err) return next(err);
        if (!comment) {
            let error = new TypedError('/comments', 404, 'not_found', {
                message: 'Comment not found'
            });
            return next(error);
        }

        // Fetch user to check admin status
        User.getUserById(req.user._id, function (err, user) {
            if (err) return next(err);

            const isOwner = comment.userId.toString() === req.user._id.toString();
            const isAdmin = user && user.admin === 'true';

            console.log(user);

            if (!isOwner && !isAdmin) {
                let error = new TypedError('/comments', 403, 'forbidden', {
                    message: 'You can only delete your own comments'
                });
                return next(error);
            }

            Comment.deleteComment(commentId, function (err) {
                if (err) return next(err);
                res.json({ message: 'Comment deleted successfully' });
            });
        });
    });
});

// GET /sustainability/recommendations - Get personalized sustainability recommendations
router.get('/sustainability/recommendations', ensureAuthenticated, function (req, res, next) {
    try {
        const userId = req.user._id;

        // Get user's outfits
        Outfit.getUserOutfits(userId, function (err, outfits) {
            if (err) return next(err);

            // Analyze wardrobe usage
            const analysis = SustainabilityService.analyzeWardrobeUsage(outfits);

            // Calculate sustainability score
            const sustainabilityScore = SustainabilityService.calculateSustainabilityScore(analysis);

            // Generate personalized recommendations
            const recommendations = SustainabilityService.generateRecommendations(analysis, outfits);

            // Get thrift suggestions
            const thriftSuggestions = SustainabilityService.generateThriftSuggestions();

            // Get care tips
            const careTips = SustainabilityService.getCareTips();

            res.json({
                sustainabilityScore,
                analysis: {
                    totalOutfits: analysis.totalOutfits,
                    uniqueProducts: analysis.uniqueProducts,
                    avgProductsPerOutfit: analysis.avgProductsPerOutfit,
                    reuseRate: analysis.reuseRate,
                    diversityScore: analysis.diversityScore
                },
                recommendations,
                thriftSuggestions,
                careTips
            });
        });
    } catch (error) {
        console.log(error);
        let err = new TypedError('sustainability error', 500, 'server_error', {
            message: 'Failed to generate sustainability recommendations'
        });
        return next(error);
    }
});

// GET /outfit-suggestions - Generate outfit combination suggestions
router.get('/outfit-suggestions', ensureAuthenticated, function (req, res, next) {
    try {
        const userId = req.user._id;
        const maxSuggestions = parseInt(req.query.limit) || 10;

        // Get user's outfits
        Outfit.getUserOutfits(userId, function (err, outfits) {
            if (err) return next(err);

            console.log(outfits.length)

            // Generate outfit suggestions
            const result = OutfitGenerator.generateOutfitSuggestions(outfits, maxSuggestions);

            res.json({
                suggestions: result.suggestions,
                totalProducts: result.totalProducts,
                message: result.message
            });
        });
    } catch (error) {
        console.log(error);
        let err = new TypedError('outfit generator error', 500, 'server_error', {
            message: 'Failed to generate outfit suggestions'
        });
        return next(error);
    }
});

module.exports = router;
