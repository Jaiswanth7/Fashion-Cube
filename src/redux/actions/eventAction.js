/*
 ** Author: Santosh Kumar Dash
 ** Author URL: http://santoshdash.epizy.com/
 ** Github URL: https://github.com/quintuslabs/fashion-cube
 */

import API from "../../axios/API";

// Action Types
export const GET_EVENTS_BEGIN = "GET_EVENTS_BEGIN";
export const GET_EVENTS_SUCCESS = "GET_EVENTS_SUCCESS";
export const GET_EVENTS_FAIL = "GET_EVENTS_FAIL";
export const CREATE_EVENT_SUCCESS = "CREATE_EVENT_SUCCESS";
export const DELETE_EVENT_SUCCESS = "DELETE_EVENT_SUCCESS";
export const GET_EVENT_SUGGESTIONS_SUCCESS = "GET_EVENT_SUGGESTIONS_SUCCESS";

// Get all events
export const getEvents = () => dispatch => {
    dispatch({
        type: GET_EVENTS_BEGIN
    });

    return API({
        method: "GET",
        url: "/events"
    })
        .then(res => {
            dispatch({
                type: GET_EVENTS_SUCCESS,
                payload: res
            });
            return res;
        })
        .catch(error => {
            dispatch({
                type: GET_EVENTS_FAIL,
                payload: { error }
            });
            return error;
        });
};

// Create new event
export const createEvent = (eventData) => dispatch => {
    return API({
        method: "POST",
        url: "/events",
        data: eventData
    })
        .then(res => {
            dispatch({
                type: CREATE_EVENT_SUCCESS,
                payload: res
            });
            return res;
        })
        .catch(error => {
            return error;
        });
};

// Delete event
export const deleteEvent = (id) => dispatch => {
    return API({
        method: "DELETE",
        url: `/events/${id}`
    })
        .then(res => {
            dispatch({
                type: DELETE_EVENT_SUCCESS,
                payload: id
            });
            return res;
        })
        .catch(error => {
            return error;
        });
};

// Get suggestions for event
export const getEventSuggestions = (id) => dispatch => {
    return API({
        method: "GET",
        url: `/events/${id}/suggestions`
    })
        .then(res => {
            dispatch({
                type: GET_EVENT_SUGGESTIONS_SUCCESS,
                payload: res
            });
            return res;
        })
        .catch(error => {
            return error;
        });
};
