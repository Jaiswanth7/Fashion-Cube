import React, { Component } from 'react';
import './EventModal.css';

class EventModal extends Component {
    constructor(props) {
        super(props);
        this.state = {
            title: '',
            date: '',
            eventType: 'casual',
            description: ''
        };
    }

    handleChange = (e) => {
        this.setState({ [e.target.name]: e.target.value });
    };

    handleSubmit = (e) => {
        e.preventDefault();
        this.props.onSubmit(this.state);
        this.setState({ title: '', date: '', eventType: 'casual', description: '' });
    };

    render() {
        const { show, onHide, suggestions } = this.props;
        if (!show) return null;

        return (
            <div className="modal-overlay">
                <div className="modal-content event-modal">
                    <div className="modal-header">
                        <h3>Add New Event</h3>
                        <button className="close-btn" onClick={onHide}>&times;</button>
                    </div>
                    <div className="modal-body">
                        <form onSubmit={this.handleSubmit}>
                            <div className="form-group">
                                <label>Event Title</label>
                                <input
                                    type="text"
                                    name="title"
                                    value={this.state.title}
                                    onChange={this.handleChange}
                                    required
                                    placeholder="e.g., Office Party"
                                />
                            </div>
                            <div className="form-group">
                                <label>Date</label>
                                <input
                                    type="date"
                                    name="date"
                                    value={this.state.date}
                                    onChange={this.handleChange}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label>Event Type</label>
                                <select
                                    name="eventType"
                                    value={this.state.eventType}
                                    onChange={this.handleChange}
                                >
                                    <option value="casual">Casual</option>
                                    <option value="formal">Formal</option>
                                    <option value="party">Party</option>
                                    <option value="work">Work</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label>Description</label>
                                <textarea
                                    name="description"
                                    value={this.state.description}
                                    onChange={this.handleChange}
                                    placeholder="Add details..."
                                />
                            </div>
                            <button type="submit" className="submit-btn">Save Event</button>
                        </form>

                        {suggestions && suggestions.suggestions && suggestions.suggestions.length > 0 && (
                            <div className="event-suggestions">
                                <h4>Outfit Ideas for this Event</h4>
                                <div className="suggestions-grid">
                                    {suggestions.suggestions.map(suggestion => (
                                        <div key={suggestion.id} className="suggestion-card-mini">
                                            <img src={suggestion.imagePath} alt={suggestion.title} />
                                            <div className="suggestion-info">
                                                <span className="suggestion-type">{suggestion.type}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        );
    }
}

export default EventModal;
