/*
 ** Author: Santosh Kumar Dash
 ** Author URL: http://santoshdash.epizy.com/
 ** Github URL: https://github.com/quintuslabs/fashion-cube
 */

import {
    GET_EVENTS_BEGIN,
    GET_EVENTS_SUCCESS,
    GET_EVENTS_FAIL,
    CREATE_EVENT_SUCCESS,
    DELETE_EVENT_SUCCESS,
    GET_EVENT_SUGGESTIONS_SUCCESS
} from "../actions/eventAction";

const initialState = {
    events: [],
    currentSuggestions: null,
    loading: false,
    error: null
};

const eventReducer = (state = initialState, action) => {
    switch (action.type) {
        case GET_EVENTS_BEGIN:
            return {
                ...state,
                loading: true,
                error: null
            };

        case GET_EVENTS_SUCCESS:
            return {
                ...state,
                events: action.payload.data,
                loading: false,
                error: null
            };

        case GET_EVENTS_FAIL:
            return {
                ...state,
                loading: false,
                error: action.payload.error
            };

        case CREATE_EVENT_SUCCESS:
            return {
                ...state,
                events: [...state.events, action.payload.data]
            };

        case DELETE_EVENT_SUCCESS:
            return {
                ...state,
                events: state.events.filter(event => event._id !== action.payload)
            };

        case GET_EVENT_SUGGESTIONS_SUCCESS:
            return {
                ...state,
                currentSuggestions: action.payload.data
            };

        default:
            return state;
    }
};

export default eventReducer;
