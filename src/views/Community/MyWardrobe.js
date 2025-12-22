/*
 ** Author: Santosh Kumar Dash
 ** Author URL: http://santoshdash.epizy.com/
 ** Github URL: https://github.com/quintuslabs/fashion-cube
 */

import React, { Component } from "react";
import OutfitCard from "../../components/OutfitCard/OutfitCard";
import ShareOutfitModal from "../../components/ShareOutfitModal/ShareOutfitModal";
import SustainabilityPanel from "../../components/SustainabilityPanel/SustainabilityPanel";
import OutfitSuggestions from "../../components/OutfitSuggestions/OutfitSuggestions";
import Auth from "../../modules/Auth";
import "./MyWardrobe.css";

class MyWardrobe extends Component {
    constructor(props) {
        super(props);
        this.state = {
            shareModalShow: false,
            filter: "all",
            searchText: "",
            selectedColor: "all",
            selectedCategory: "all",
            selectedGarmentType: "all",
            selectedEventId: null
        };
    }

    componentDidMount() {
        const userDetails = Auth.getUserDetails();
        console.log('MyWardrobe - User Details:', userDetails);

        if (userDetails && userDetails.user_id) {
            console.log('MyWardrobe - Fetching outfits for user:', userDetails.user_id);
            this.props.getUserOutfits(userDetails.user_id);
            this.props.getSustainabilityRecommendations();
            this.props.getOutfitSuggestions(10);
            this.props.getEvents(); // Fetch events for recommendations
        } else {
            console.error('MyWardrobe - No user details found');
        }
    }

    handleEventSelect = (eventId) => {
        this.setState({ selectedEventId: eventId });
        if (eventId) {
            this.props.getEventSuggestions(eventId);
        }
    };

    handleShareClick = () => {
        if (!this.props.cart || Object.keys(this.props.cart).length === 0) {
            this.props.getCartByUserId();
        }
        this.setState({ shareModalShow: true });
    };

    handleShareModalClose = () => {
        this.setState({ shareModalShow: false });
    };

    handleOutfitSubmit = (outfitData) => {
        this.props.createOutfit(outfitData).then((res) => {
            if (res && res.data) {
                const userDetails = Auth.getUserDetails();
                if (userDetails && userDetails.user_id) {
                    this.props.getUserOutfits(userDetails.user_id);
                    this.props.getSustainabilityRecommendations();
                    this.props.getOutfitSuggestions(10);
                }
            }
        });
    };

    handleViewDetails = (outfitId) => {
        this.props.history.push(`/fashion-cube/community/outfit/${outfitId}`);
    };

    handleLike = (outfitId) => {
        this.props.likeOutfit(outfitId);
    };

    handleDelete = (outfitId) => {
        if (window.confirm("Are you sure you want to delete this outfit?")) {
            this.props.deleteOutfit(outfitId).then((res) => {
                const userDetails = Auth.getUserDetails();
                if (userDetails && userDetails.user_id) {
                    this.props.getUserOutfits(userDetails.user_id);
                    this.props.getSustainabilityRecommendations();
                    this.props.getOutfitSuggestions(10);
                }
            });
        }
    };

    getCartProducts = () => {
        const { cart } = this.props;
        if (!cart || !cart.items) return [];
        return Object.keys(cart.items).map(key => cart.items[key].item);
    };

    // Extract unique colors from all products in outfits
    getUniqueColors = () => {
        const { userOutfits } = this.props;
        if (!userOutfits) return [];
        const colors = new Set();
        userOutfits.forEach(outfit => {
            if (outfit.products) {
                outfit.products.forEach(product => {
                    if (product.color) {
                        colors.add(product.color);
                    }
                });
            }
        });
        return Array.from(colors).sort();
    };

    // Extract unique categories from all products in outfits
    getUniqueCategories = () => {
        const { userOutfits } = this.props;
        if (!userOutfits) return [];
        const categories = new Set();
        userOutfits.forEach(outfit => {
            if (outfit.products) {
                outfit.products.forEach(product => {
                    if (product.category) {
                        categories.add(product.category);
                    }
                });
            }
        });
        return Array.from(categories).sort();
    };

    // Extract unique garment types from all products in outfits
    getUniqueGarmentTypes = () => {
        const { userOutfits } = this.props;
        if (!userOutfits) return [];
        const types = new Set();
        userOutfits.forEach(outfit => {
            if (outfit.products) {
                outfit.products.forEach(product => {
                    if (product.garmentType) {
                        types.add(product.garmentType);
                    }
                });
            }
        });
        return Array.from(types).sort();
    };

    getFilteredOutfits = () => {
        const { userOutfits } = this.props;
        const { filter, searchText, selectedColor, selectedCategory, selectedGarmentType } = this.state;

        if (!userOutfits) return [];

        let filtered = userOutfits;

        // Filter by visibility (public/private)
        if (filter === "public") {
            filtered = filtered.filter(outfit => outfit.isPublic);
        } else if (filter === "private") {
            filtered = filtered.filter(outfit => !outfit.isPublic);
        }

        // Filter by search text (title or description)
        if (searchText.trim()) {
            const searchLower = searchText.toLowerCase();
            filtered = filtered.filter(outfit =>
                (outfit.title && outfit.title.toLowerCase().includes(searchLower)) ||
                (outfit.description && outfit.description.toLowerCase().includes(searchLower))
            );
        }

        // Filter by color
        if (selectedColor !== "all") {
            filtered = filtered.filter(outfit =>
                outfit.products && outfit.products.some(product =>
                    product.color && product.color === selectedColor
                )
            );
        }

        // Filter by category
        if (selectedCategory !== "all") {
            filtered = filtered.filter(outfit =>
                outfit.products && outfit.products.some(product =>
                    product.category && product.category === selectedCategory
                )
            );
        }

        // Filter by garment type
        if (selectedGarmentType !== "all") {
            filtered = filtered.filter(outfit =>
                outfit.products && outfit.products.some(product =>
                    product.garmentType && product.garmentType === selectedGarmentType
                )
            );
        }

        return filtered;
    };

    handleGenerateMore = () => {
        this.props.getOutfitSuggestions(10);
    };

    getUpcomingEvents = () => {
        const { events } = this.props;
        if (!events || events.length === 0) return [];

        const today = new Date();
        const nextMonth = new Date(today.getTime() + 30 * 24 * 60 * 60 * 1000);

        return events.filter(event => {
            const eventDate = new Date(event.date);
            return eventDate >= today && eventDate <= nextMonth;
        }).sort((a, b) => new Date(a.date) - new Date(b.date));
    };

    renderEventRecommendations = () => {
        const { events, eventSuggestions, eventsLoading } = this.props;
        const { selectedEventId } = this.state;

        // Handle null or empty events
        if (!events || events.length === 0) {
            return (
                <div className="event-recommendations-section">
                    <h3><i className="fas fa-calendar-alt"></i> Event-Based Outfit Recommendations</h3>
                    <div className="no-events-message">
                        <i className="fas fa-calendar-plus"></i>
                        <p>No upcoming events found</p>
                        <p className="sub-text">Create events in the Calendar page to get outfit recommendations!</p>
                        <button
                            className="go-to-calendar-btn"
                            onClick={() => this.props.history.push('/fashion-cube/calendar')}
                        >
                            <i className="fas fa-calendar"></i> Go to Calendar
                        </button>
                    </div>
                </div>
            );
        }

        const upcomingEvents = this.getUpcomingEvents();

        // Handle no upcoming events
        if (upcomingEvents.length === 0) {
            return (
                <div className="event-recommendations-section">
                    <h3><i className="fas fa-calendar-alt"></i> Event-Based Outfit Recommendations</h3>
                    <div className="no-events-message">
                        <i className="fas fa-calendar-check"></i>
                        <p>No upcoming events in the next 30 days</p>
                        <p className="sub-text">Add events to your calendar to get personalized outfit suggestions!</p>
                        <button
                            className="go-to-calendar-btn"
                            onClick={() => this.props.history.push('/fashion-cube/calendar')}
                        >
                            <i className="fas fa-calendar"></i> Go to Calendar
                        </button>
                    </div>
                </div>
            );
        }

        return (
            <div className="event-recommendations-section">
                <h3><i className="fas fa-calendar-alt"></i> Event-Based Outfit Recommendations</h3>
                <p className="section-subtitle">Get outfit suggestions for your upcoming events</p>

                <div className="events-selector">
                    <label><i className="fas fa-calendar-day"></i> Select an event:</label>
                    <select
                        value={selectedEventId || ""}
                        onChange={(e) => this.handleEventSelect(e.target.value)}
                        className="event-select"
                    >
                        <option value="">Choose an event...</option>
                        {upcomingEvents.map(event => (
                            <option key={event._id} value={event._id}>
                                {new Date(event.date).toLocaleDateString('en-US', {
                                    month: 'short',
                                    day: 'numeric',
                                    year: 'numeric'
                                })} - {event.title} ({event.eventType})
                            </option>
                        ))}
                    </select>
                </div>

                {selectedEventId && (
                    <div className="event-suggestions-container">
                        {eventsLoading ? (
                            <div className="loading-suggestions">
                                <div className="spinner"></div>
                                <p>Loading outfit suggestions...</p>
                            </div>
                        ) : eventSuggestions && eventSuggestions.suggestions && eventSuggestions.suggestions.length > 0 ? (
                            <div className="event-suggestions-grid">
                                <h4>Recommended Outfits</h4>
                                <div className="suggestions-cards">
                                    {eventSuggestions.suggestions.map((suggestion, index) => (
                                        <div key={index} className="event-suggestion-card">
                                            <div className="suggestion-image">
                                                <img src={suggestion.imagePath} alt={suggestion.title || 'Outfit'} />
                                                <div className="suggestion-overlay">
                                                    <span className="suggestion-type">{suggestion.type}</span>
                                                </div>
                                            </div>
                                            <div className="suggestion-details">
                                                <h5>{suggestion.title || `Outfit ${index + 1}`}</h5>
                                                <button
                                                    className="save-suggestion-btn"
                                                    onClick={() => this.handleSaveOutfit(suggestion)}
                                                >
                                                    <i className="fas fa-save"></i> Save to Wardrobe
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ) : (
                            <div className="no-suggestions-message">
                                <i className="fas fa-tshirt"></i>
                                <p>No outfit suggestions available for this event</p>
                                <p className="sub-text">Add more items to your wardrobe to get better recommendations!</p>
                            </div>
                        )}
                    </div>
                )}
            </div>
        );
    };

    handleSaveOutfit = (suggestion) => {
        const outfitData = {
            title: suggestion.title,
            description: `${suggestion.type} outfit`,
            products: suggestion.products.map(p => p._id || p),
            imagePath: suggestion.imagePath,
            isPublic: false
        };

        this.props.createOutfit(outfitData).then((res) => {
            if (res && res.data) {
                const userDetails = Auth.getUserDetails();
                if (userDetails && userDetails.user_id) {
                    this.props.getUserOutfits(userDetails.user_id);
                    this.props.getSustainabilityRecommendations();
                    alert('Outfit saved successfully!');
                }
            }
        });
    };

    render() {
        const { loading, sustainability, outfitSuggestions } = this.props;
        const { filter } = this.state;
        const filteredOutfits = this.getFilteredOutfits();

        return (
            <div className="wardrobe-container">
                <div className="wardrobe-header">
                    <div className="container">
                        <h1 className="wardrobe-title">My Wardrobe</h1>
                        <p className="wardrobe-subtitle">
                            Manage your outfit collections
                        </p>
                    </div>
                </div>

                <div className="container">
                    {/* Sustainability Panel */}
                    {sustainability && (
                        <SustainabilityPanel
                            sustainabilityScore={sustainability.sustainabilityScore}
                            analysis={sustainability.analysis}
                            recommendations={sustainability.recommendations}
                            thriftSuggestions={sustainability.thriftSuggestions}
                            careTips={sustainability.careTips}
                            loading={sustainability.loading}
                        />
                    )}

                    {/* Event-Based Recommendations */}
                    {this.renderEventRecommendations()}

                    {/* Outfit Suggestions */}
                    {outfitSuggestions && (
                        <OutfitSuggestions
                            suggestions={outfitSuggestions.suggestions}
                            loading={outfitSuggestions.loading}
                            onGenerateMore={this.handleGenerateMore}
                            onSaveOutfit={this.handleSaveOutfit}
                        />
                    )}

                    {/* Search and Filter Section */}
                    <div className="wardrobe-search-filters">
                        <div className="search-bar-container">
                            <i className="fas fa-search search-icon"></i>
                            <input
                                type="text"
                                className="search-input"
                                placeholder="Search outfits by title or description..."
                                value={this.state.searchText}
                                onChange={(e) => this.setState({ searchText: e.target.value })}
                            />
                            {this.state.searchText && (
                                <button
                                    className="clear-search-btn"
                                    onClick={() => this.setState({ searchText: "" })}
                                    title="Clear search"
                                >
                                    <i className="fas fa-times"></i>
                                </button>
                            )}
                        </div>

                        <div className="filter-dropdowns">
                            <div className="filter-group">
                                <label><i className="fas fa-palette"></i> Color</label>
                                <select
                                    value={this.state.selectedColor}
                                    onChange={(e) => this.setState({ selectedColor: e.target.value })}
                                    className="filter-select"
                                >
                                    <option value="all">All Colors</option>
                                    {this.getUniqueColors().map(color => (
                                        <option key={color} value={color}>{color}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="filter-group">
                                <label><i className="fas fa-tags"></i> Category</label>
                                <select
                                    value={this.state.selectedCategory}
                                    onChange={(e) => this.setState({ selectedCategory: e.target.value })}
                                    className="filter-select"
                                >
                                    <option value="all">All Categories</option>
                                    {this.getUniqueCategories().map(category => (
                                        <option key={category} value={category}>{category}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="filter-group">
                                <label><i className="fas fa-tshirt"></i> Type</label>
                                <select
                                    value={this.state.selectedGarmentType}
                                    onChange={(e) => this.setState({ selectedGarmentType: e.target.value })}
                                    className="filter-select"
                                >
                                    <option value="all">All Types</option>
                                    {this.getUniqueGarmentTypes().map(type => (
                                        <option key={type} value={type}>{type}</option>
                                    ))}
                                </select>
                            </div>

                            {(this.state.searchText || this.state.selectedColor !== "all" ||
                                this.state.selectedCategory !== "all" || this.state.selectedGarmentType !== "all") && (
                                    <button
                                        className="clear-filters-btn"
                                        onClick={() => this.setState({
                                            searchText: "",
                                            selectedColor: "all",
                                            selectedCategory: "all",
                                            selectedGarmentType: "all"
                                        })}
                                    >
                                        <i className="fas fa-redo"></i> Clear Filters
                                    </button>
                                )}
                        </div>
                    </div>

                    <div className="wardrobe-actions">
                        <div className="wardrobe-filters">
                            <button
                                className={`filter-btn ${filter === "all" ? "active" : ""}`}
                                onClick={() => this.setState({ filter: "all" })}
                            >
                                <i className="fas fa-th"></i> All Outfits
                            </button>
                            <button
                                className={`filter-btn ${filter === "public" ? "active" : ""}`}
                                onClick={() => this.setState({ filter: "public" })}
                            >
                                <i className="fas fa-globe"></i> Public
                            </button>
                            <button
                                className={`filter-btn ${filter === "private" ? "active" : ""}`}
                                onClick={() => this.setState({ filter: "private" })}
                            >
                                <i className="fas fa-lock"></i> Private
                            </button>
                        </div>
                        <div className="wardrobe-actions-right">
                            <span className="results-count">
                                {filteredOutfits.length} {filteredOutfits.length === 1 ? 'outfit' : 'outfits'}
                            </span>
                            <button
                                className="create-outfit-btn"
                                onClick={this.handleShareClick}
                            >
                                <i className="fas fa-plus"></i> Create New Outfit
                            </button>
                        </div>
                    </div>

                    {loading ? (
                        <div className="loading-container">
                            <div className="spinner"></div>
                            <p>Loading your wardrobe...</p>
                        </div>
                    ) : filteredOutfits && filteredOutfits.length > 0 ? (
                        <div className="outfits-grid">
                            {filteredOutfits.map((outfit) => (
                                <div key={outfit._id} className="wardrobe-outfit-card">
                                    <OutfitCard
                                        outfit={outfit}
                                        onLike={this.handleLike}
                                        onViewDetails={this.handleViewDetails}
                                        isLiked={false}
                                    />
                                    <div className="outfit-card-actions">
                                        <span className={`visibility-badge ${outfit.isPublic ? 'public' : 'private'}`}>
                                            <i className={`fas fa-${outfit.isPublic ? 'globe' : 'lock'}`}></i>
                                            {outfit.isPublic ? 'Public' : 'Private'}
                                        </span>
                                        <button
                                            className="delete-btn"
                                            onClick={() => this.handleDelete(outfit._id)}
                                            title="Delete outfit"
                                        >
                                            <i className="fas fa-trash"></i>
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="no-outfits">
                            <i className="fas fa-tshirt"></i>
                            <h3>No outfits yet</h3>
                            <p>Create your first outfit to get started!</p>
                            <button
                                className="create-outfit-btn-large"
                                onClick={this.handleShareClick}
                            >
                                <i className="fas fa-plus"></i> Create Your First Outfit
                            </button>
                        </div>
                    )}
                </div>

                <ShareOutfitModal
                    show={this.state.shareModalShow}
                    onHide={this.handleShareModalClose}
                    onSubmit={this.handleOutfitSubmit}
                    cartProducts={this.getCartProducts()}
                    modalTitle="Create Outfit"
                    submitButtonText="Create"
                />
            </div>
        );
    }
}

export default MyWardrobe;
