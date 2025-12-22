/*
 ** Author: Santosh Kumar Dash
 ** Author URL: http://santoshdash.epizy.com/
 ** Github URL: https://github.com/quintuslabs/fashion-cube
 */

import {
    GET_OUTFIT_SUGGESTIONS_BEGIN,
    GET_OUTFIT_SUGGESTIONS_SUCCESS,
    GET_OUTFIT_SUGGESTIONS_FAIL
} from "../actions/outfitSuggestionsAction";

const initialState = {
    suggestions: [],
    totalProducts: 0,
    message: '',
    loading: false,
    error: null
};

const outfitSuggestionsReducer = (state = initialState, action) => {
    switch (action.type) {
        case GET_OUTFIT_SUGGESTIONS_BEGIN:
            return {
                ...state,
                loading: true,
                error: null
            };

        case GET_OUTFIT_SUGGESTIONS_SUCCESS:
            return {
                ...state,
                suggestions: action.payload.data.suggestions || [],
                totalProducts: action.payload.data.totalProducts || 0,
                message: action.payload.data.message || '',
                loading: false,
                error: null
            };

        case GET_OUTFIT_SUGGESTIONS_FAIL:
            return {
                ...state,
                loading: false,
                error: action.payload.error
            };

        default:
            return state;
    }
};

export default outfitSuggestionsReducer;
