/*
 ** Author: Santosh Kumar Dash
 ** Author URL: http://santoshdash.epizy.com/
 ** Github URL: https://github.com/quintuslabs/fashion-cube
 */

import React, { Component } from "react";
import PropTypes from "prop-types";
import "./OutfitCard.css";

class OutfitCard extends Component {
    render() {
        const { outfit, onLike, onViewDetails, isLiked } = this.props;

        return (
            <div className="outfit-card" data-aos="fade-up">
                <div className="outfit-card-image-container">
                    <div
                        className="outfit-card-image"
                        style={{ backgroundImage: `url(${outfit.imagePath})` }}
                        onClick={() => onViewDetails(outfit._id)}
                    />
                    <div className="outfit-card-overlay">
                        <button
                            className="outfit-view-btn"
                            onClick={() => onViewDetails(outfit._id)}
                        >
                            View Details
                        </button>
                    </div>
                </div>
                <div className="outfit-card-content">
                    <h3 className="outfit-card-title">{outfit.title}</h3>
                    <p className="outfit-card-creator">
                        by {outfit.userId?.fullname || "Anonymous"}
                    </p>
                    {outfit.description && (
                        <p className="outfit-card-description">
                            {outfit.description.length > 80
                                ? outfit.description.substring(0, 80) + "..."
                                : outfit.description}
                        </p>
                    )}
                    <div className="outfit-card-footer">
                        <div className="outfit-card-stats">
                            <span className="outfit-stat">
                                <i className="fas fa-shopping-bag"></i> {outfit.products?.length || 0} items
                            </span>
                        </div>
                        <div className="outfit-card-actions">
                            <button
                                className={`outfit-like-btn ${isLiked ? "liked" : ""}`}
                                onClick={() => onLike(outfit._id)}
                            >
                                <i className={isLiked ? "fas fa-heart" : "far fa-heart"}></i>
                                <span>{outfit.likes || 0}</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        );
    }
}

OutfitCard.propTypes = {
    outfit: PropTypes.object.isRequired,
    onLike: PropTypes.func.isRequired,
    onViewDetails: PropTypes.func.isRequired,
    isLiked: PropTypes.bool
};

export default OutfitCard;
