/*
 ** Sustainability Service Module
 ** Analyzes wardrobe data and generates eco-friendly recommendations
 */

class SustainabilityService {

    // Analyze wardrobe usage patterns
    static analyzeWardrobeUsage(outfits) {
        if (!outfits || outfits.length === 0) {
            return {
                totalOutfits: 0,
                uniqueProducts: 0,
                avgProductsPerOutfit: 0,
                reuseRate: 0,
                diversityScore: 0
            };
        }

        const productUsageMap = new Map();
        let totalProducts = 0;

        // Count product usage across outfits
        outfits.forEach(outfit => {
            if (outfit.products && outfit.products.length > 0) {
                totalProducts += outfit.products.length;
                outfit.products.forEach(product => {
                    const productId = product._id || product;
                    const count = productUsageMap.get(productId) || 0;
                    productUsageMap.set(productId, count + 1);
                });
            }
        });

        const uniqueProducts = productUsageMap.size;
        const avgProductsPerOutfit = totalProducts / outfits.length;

        // Calculate reuse rate (higher is better)
        const totalUsages = Array.from(productUsageMap.values()).reduce((sum, count) => sum + count, 0);
        const reuseRate = uniqueProducts > 0 ? (totalUsages / uniqueProducts) : 0;

        // Diversity score (0-100)
        const diversityScore = Math.min(100, (uniqueProducts / Math.max(1, outfits.length)) * 100);

        return {
            totalOutfits: outfits.length,
            uniqueProducts,
            avgProductsPerOutfit: parseFloat(avgProductsPerOutfit.toFixed(2)),
            reuseRate: parseFloat(reuseRate.toFixed(2)),
            diversityScore: parseFloat(diversityScore.toFixed(2)),
            productUsageMap
        };
    }

    // Calculate sustainability score (0-100)
    static calculateSustainabilityScore(analysis) {
        let score = 0;

        // High reuse rate is good (max 40 points)
        if (analysis.reuseRate >= 3) score += 40;
        else if (analysis.reuseRate >= 2) score += 30;
        else if (analysis.reuseRate >= 1.5) score += 20;
        else score += 10;

        // Good diversity shows creative styling (max 30 points)
        score += Math.min(30, analysis.diversityScore * 0.3);

        // More outfits with fewer items shows efficiency (max 30 points)
        if (analysis.totalOutfits >= 10) score += 30;
        else if (analysis.totalOutfits >= 5) score += 20;
        else if (analysis.totalOutfits >= 3) score += 10;

        return Math.min(100, Math.round(score));
    }

    // Generate personalized recommendations
    static generateRecommendations(analysis, outfits) {
        const recommendations = [];
        const { reuseRate, uniqueProducts, totalOutfits, productUsageMap } = analysis;


        if (!productUsageMap) {
            return recommendations;
        }

        // Analyze product usage
        const usageCounts = Array.from(productUsageMap.entries());
        const highUseItems = usageCounts.filter(([_, count]) => count >= 3);
        const lowUseItems = usageCounts.filter(([_, count]) => count === 1);

        // Recommendation 1: Celebrate high-use items
        if (highUseItems.length > 0) {
            recommendations.push({
                type: 'positive',
                category: 'reuse',
                title: 'Wardrobe Workhorses',
                message: `You have ${highUseItems.length} versatile items that appear in multiple outfits. These are sustainable choices!`,
                icon: 'star',
                color: 'green'
            });
        }

        // Recommendation 2: Underutilized items
        if (lowUseItems.length > 0 && totalOutfits >= 5) {
            recommendations.push({
                type: 'suggestion',
                category: 'optimization',
                title: 'Style Challenge',
                message: `${lowUseItems.length} items are underutilized. Try creating new outfit combinations with them!`,
                icon: 'lightbulb',
                color: 'orange'
            });
        }

        // Recommendation 3: Reuse rate feedback
        if (reuseRate >= 2.5) {
            recommendations.push({
                type: 'positive',
                category: 'efficiency',
                title: 'Eco-Warrior Status',
                message: 'Your high item reuse rate shows excellent sustainable fashion habits!',
                icon: 'leaf',
                color: 'green'
            });
        } else if (reuseRate < 1.5) {
            recommendations.push({
                type: 'tip',
                category: 'efficiency',
                title: 'Mix & Match More',
                message: 'Try reusing favorite pieces in different combinations to maximize your wardrobe.',
                icon: 'recycle',
                color: 'blue'
            });
        }

        // Recommendation 4: Thrift shopping
        recommendations.push({
            type: 'tip',
            category: 'thrift',
            title: 'Thrift First',
            message: 'Before buying new, check local thrift stores or online secondhand platforms for unique finds.',
            icon: 'shopping-bag',
            color: 'purple'
        });

        // Recommendation 5: Care tips
        recommendations.push({
            type: 'tip',
            category: 'care',
            title: 'Extend Clothing Life',
            message: 'Wash clothes in cold water and air-dry when possible to save energy and extend garment lifespan.',
            icon: 'heart',
            color: 'red'
        });

        // Recommendation 6: Donation suggestion
        if (uniqueProducts > 20) {
            recommendations.push({
                type: 'suggestion',
                category: 'donation',
                title: 'Consider Donating',
                message: 'Items you haven\'t worn in 6+ months could bring joy to someone else. Consider donation!',
                icon: 'gift',
                color: 'pink'
            });
        }

        // Recommendation 7: Quality over quantity
        recommendations.push({
            type: 'tip',
            category: 'shopping',
            title: 'Quality Over Quantity',
            message: 'Invest in well-made, timeless pieces that last longer rather than fast fashion trends.',
            icon: 'gem',
            color: 'indigo'
        });

        return recommendations;
    }

    // Generate thrift alternatives
    static generateThriftSuggestions() {
        return [
            {
                platform: 'ThredUp',
                description: 'Online consignment store with quality secondhand clothing',
                link: 'https://www.thredup.com',
                icon: 'globe'
            },
            {
                platform: 'Poshmark',
                description: 'Social marketplace for new and secondhand fashion',
                link: 'https://poshmark.com',
                icon: 'users'
            },
            {
                platform: 'Local Thrift Stores',
                description: 'Visit nearby Goodwill, Salvation Army, or independent thrift shops',
                link: null,
                icon: 'map-marker'
            },
            {
                platform: 'Depop',
                description: 'Community marketplace for unique vintage and secondhand items',
                link: 'https://www.depop.com',
                icon: 'heart'
            }
        ];
    }

    // Get eco-friendly care tips
    static getCareTips() {
        return [
            'Wash clothes in cold water to save energy and preserve fabric quality',
            'Air-dry garments instead of using a dryer to reduce energy consumption',
            'Repair small tears or loose buttons instead of discarding items',
            'Use eco-friendly detergents that are biodegradable',
            'Store clothes properly to prevent damage and extend lifespan',
            'Steam instead of iron when possible to save energy',
            'Wash full loads to maximize water and energy efficiency',
            'Turn clothes inside out before washing to reduce fading'
        ];
    }
}

module.exports = SustainabilityService;
