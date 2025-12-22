/*
 ** Author: Santosh Kumar Dash
 ** Author URL: http://santoshdash.epizy.com/
 ** Github URL: https://github.com/quintuslabs/fashion-cube
 */

import API from "../../axios/API";

// Action Types
export const GET_OUTFIT_SUGGESTIONS_BEGIN = "GET_OUTFIT_SUGGESTIONS_BEGIN";
export const GET_OUTFIT_SUGGESTIONS_SUCCESS = "GET_OUTFIT_SUGGESTIONS_SUCCESS";
export const GET_OUTFIT_SUGGESTIONS_FAIL = "GET_OUTFIT_SUGGESTIONS_FAIL";

// Get outfit suggestions
export const getOutfitSuggestions = (limit = 10) => dispatch => {
    dispatch({
        type: GET_OUTFIT_SUGGESTIONS_BEGIN
    });

    return API({
        method: "GET",
        url: `/outfit-suggestions?limit=${limit}`
    })
        .then(res => {
            dispatch({
                type: GET_OUTFIT_SUGGESTIONS_SUCCESS,
                payload: res
            });
            return res;
        })
        .catch(error => {
            dispatch({
                type: GET_OUTFIT_SUGGESTIONS_FAIL,
                payload: { error }
            });
            return error;
        });
};
