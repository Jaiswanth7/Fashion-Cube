import eventReducer from './eventReducer';
import {
    GET_EVENTS_BEGIN,
    GET_EVENTS_SUCCESS,
    GET_EVENTS_FAIL,
    CREATE_EVENT_SUCCESS,
    DELETE_EVENT_SUCCESS,
    GET_EVENT_SUGGESTIONS_SUCCESS
} from '../actions/eventAction';

describe('Event Reducer', () => {
    const initialState = {
        events: [],
        currentSuggestions: null,
        loading: false,
        error: null
    };

    test('returns initial state', () => {
        expect(eventReducer(undefined, {})).toEqual(initialState);
    });

    test('handles GET_EVENTS_BEGIN', () => {
        const action = { type: GET_EVENTS_BEGIN };
        const newState = eventReducer(initialState, action);

        expect(newState.loading).toBe(true);
        expect(newState.error).toBe(null);
    });

    test('handles GET_EVENTS_SUCCESS', () => {
        const mockEvents = [
            { _id: '1', title: 'Office Party', eventType: 'formal' },
            { _id: '2', title: 'Casual Meetup', eventType: 'casual' }
        ];

        const action = {
            type: GET_EVENTS_SUCCESS,
            payload: { data: mockEvents }
        };

        const newState = eventReducer(initialState, action);

        expect(newState.events).toEqual(mockEvents);
        expect(newState.loading).toBe(false);
        expect(newState.error).toBe(null);
    });

    test('handles CREATE_EVENT_SUCCESS', () => {
        const existingState = {
            ...initialState,
            events: [{ _id: '1', title: 'Event 1' }]
        };

        const newEvent = { _id: '2', title: 'Event 2' };
        const action = {
            type: CREATE_EVENT_SUCCESS,
            payload: { data: newEvent }
        };

        const newState = eventReducer(existingState, action);

        expect(newState.events).toHaveLength(2);
        expect(newState.events[1]).toEqual(newEvent);
    });

    test('handles DELETE_EVENT_SUCCESS', () => {
        const existingState = {
            ...initialState,
            events: [
                { _id: '1', title: 'Event 1' },
                { _id: '2', title: 'Event 2' }
            ]
        };

        const action = {
            type: DELETE_EVENT_SUCCESS,
            payload: '1'
        };

        const newState = eventReducer(existingState, action);

        expect(newState.events).toHaveLength(1);
        expect(newState.events[0]._id).toBe('2');
    });
});
