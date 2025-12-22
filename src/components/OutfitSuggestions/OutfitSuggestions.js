/*
 ** Outfit Suggestions Component
 ** Displays AI-generated outfit combinations
 */

import React, { Component } from 'react';
import './OutfitSuggestions.css';

class OutfitSuggestions extends Component {
    render() {
        const { suggestions, loading, onGenerateMore, onSaveOutfit } = this.props;

        if (loading) {
            return (
                <div className="outfit-suggestions-loading">
                    <div className="spinner"></div>
                    <p>Generating outfit ideas...</p>
                </div>
            );
        }

        if (!suggestions || suggestions.length === 0) {
            return (
                <div className="outfit-suggestions-empty">
                    <i className="fas fa-magic"></i>
                    <h3>No Suggestions Yet</h3>
                    <p>Add more items to your wardrobe to get personalized outfit suggestions!</p>
                </div>
            );
        }

        return (
            <div className="outfit-suggestions-container">
                <div className="suggestions-header">
                    <div>
                        <h2>
                            <i className="fas fa-wand-magic-sparkles"></i> Outfit Suggestions
                        </h2>
                        <p className="suggestions-subtitle">
                            combinations from your wardrobe
                        </p>
                    </div>
                </div>

                <div className="outfit-suggestions-grid">
                    {suggestions.map((suggestion, index) => (
                        <div key={suggestion.id || index} className="suggestion-card">
                            <div className="suggestion-image">
                                <img
                                    src={suggestion.imagePath || '/default-outfit.jpg'}
                                    alt={suggestion.title}
                                    onError={(e) => {
                                        e.target.src = '/default-outfit.jpg';
                                    }}
                                />
                                <div className="suggestion-badge">
                                    <i className="fas fa-star"></i>
                                    <span>{suggestion.styleScore || 75}</span>
                                </div>
                            </div>

                            <div className="suggestion-content">
                                <h3>{suggestion.title}</h3>
                                <div className="suggestion-type">
                                    <i className={`fas fa-${this.getTypeIcon(suggestion.type)}`}></i>
                                    <span>{this.formatType(suggestion.type)}</span>
                                </div>

                                <div className="suggestion-items">
                                    <p className="items-count">
                                        {suggestion.products?.length || 0} items
                                    </p>
                                    <div className="items-preview">
                                        {suggestion.products?.slice(0, 3).map((product, idx) => (
                                            <div key={idx} className="item-thumbnail">
                                                <img
                                                    src={product.imagePath || '/default-product.jpg'}
                                                    alt={product.title}
                                                    title={product.title}
                                                />
                                            </div>
                                        ))}
                                        {suggestion.products?.length > 3 && (
                                            <div className="item-more">
                                                +{suggestion.products.length - 3}
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <button
                                    className="save-outfit-btn"
                                    onClick={() => onSaveOutfit(suggestion)}
                                >
                                    <i className="fas fa-heart"></i> Save Outfit
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    getTypeIcon(type) {
        const icons = {
            casual: 'tshirt',
            dress: 'user-tie',
            layered: 'layer-group',
            formal: 'briefcase',
            sporty: 'running'
        };
        return icons[type] || 'tshirt';
    }

    formatType(type) {
        return type ? type.charAt(0).toUpperCase() + type.slice(1) : 'Casual';
    }
}

export default OutfitSuggestions;
