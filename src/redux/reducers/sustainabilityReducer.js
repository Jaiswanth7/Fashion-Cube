/*
 ** Author: Santosh Kumar Dash
 ** Author URL: http://santoshdash.epizy.com/
 ** Github URL: https://github.com/quintuslabs/fashion-cube
 */

import {
    GET_SUSTAINABILITY_BEGIN,
    GET_SUSTAINABILITY_SUCCESS,
    GET_SUSTAINABILITY_FAIL
} from "../actions/sustainabilityAction";

const initialState = {
    sustainabilityScore: 0,
    analysis: null,
    recommendations: [],
    thriftSuggestions: [],
    careTips: [],
    loading: false,
    error: null
};

const sustainabilityReducer = (state = initialState, action) => {
    switch (action.type) {
        case GET_SUSTAINABILITY_BEGIN:
            return {
                ...state,
                loading: true,
                error: null
            };
        case GET_SUSTAINABILITY_SUCCESS:
            return {
                ...state,
                loading: false,
                sustainabilityScore: action.payload.data.sustainabilityScore,
                analysis: action.payload.data.analysis,
                recommendations: action.payload.data.recommendations,
                thriftSuggestions: action.payload.data.thriftSuggestions,
                careTips: action.payload.data.careTips
            };
        case GET_SUSTAINABILITY_FAIL:
            return {
                ...state,
                loading: false,
                error: action.payload.error
            };
        default:
            return state;
    }
};

export default sustainabilityReducer;
