import React, { Component } from 'react';
import { connect } from 'react-redux';
import { getEvents, createEvent, deleteEvent, getEventSuggestions } from '../../redux/actions/eventAction';
import EventModal from '../../components/EventModal/EventModal';
import './Calendar.css';

class Calendar extends Component {
    constructor(props) {
        super(props);
        this.state = {
            showModal: false,
            currentMonth: new Date(),
            selectedEvent: null
        };
    }

    componentDidMount() {
        this.props.getEvents().then(() => {
            this.loadUpcomingEventSuggestions();
        });
    }

    componentDidUpdate(prevProps) {
        // Reload suggestions when events change
        if (prevProps.events !== this.props.events) {
            this.loadUpcomingEventSuggestions();
        }
    }

    loadUpcomingEventSuggestions = () => {
        const { events } = this.props;
        const today = new Date();
        const nextWeek = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);

        // Find upcoming events in the next 7 days
        const upcomingEvents = events.filter(event => {
            const eventDate = new Date(event.date);
            return eventDate >= today && eventDate <= nextWeek;
        });

        // Load suggestions for the first upcoming event
        if (upcomingEvents.length > 0) {
            const nextEvent = upcomingEvents[0];
            this.setState({ selectedEvent: nextEvent });
            this.props.getEventSuggestions(nextEvent._id);
        }
    }

    handlePrevMonth = () => {
        this.setState(prevState => ({
            currentMonth: new Date(prevState.currentMonth.getFullYear(), prevState.currentMonth.getMonth() - 1, 1)
        }));
    };

    handleNextMonth = () => {
        this.setState(prevState => ({
            currentMonth: new Date(prevState.currentMonth.getFullYear(), prevState.currentMonth.getMonth() + 1, 1)
        }));
    };

    handleAddEvent = (eventData) => {
        this.props.createEvent(eventData).then(() => {
            this.setState({ showModal: false });
            this.props.getEvents(); // Refresh list
        });
    };

    handleDeleteEvent = (id) => {
        if (window.confirm('Are you sure you want to delete this event?')) {
            this.props.deleteEvent(id);
        }
    };

    handleEventClick = (event) => {
        this.setState({ selectedEvent: event });
        this.props.getEventSuggestions(event._id);
    };

    renderCalendarGrid() {
        const { currentMonth } = this.state;
        const { events } = this.props;

        const year = currentMonth.getFullYear();
        const month = currentMonth.getMonth();

        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);

        const daysInMonth = lastDay.getDate();
        const startingDay = firstDay.getDay(); // 0 = Sunday

        const grid = [];

        // Empty cells for days before start of month
        for (let i = 0; i < startingDay; i++) {
            grid.push(<div key={`empty-${i}`} className="calendar-day empty"></div>);
        }

        // Days of month
        for (let day = 1; day <= daysInMonth; day++) {
            const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
            const dayEvents = events.filter(e => e.date.startsWith(dateStr));

            grid.push(
                <div key={day} className="calendar-day">
                    <span className="day-number">{day}</span>
                    <div className="day-events">
                        {dayEvents.map(event => (
                            <div
                                key={event._id}
                                className={`event-pill ${event.eventType}`}
                                onClick={() => this.handleEventClick(event)}
                                title={event.title}
                            >
                                {event.title}
                            </div>
                        ))}
                    </div>
                </div>
            );
        }

        return grid;
    }

    renderUpcomingEvents() {
        const { events, currentSuggestions } = this.props;
        const today = new Date();
        const nextWeek = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);

        const upcomingEvents = events.filter(event => {
            const eventDate = new Date(event.date);
            return eventDate >= today && eventDate <= nextWeek;
        }).sort((a, b) => new Date(a.date) - new Date(b.date));

        if (upcomingEvents.length === 0) {
            return null;
        }

        return (
            <div className="upcoming-events-section">
                <h3>Upcoming Events (Next 7 Days)</h3>
                <div className="upcoming-events-list">
                    {upcomingEvents.map(event => (
                        <div
                            key={event._id}
                            className={`upcoming-event-card ${this.state.selectedEvent?._id === event._id ? 'active' : ''}`}
                            onClick={() => this.handleEventClick(event)}
                        >
                            <div className="event-info">
                                <h4>{event.title}</h4>
                                <p className="event-date">{new Date(event.date).toLocaleDateString('en-US', {
                                    weekday: 'short',
                                    month: 'short',
                                    day: 'numeric'
                                })}</p>
                                <span className={`event-type-badge ${event.eventType}`}>{event.eventType}</span>
                            </div>
                            {this.state.selectedEvent?._id === event._id && currentSuggestions?.suggestions && (
                                <div className="quick-suggestions">
                                    <p className="suggestions-label">Suggested Outfits:</p>
                                    <div className="suggestions-preview">
                                        {currentSuggestions.suggestions.slice(0, 3).map(s => (
                                            <div key={s.id} className="suggestion-preview-item">
                                                <img src={s.imagePath} alt={s.title} />
                                                <span>{s.type}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    render() {
        const { currentMonth, showModal, selectedEvent } = this.state;
        const { currentSuggestions } = this.props;

        const monthNames = ["January", "February", "March", "April", "May", "June",
            "July", "August", "September", "October", "November", "December"
        ];

        return (
            <div className="calendar-container">
                <div className="calendar-header">
                    <div className="month-nav">
                        <button onClick={this.handlePrevMonth}>&lt;</button>
                        <h2>{monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}</h2>
                        <button onClick={this.handleNextMonth}>&gt;</button>
                    </div>
                    <button className="add-event-btn" onClick={() => this.setState({ showModal: true })}>
                        + Add Event
                    </button>
                </div>

                {/* Upcoming Events Section */}
                {this.renderUpcomingEvents()}

                <div className="calendar-grid-header">
                    <div>Sun</div><div>Mon</div><div>Tue</div><div>Wed</div><div>Thu</div><div>Fri</div><div>Sat</div>
                </div>

                <div className="calendar-grid">
                    {this.renderCalendarGrid()}
                </div>

                {/* Event Details / Suggestions Panel */}
                {selectedEvent && (
                    <div className="event-details-panel">
                        <div className="panel-header">
                            <h3>{selectedEvent.title}</h3>
                            <button onClick={() => this.handleDeleteEvent(selectedEvent._id)} className="delete-event-btn">Delete</button>
                        </div>
                        <p className="event-meta">{new Date(selectedEvent.date).toLocaleDateString()} - {selectedEvent.eventType}</p>
                        <p>{selectedEvent.description}</p>

                        <div className="outfit-recommendations">
                            <h4>Recommended Outfits</h4>
                            {currentSuggestions && currentSuggestions.suggestions ? (
                                <div className="suggestions-list">
                                    {currentSuggestions.suggestions.map(s => (
                                        <div key={s.id} className="suggestion-item">
                                            <img src={s.imagePath} alt={s.title} />
                                            <span>{s.type}</span>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p>Loading suggestions...</p>
                            )}
                        </div>
                        <button className="close-panel-btn" onClick={() => this.setState({ selectedEvent: null })}>Close</button>
                    </div>
                )}

                <EventModal
                    show={showModal}
                    onHide={() => this.setState({ showModal: false })}
                    onSubmit={this.handleAddEvent}
                />
            </div>
        );
    }
}

const mapStateToProps = state => ({
    events: state.event.events,
    currentSuggestions: state.event.currentSuggestions,
    loading: state.event.loading
});

export default connect(mapStateToProps, { getEvents, createEvent, deleteEvent, getEventSuggestions })(Calendar);
