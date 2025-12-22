/*
 ** Author: Santosh Kumar Dash
 ** Author URL: http://santoshdash.epizy.com/
 ** Github URL: https://github.com/quintuslabs/fashion-cube
 */

import API from "../../axios/API";

// Action Types
export const GET_SUSTAINABILITY_BEGIN = "GET_SUSTAINABILITY_BEGIN";
export const GET_SUSTAINABILITY_SUCCESS = "GET_SUSTAINABILITY_SUCCESS";
export const GET_SUSTAINABILITY_FAIL = "GET_SUSTAINABILITY_FAIL";

// Get sustainability recommendations
export const getSustainabilityRecommendations = () => dispatch => {
    dispatch({
        type: GET_SUSTAINABILITY_BEGIN
    });
    return API({
        method: "GET",
        url: `/sustainability/recommendations`
    })
        .then(res => {
            dispatch({
                type: GET_SUSTAINABILITY_SUCCESS,
                payload: res
            });
            return res;
        })
        .catch(error => {
            dispatch({
                type: GET_SUSTAINABILITY_FAIL,
                payload: { error }
            });
            return error;
        });
};
