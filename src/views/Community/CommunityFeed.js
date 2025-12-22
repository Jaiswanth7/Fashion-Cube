/*
 ** Author: Santosh Kumar Dash
 ** Author URL: http://santoshdash.epizy.com/
 ** Github URL: https://github.com/quintuslabs/fashion-cube
 */

import React, { Component } from "react";
import OutfitCard from "../../components/OutfitCard/OutfitCard";
import LoginRegister from "../../components/LoginRegisterModal";
import ShareOutfitModal from "../../components/ShareOutfitModal/ShareOutfitModal";
import Auth from "../../modules/Auth";
import "./CommunityFeed.css";

class CommunityFeed extends Component {
    constructor(props) {
        super(props);
        this.state = {
            modalShow: false,
            shareModalShow: false,
            login: true,
            filter: "recent"
        };
    }

    componentDidMount() {
        this.props.getPublicOutfits();
    }

    showHideModal = () => {
        this.setState({ modalShow: false });
    };

    loginClicked = () => {
        this.setState({ modalShow: true, login: true });
    };

    registerClicked = () => {
        this.setState({ modalShow: true, login: false });
    };

    handleLike = (outfitId) => {
        if (
            Auth.getUserDetails() !== undefined &&
            Auth.getUserDetails() !== null &&
            Auth.getToken() !== undefined
        ) {
            this.props.likeOutfit(outfitId);
        } else {
            this.setState({ modalShow: true });
        }
    };

    handleViewDetails = (outfitId) => {
        this.props.history.push(`/fashion-cube/community/outfit/${outfitId}`);
    };

    handleFilterChange = (filter) => {
        this.setState({ filter });
        let filterString = "";
        if (filter === "popular") {
            filterString = "order=likes";
        }
        this.props.getPublicOutfits(filterString);
    };

    handleShareClick = () => {
        // Check if user is logged in
        if (
            Auth.getUserDetails() !== undefined &&
            Auth.getUserDetails() !== null &&
            Auth.getToken() !== undefined
        ) {
            // User is logged in, load cart and show share modal
            if (!this.props.cart || Object.keys(this.props.cart).length === 0) {
                this.props.getCartByUserId();
            }
            this.setState({ shareModalShow: true });
        } else {
            // User is not logged in, show login modal
            this.setState({ modalShow: true, login: true });
        }
    };

    handleShareModalClose = () => {
        this.setState({ shareModalShow: false });
    };

    handleOutfitSubmit = (outfitData) => {
        // Double-check authentication before submitting
        if (
            Auth.getUserDetails() !== undefined &&
            Auth.getUserDetails() !== null &&
            Auth.getToken() !== undefined
        ) {
            this.props.createOutfit(outfitData).then((res) => {
                if (res && res.data) {
                    // Refresh the feed to show the new outfit
                    this.props.getPublicOutfits();
                }
            });
        } else {
            // User somehow lost authentication, show login modal
            this.setState({ shareModalShow: false, modalShow: true, login: true });
        }
    };

    getCartProducts = () => {
        const { cart } = this.props;
        if (!cart || !cart.items) return [];

        return Object.keys(cart.items).map(key => cart.items[key].item);
    };

    render() {
        const { outfits, loading } = this.props;
        const { filter } = this.state;
        const isLoggedIn = Auth.getUserDetails() !== undefined &&
            Auth.getUserDetails() !== null &&
            Auth.getToken() !== undefined;

        return (
            <div className="community-feed-container">
                <div className="community-header">
                    <div className="container">
                        <h1 className="community-title">Community Outfits</h1>
                        <p className="community-subtitle">
                            Discover and share amazing outfit combinations
                        </p>
                    </div>
                </div>

                <div className="container">
                    <div className="community-actions">
                        <div className="community-filters">
                            <button
                                className={`filter-btn ${filter === "recent" ? "active" : ""}`}
                                onClick={() => this.handleFilterChange("recent")}
                            >
                                <i className="fas fa-clock"></i> Recent
                            </button>
                            <button
                                className={`filter-btn ${filter === "popular" ? "active" : ""}`}
                                onClick={() => this.handleFilterChange("popular")}
                            >
                                <i className="fas fa-fire"></i> Popular
                            </button>
                        </div>
                        <button
                            className="share-outfit-btn"
                            onClick={this.handleShareClick}
                            title={isLoggedIn ? "Share your outfit" : "Login to share outfits"}
                        >
                            <i className="fas fa-plus"></i> Share Your Outfit
                        </button>
                    </div>

                    {loading ? (
                        <div className="loading-container">
                            <div className="spinner"></div>
                            <p>Loading outfits...</p>
                        </div>
                    ) : outfits && outfits.length > 0 ? (
                        <div className="outfits-grid">
                            {outfits.map((outfit) => (
                                <OutfitCard
                                    key={outfit._id}
                                    outfit={outfit}
                                    onLike={this.handleLike}
                                    onViewDetails={this.handleViewDetails}
                                    isLiked={false}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="no-outfits">
                            <i className="fas fa-tshirt"></i>
                            <h3>No outfits yet</h3>
                            <p>Be the first to share an outfit with the community!</p>
                        </div>
                    )}
                </div>

                <ShareOutfitModal
                    show={this.state.shareModalShow}
                    onHide={this.handleShareModalClose}
                    onSubmit={this.handleOutfitSubmit}
                    cartProducts={this.getCartProducts()}
                    modalTitle="Share Your Outfit"
                    submitButtonText="Share Outfit"
                />

                <LoginRegister
                    show={this.state.modalShow}
                    login={this.state.login}
                    registerClicked={() => this.registerClicked()}
                    loginClicked={() => this.loginClicked()}
                    onHide={() => this.showHideModal()}
                />
            </div>
        );
    }
}

export default CommunityFeed;
