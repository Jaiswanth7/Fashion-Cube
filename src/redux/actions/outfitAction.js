/*
 ** Author: Santosh Kumar Dash
 ** Author URL: http://santoshdash.epizy.com/
 ** Github URL: https://github.com/quintuslabs/fashion-cube
 */

import API from "../../axios/API";

// Create a new outfit
export const createOutfit = (outfitData) => dispatch => {
    dispatch({
        type: CREATE_OUTFIT_BEGIN
    });
    return API({
        method: "POST",
        url: `/outfits`,
        data: outfitData
    })
        .then(res => {
            dispatch({
                type: CREATE_OUTFIT_SUCCESS,
                payload: res
            });
            return res;
        })
        .catch(error => {
            dispatch({
                type: CREATE_OUTFIT_FAIL,
                payload: { error }
            });
            return error;
        });
};

// Get public outfits feed
export const getPublicOutfits = (filters = "") => dispatch => {
    dispatch({
        type: GET_OUTFITS_BEGIN
    });
    return API({
        method: "GET",
        url: `/outfits?${filters}`
    })
        .then(res => {
            dispatch({
                type: GET_OUTFITS_SUCCESS,
                payload: res
            });
            return res;
        })
        .catch(error => {
            dispatch({
                type: GET_OUTFITS_FAIL,
                payload: { error }
            });
            return error;
        });
};

// Get outfit by ID
export const getOutfitById = (id) => dispatch => {
    dispatch({
        type: GET_OUTFIT_BEGIN
    });
    return API({
        method: "GET",
        url: `/outfits/${id}`
    })
        .then(res => {
            dispatch({
                type: GET_OUTFIT_SUCCESS,
                payload: res
            });
            return res;
        })
        .catch(error => {
            dispatch({
                type: GET_OUTFIT_FAIL,
                payload: { error }
            });
            return error;
        });
};

// Get user's outfits
export const getUserOutfits = (userId) => dispatch => {
    dispatch({
        type: GET_USER_OUTFITS_BEGIN
    });
    return API({
        method: "GET",
        url: `/users/${userId}/outfits`
    })
        .then(res => {
            dispatch({
                type: GET_USER_OUTFITS_SUCCESS,
                payload: res
            });
            return res;
        })
        .catch(error => {
            dispatch({
                type: GET_USER_OUTFITS_FAIL,
                payload: { error }
            });
            return error;
        });
};

// Update outfit
export const updateOutfit = (id, updates) => dispatch => {
    dispatch({
        type: UPDATE_OUTFIT_BEGIN
    });
    return API({
        method: "PUT",
        url: `/outfits/${id}`,
        data: updates
    })
        .then(res => {
            dispatch({
                type: UPDATE_OUTFIT_SUCCESS,
                payload: res
            });
            return res;
        })
        .catch(error => {
            dispatch({
                type: UPDATE_OUTFIT_FAIL,
                payload: { error }
            });
            return error;
        });
};

// Delete outfit
export const deleteOutfit = (id) => dispatch => {
    dispatch({
        type: DELETE_OUTFIT_BEGIN
    });
    return API({
        method: "DELETE",
        url: `/outfits/${id}`
    })
        .then(res => {
            dispatch({
                type: DELETE_OUTFIT_SUCCESS,
                payload: { id }
            });
            return res;
        })
        .catch(error => {
            dispatch({
                type: DELETE_OUTFIT_FAIL,
                payload: { error }
            });
            return error;
        });
};

// Like outfit
export const likeOutfit = (id) => dispatch => {
    dispatch({
        type: LIKE_OUTFIT_BEGIN
    });
    return API({
        method: "POST",
        url: `/outfits/${id}/like`
    })
        .then(res => {
            dispatch({
                type: LIKE_OUTFIT_SUCCESS,
                payload: { id, likes: res.data.likes }
            });
            return res;
        })
        .catch(error => {
            dispatch({
                type: LIKE_OUTFIT_FAIL,
                payload: { error }
            });
            return error;
        });
};

// Unlike outfit
export const unlikeOutfit = (id) => dispatch => {
    dispatch({
        type: UNLIKE_OUTFIT_BEGIN
    });
    return API({
        method: "DELETE",
        url: `/outfits/${id}/like`
    })
        .then(res => {
            dispatch({
                type: UNLIKE_OUTFIT_SUCCESS,
                payload: { id, likes: res.data.likes }
            });
            return res;
        })
        .catch(error => {
            dispatch({
                type: UNLIKE_OUTFIT_FAIL,
                payload: { error }
            });
            return error;
        });
};

// Add comment
export const addComment = (outfitId, text) => dispatch => {
    dispatch({
        type: ADD_COMMENT_BEGIN
    });
    return API({
        method: "POST",
        url: `/outfits/${outfitId}/comments`,
        data: { text }
    })
        .then(res => {
            dispatch({
                type: ADD_COMMENT_SUCCESS,
                payload: res
            });
            return res;
        })
        .catch(error => {
            dispatch({
                type: ADD_COMMENT_FAIL,
                payload: { error }
            });
            return error;
        });
};

// Get comments
export const getComments = (outfitId) => dispatch => {
    dispatch({
        type: GET_COMMENTS_BEGIN
    });
    return API({
        method: "GET",
        url: `/outfits/${outfitId}/comments`
    })
        .then(res => {
            dispatch({
                type: GET_COMMENTS_SUCCESS,
                payload: res
            });
            return res;
        })
        .catch(error => {
            dispatch({
                type: GET_COMMENTS_FAIL,
                payload: { error }
            });
            return error;
        });
};

// Delete comment
export const deleteComment = (commentId) => dispatch => {
    dispatch({
        type: DELETE_COMMENT_BEGIN
    });
    return API({
        method: "DELETE",
        url: `/comments/${commentId}`
    })
        .then(res => {
            dispatch({
                type: DELETE_COMMENT_SUCCESS,
                payload: { commentId }
            });
            return res;
        })
        .catch(error => {
            dispatch({
                type: DELETE_COMMENT_FAIL,
                payload: { error }
            });
            return error;
        });
};

// Action Types
export const CREATE_OUTFIT_BEGIN = "CREATE_OUTFIT_BEGIN";
export const CREATE_OUTFIT_SUCCESS = "CREATE_OUTFIT_SUCCESS";
export const CREATE_OUTFIT_FAIL = "CREATE_OUTFIT_FAIL";

export const GET_OUTFITS_BEGIN = "GET_OUTFITS_BEGIN";
export const GET_OUTFITS_SUCCESS = "GET_OUTFITS_SUCCESS";
export const GET_OUTFITS_FAIL = "GET_OUTFITS_FAIL";

export const GET_OUTFIT_BEGIN = "GET_OUTFIT_BEGIN";
export const GET_OUTFIT_SUCCESS = "GET_OUTFIT_SUCCESS";
export const GET_OUTFIT_FAIL = "GET_OUTFIT_FAIL";

export const GET_USER_OUTFITS_BEGIN = "GET_USER_OUTFITS_BEGIN";
export const GET_USER_OUTFITS_SUCCESS = "GET_USER_OUTFITS_SUCCESS";
export const GET_USER_OUTFITS_FAIL = "GET_USER_OUTFITS_FAIL";

export const UPDATE_OUTFIT_BEGIN = "UPDATE_OUTFIT_BEGIN";
export const UPDATE_OUTFIT_SUCCESS = "UPDATE_OUTFIT_SUCCESS";
export const UPDATE_OUTFIT_FAIL = "UPDATE_OUTFIT_FAIL";

export const DELETE_OUTFIT_BEGIN = "DELETE_OUTFIT_BEGIN";
export const DELETE_OUTFIT_SUCCESS = "DELETE_OUTFIT_SUCCESS";
export const DELETE_OUTFIT_FAIL = "DELETE_OUTFIT_FAIL";

export const LIKE_OUTFIT_BEGIN = "LIKE_OUTFIT_BEGIN";
export const LIKE_OUTFIT_SUCCESS = "LIKE_OUTFIT_SUCCESS";
export const LIKE_OUTFIT_FAIL = "LIKE_OUTFIT_FAIL";

export const UNLIKE_OUTFIT_BEGIN = "UNLIKE_OUTFIT_BEGIN";
export const UNLIKE_OUTFIT_SUCCESS = "UNLIKE_OUTFIT_SUCCESS";
export const UNLIKE_OUTFIT_FAIL = "UNLIKE_OUTFIT_FAIL";

export const ADD_COMMENT_BEGIN = "ADD_COMMENT_BEGIN";
export const ADD_COMMENT_SUCCESS = "ADD_COMMENT_SUCCESS";
export const ADD_COMMENT_FAIL = "ADD_COMMENT_FAIL";

export const GET_COMMENTS_BEGIN = "GET_COMMENTS_BEGIN";
export const GET_COMMENTS_SUCCESS = "GET_COMMENTS_SUCCESS";
export const GET_COMMENTS_FAIL = "GET_COMMENTS_FAIL";

export const DELETE_COMMENT_BEGIN = "DELETE_COMMENT_BEGIN";
export const DELETE_COMMENT_SUCCESS = "DELETE_COMMENT_SUCCESS";
export const DELETE_COMMENT_FAIL = "DELETE_COMMENT_FAIL";
