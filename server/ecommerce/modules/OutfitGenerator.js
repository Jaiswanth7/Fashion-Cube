/*
 ** Outfit Generator Module
 ** Automatically generates outfit combinations from user's wardrobe
 */

class OutfitGenerator {

    // Categorize products by type based on title/category
    static categorizeProducts(products) {
        const categories = {
            tops: [],
            bottoms: [],
            dresses: [],
            outerwear: [],
            shoes: [],
            accessories: []
        };

        products.forEach(product => {
            // Use explicit garmentType if available
            if (product.garmentType) {
                const type = product.garmentType.toLowerCase();
                if (type === 'top') categories.tops.push(product);
                else if (type === 'bottom') categories.bottoms.push(product);
                else if (type === 'dress') categories.dresses.push(product);
                else if (type === 'outerwear') categories.outerwear.push(product);
                else if (type === 'shoes') categories.shoes.push(product);
                else if (type === 'accessory') categories.accessories.push(product);
                else categories.tops.push(product); // fallback
                return;
            }

            const title = (product.title || '').toLowerCase();
            const category = (product.category || '').toLowerCase();
            const combined = `${title} ${category}`;

            // Categorize based on keywords
            if (combined.match(/dress|gown|jumpsuit/i)) {
                categories.dresses.push(product);
            } else if (combined.match(/shirt|blouse|top|tee|t-shirt|tank|sweater|hoodie|cardigan/i)) {
                categories.tops.push(product);
            } else if (combined.match(/pant|jean|trouser|short|skirt|legging/i)) {
                categories.bottoms.push(product);
            } else if (combined.match(/jacket|coat|blazer|vest/i)) {
                categories.outerwear.push(product);
            } else if (combined.match(/shoe|boot|sneaker|sandal|heel|flat/i)) {
                categories.shoes.push(product);
            } else if (combined.match(/bag|purse|belt|hat|scarf|jewelry|watch|sunglass|necklace|bracelet|earring/i)) {
                categories.accessories.push(product);
            } else {
                // Default to tops if unclear
                categories.tops.push(product);
            }
        });

        return categories;
    }

    static generateCombinations(products, maxCombinations = 10) {
        if (!products || products.length === 0) {
            return [];
        }

        const categorized = this.categorizeProducts(products);
        const combinations = [];

        if (categorized.tops.length > 0 && categorized.bottoms.length > 0) {
            const topBottomCombos = this.generateTopBottomCombos(
                categorized.tops,
                categorized.bottoms,
                categorized.shoes,
                categorized.accessories,
                categorized.outerwear,
                Math.ceil(maxCombinations * 0.5)
            );
            combinations.push(...topBottomCombos);
        }

        if (categorized.dresses.length > 0) {
            const dressCombos = this.generateDressCombos(
                categorized.dresses,
                categorized.shoes,
                categorized.accessories,
                categorized.outerwear,
                Math.ceil(maxCombinations * 0.3)
            );
            combinations.push(...dressCombos);
        }

        if (combinations.length < maxCombinations && categorized.outerwear.length > 0) {
            const layeredCombos = this.generateLayeredCombos(
                categorized.tops,
                categorized.bottoms,
                categorized.outerwear,
                categorized.shoes,
                categorized.accessories,
                maxCombinations - combinations.length
            );
            combinations.push(...layeredCombos);
        }

        return this.shuffleArray(combinations).slice(0, maxCombinations);
    }

    static generateTopBottomCombos(tops, bottoms, shoes, accessories, outerwear, limit) {
        const combos = [];
        const maxIterations = Math.min(limit, tops.length * bottoms.length);

        for (let i = 0; i < maxIterations && combos.length < limit; i++) {
            const top = tops[i % tops.length];
            const bottom = bottoms[Math.floor(i / tops.length) % bottoms.length];

            const outfit = {
                type: 'casual',
                items: [top, bottom],
                score: this.calculateStyleScore([top, bottom])
            };

            if (shoes.length > 0) {
                outfit.items.push(shoes[i % shoes.length]);
            }
            if (accessories.length > 0 && Math.random() > 0.7) {
                outfit.items.push(accessories[i % accessories.length]);
            }

            if (outerwear.length > 0 && Math.random() > 0.8) {
                outfit.items.push(outerwear[i % outerwear.length]);
            }

            combos.push(outfit);
        }

        return combos;
    }

    static generateDressCombos(dresses, shoes, accessories, outerwear, limit) {
        const combos = [];

        for (let i = 0; i < Math.min(limit, dresses.length); i++) {
            const dress = dresses[i];

            const outfit = {
                type: 'dress',
                items: [dress],
                score: this.calculateStyleScore([dress])
            };

            if (shoes.length > 0) {
                outfit.items.push(shoes[i % shoes.length]);
            }
            if (accessories.length > 0 && Math.random() > 0.5) {
                outfit.items.push(accessories[i % accessories.length]);
            }

            if (outerwear.length > 0 && Math.random() > 0.7) {
                outfit.items.push(outerwear[i % outerwear.length]);
            }

            combos.push(outfit);
        }

        return combos;
    }

    static generateLayeredCombos(tops, bottoms, outerwear, shoes, accessories, limit) {
        const combos = [];

        for (let i = 0; i < Math.min(limit, outerwear.length); i++) {
            const layer = outerwear[i];

            const outfit = {
                type: 'layered',
                items: [layer],
                score: this.calculateStyleScore([layer])
            };

            if (tops.length > 0) {
                outfit.items.push(tops[i % tops.length]);
            }
            if (bottoms.length > 0) {
                outfit.items.push(bottoms[i % bottoms.length]);
            }

            if (shoes.length > 0) {
                outfit.items.push(shoes[i % shoes.length]);
            }

            combos.push(outfit);
        }

        return combos;
    }

    static calculateStyleScore(items) {
        let score = 50;

        score += Math.min(30, items.length * 10);

        score += Math.random() * 20;

        return Math.round(score);
    }

    static shuffleArray(array) {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    }

    // Get all unique products from user's outfits
    static extractProductsFromOutfits(outfits) {
        const productMap = new Map();

        outfits.forEach(outfit => {
            if (outfit.products && outfit.products.length > 0) {
                outfit.products.forEach(product => {
                    const productId = product._id || product;
                    if (!productMap.has(productId.toString())) {
                        productMap.set(productId.toString(), product);
                    }
                });
            }
        });

        return Array.from(productMap.values());
    }

    static generateOutfitSuggestions(outfits, maxSuggestions = 10) {
        const products = this.extractProductsFromOutfits(outfits);

        console.log(products.length)

        if (products.length < 2) {
            return {
                suggestions: [],
                message: 'Add more items to your wardrobe to generate outfit suggestions!'
            };
        }

        // Generate combinations
        const combinations = this.generateCombinations(products, maxSuggestions);

        return {
            suggestions: combinations.map((combo, index) => ({
                id: `suggestion-${index}`,
                title: `Outfit Idea ${index + 1}`,
                type: combo.type,
                products: combo.items,
                styleScore: combo.score,
                imagePath: combo.items[0]?.imagePath || '/default-outfit.jpg'
            })),
            totalProducts: products.length,
            message: combinations.length > 0
                ? `Generated ${combinations.length} outfit suggestions from your ${products.length} items!`
                : 'Not enough variety to generate suggestions. Try adding more items!'
        };
    }

    // Generate outfit suggestions for a specific event type
    static generateOutfitForEvent(eventType, outfits, maxSuggestions = 5) {
        const products = this.extractProductsFromOutfits(outfits);
        const categorized = this.categorizeProducts(products);
        let combinations = [];

        // Filter logic based on event type
        switch (eventType) {
            case 'formal':
            case 'work':
                // Prioritize blazers, trousers, shirts, dresses
                if (categorized.outerwear.length > 0 && categorized.bottoms.length > 0) {
                    // Layered look: Blazer + Top + Bottom
                    combinations.push(...this.generateLayeredCombos(
                        categorized.tops,
                        categorized.bottoms,
                        categorized.outerwear.filter(p => p.category === 'Blazer' || p.category === 'Jackets'), // Filter for formal outerwear if possible
                        categorized.shoes,
                        categorized.accessories,
                        maxSuggestions
                    ));
                }
                // Formal dresses
                if (categorized.dresses.length > 0) {
                    combinations.push(...this.generateDressCombos(
                        categorized.dresses,
                        categorized.shoes,
                        categorized.accessories,
                        categorized.outerwear,
                        maxSuggestions
                    ));
                }
                break;

            case 'party':
                // Prioritize dresses, stylish tops
                if (categorized.dresses.length > 0) {
                    combinations.push(...this.generateDressCombos(
                        categorized.dresses,
                        categorized.shoes,
                        categorized.accessories,
                        categorized.outerwear,
                        maxSuggestions
                    ));
                }
                // Stylish top + bottom
                if (categorized.tops.length > 0 && categorized.bottoms.length > 0) {
                    combinations.push(...this.generateTopBottomCombos(
                        categorized.tops,
                        categorized.bottoms,
                        categorized.shoes,
                        categorized.accessories,
                        categorized.outerwear,
                        maxSuggestions
                    ));
                }
                break;

            case 'casual':
            default:
                // Standard mix
                combinations = this.generateCombinations(products, maxSuggestions);
                break;
        }

        // If specific logic didn't yield enough, fallback to general generation
        if (combinations.length === 0) {
            combinations = this.generateCombinations(products, maxSuggestions);
        }

        return {
            suggestions: this.shuffleArray(combinations).slice(0, maxSuggestions).map((combo, index) => ({
                id: `event-suggestion-${index}`,
                title: `${eventType.charAt(0).toUpperCase() + eventType.slice(1)} Outfit ${index + 1}`,
                type: combo.type,
                products: combo.items,
                styleScore: combo.score,
                imagePath: combo.items[0]?.imagePath || '/default-outfit.jpg'
            })),
            message: `Generated ${Math.min(combinations.length, maxSuggestions)} suggestions for your ${eventType} event.`
        };
    }
}

module.exports = OutfitGenerator;
