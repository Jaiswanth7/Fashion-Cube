/*
 ** Sustainability Panel Component
 ** Displays eco-friendly recommendations and sustainability insights
 */

import React, { Component } from "react";
import "./SustainabilityPanel.css";

class SustainabilityPanel extends Component {
    getScoreColor(score) {
        if (score >= 75) return "#4caf50"; // Green
        if (score >= 50) return "#ff9800"; // Orange
        return "#f44336"; // Red
    }

    getScoreLabel(score) {
        if (score >= 75) return "Excellent";
        if (score >= 50) return "Good";
        if (score >= 25) return "Fair";
        return "Getting Started";
    }

    getIconColor(color) {
        const colors = {
            green: "#4caf50",
            orange: "#ff9800",
            blue: "#2196f3",
            purple: "#9c27b0",
            red: "#f44336",
            pink: "#e91e63",
            indigo: "#3f51b5"
        };
        return colors[color] || "#666";
    }

    render() {
        const {
            sustainabilityScore,
            analysis,
            recommendations,
            thriftSuggestions,
            careTips,
            loading
        } = this.props;

        if (loading) {
            return (
                <div className="sustainability-panel loading">
                    <div className="spinner-small"></div>
                    <p>Analyzing your wardrobe...</p>
                </div>
            );
        }

        return (
            <div className="sustainability-panel">
                <div className="sustainability-header">
                    <h2>
                        <i className="fas fa-leaf"></i> Sustainability Insights
                    </h2>
                </div>

                {/* Sustainability Score */}
                <div className="score-section">
                    <div className="score-circle" style={{ borderColor: this.getScoreColor(sustainabilityScore) }}>
                        <div className="score-value" style={{ color: this.getScoreColor(sustainabilityScore) }}>
                            {sustainabilityScore}
                        </div>
                        <div className="score-label">{this.getScoreLabel(sustainabilityScore)}</div>
                    </div>
                    <div className="score-stats">
                        <div className="stat-item">
                            <i className="fas fa-tshirt"></i>
                            <span className="stat-value">{analysis?.totalOutfits || 0}</span>
                            <span className="stat-label">Outfits</span>
                        </div>
                        <div className="stat-item">
                            <i className="fas fa-recycle"></i>
                            <span className="stat-value">{analysis?.reuseRate || 0}x</span>
                            <span className="stat-label">Reuse Rate</span>
                        </div>
                        <div className="stat-item">
                            <i className="fas fa-palette"></i>
                            <span className="stat-value">{analysis?.uniqueProducts || 0}</span>
                            <span className="stat-label">Unique Items</span>
                        </div>
                    </div>
                </div>

                {/* Recommendations */}
                {recommendations && recommendations.length > 0 && (
                    <div className="recommendations-section">
                        <h3>Personalized Recommendations</h3>
                        <div className="recommendations-grid">
                            {recommendations.map((rec, index) => (
                                <div key={index} className={`recommendation-card ${rec.type}`}>
                                    <div className="rec-icon" style={{ color: this.getIconColor(rec.color) }}>
                                        <i className={`fas fa-${rec.icon}`}></i>
                                    </div>
                                    <div className="rec-content">
                                        <h4>{rec.title}</h4>
                                        <p>{rec.message}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Thrift Suggestions */}
                {thriftSuggestions && thriftSuggestions.length > 0 && (
                    <div className="thrift-section">
                        <h3>
                            <i className="fas fa-shopping-bag"></i> Thrift & Secondhand Options
                        </h3>
                        <div className="thrift-grid">
                            {thriftSuggestions.map((suggestion, index) => (
                                <div key={index} className="thrift-card">
                                    <div className="thrift-icon">
                                        <i className={`fas fa-${suggestion.icon}`}></i>
                                    </div>
                                    <h4>{suggestion.platform}</h4>
                                    <p>{suggestion.description}</p>
                                    {suggestion.link && (
                                        <a href={suggestion.link} target="_blank" rel="noopener noreferrer" className="thrift-link">
                                            Visit <i className="fas fa-external-link-alt"></i>
                                        </a>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Care Tips */}
                {careTips && careTips.length > 0 && (
                    <div className="care-tips-section">
                        <h3>
                            <i className="fas fa-heart"></i> Eco-Friendly Care Tips
                        </h3>
                        <ul className="care-tips-list">
                            {careTips.slice(0, 4).map((tip, index) => (
                                <li key={index}>
                                    <i className="fas fa-check-circle"></i>
                                    {tip}
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>
        );
    }
}

export default SustainabilityPanel;
