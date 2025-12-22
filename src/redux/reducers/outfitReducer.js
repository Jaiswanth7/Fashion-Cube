/*
 ** Author: Santosh Kumar Dash
 ** Author URL: http://santoshdash.epizy.com/
 ** Github URL: https://github.com/quintuslabs/fashion-cube
 */

import {
    CREATE_OUTFIT_BEGIN,
    CREATE_OUTFIT_SUCCESS,
    CREATE_OUTFIT_FAIL,
    GET_OUTFITS_BEGIN,
    GET_OUTFITS_SUCCESS,
    GET_OUTFITS_FAIL,
    GET_OUTFIT_BEGIN,
    GET_OUTFIT_SUCCESS,
    GET_OUTFIT_FAIL,
    GET_USER_OUTFITS_BEGIN,
    GET_USER_OUTFITS_SUCCESS,
    GET_USER_OUTFITS_FAIL,
    UPDATE_OUTFIT_BEGIN,
    UPDATE_OUTFIT_SUCCESS,
    UPDATE_OUTFIT_FAIL,
    DELETE_OUTFIT_BEGIN,
    DELETE_OUTFIT_SUCCESS,
    DELETE_OUTFIT_FAIL,
    LIKE_OUTFIT_BEGIN,
    LIKE_OUTFIT_SUCCESS,
    LIKE_OUTFIT_FAIL,
    UNLIKE_OUTFIT_BEGIN,
    UNLIKE_OUTFIT_SUCCESS,
    UNLIKE_OUTFIT_FAIL,
    ADD_COMMENT_BEGIN,
    ADD_COMMENT_SUCCESS,
    ADD_COMMENT_FAIL,
    GET_COMMENTS_BEGIN,
    GET_COMMENTS_SUCCESS,
    GET_COMMENTS_FAIL,
    DELETE_COMMENT_BEGIN,
    DELETE_COMMENT_SUCCESS,
    DELETE_COMMENT_FAIL
} from "../actions/outfitAction";

const initialState = {
    outfits: [],
    currentOutfit: null,
    userOutfits: [],
    comments: [],
    loading: false,
    error: null
};

const outfitReducer = (state = initialState, action) => {
    switch (action.type) {
        // Create Outfit
        case CREATE_OUTFIT_BEGIN:
            return {
                ...state,
                loading: true,
                error: null
            };
        case CREATE_OUTFIT_SUCCESS:
            return {
                ...state,
                loading: false,
                outfits: [action.payload.data.outfit, ...state.outfits],
                userOutfits: [action.payload.data.outfit, ...state.userOutfits]
            };
        case CREATE_OUTFIT_FAIL:
            return {
                ...state,
                loading: false,
                error: action.payload.error
            };

        // Get Outfits
        case GET_OUTFITS_BEGIN:
            return {
                ...state,
                loading: true,
                error: null
            };
        case GET_OUTFITS_SUCCESS:
            return {
                ...state,
                loading: false,
                outfits: action.payload.data.outfits
            };
        case GET_OUTFITS_FAIL:
            return {
                ...state,
                loading: false,
                error: action.payload.error
            };

        // Get Single Outfit
        case GET_OUTFIT_BEGIN:
            return {
                ...state,
                loading: true,
                error: null
            };
        case GET_OUTFIT_SUCCESS:
            return {
                ...state,
                loading: false,
                currentOutfit: action.payload.data.outfit
            };
        case GET_OUTFIT_FAIL:
            return {
                ...state,
                loading: false,
                error: action.payload.error
            };

        // Get User Outfits
        case GET_USER_OUTFITS_BEGIN:
            return {
                ...state,
                loading: true,
                error: null
            };
        case GET_USER_OUTFITS_SUCCESS:
            return {
                ...state,
                loading: false,
                userOutfits: action.payload.data.outfits
            };
        case GET_USER_OUTFITS_FAIL:
            return {
                ...state,
                loading: false,
                error: action.payload.error
            };

        // Update Outfit
        case UPDATE_OUTFIT_BEGIN:
            return {
                ...state,
                loading: true,
                error: null
            };
        case UPDATE_OUTFIT_SUCCESS:
            return {
                ...state,
                loading: false,
                outfits: state.outfits.map(outfit =>
                    outfit._id === action.payload.data.outfit._id
                        ? action.payload.data.outfit
                        : outfit
                ),
                userOutfits: state.userOutfits.map(outfit =>
                    outfit._id === action.payload.data.outfit._id
                        ? action.payload.data.outfit
                        : outfit
                ),
                currentOutfit: action.payload.data.outfit
            };
        case UPDATE_OUTFIT_FAIL:
            return {
                ...state,
                loading: false,
                error: action.payload.error
            };

        // Delete Outfit
        case DELETE_OUTFIT_BEGIN:
            return {
                ...state,
                loading: true,
                error: null
            };
        case DELETE_OUTFIT_SUCCESS:
            return {
                ...state,
                loading: false,
                outfits: state.outfits.filter(outfit => outfit._id !== action.payload.id),
                userOutfits: state.userOutfits.filter(outfit => outfit._id !== action.payload.id)
            };
        case DELETE_OUTFIT_FAIL:
            return {
                ...state,
                loading: false,
                error: action.payload.error
            };

        // Like Outfit
        case LIKE_OUTFIT_BEGIN:
            return {
                ...state,
                error: null
            };
        case LIKE_OUTFIT_SUCCESS:
            return {
                ...state,
                outfits: state.outfits.map(outfit =>
                    outfit._id === action.payload.id
                        ? { ...outfit, likes: action.payload.likes }
                        : outfit
                ),
                currentOutfit: state.currentOutfit && state.currentOutfit._id === action.payload.id
                    ? { ...state.currentOutfit, likes: action.payload.likes }
                    : state.currentOutfit
            };
        case LIKE_OUTFIT_FAIL:
            return {
                ...state,
                error: action.payload.error
            };

        // Unlike Outfit
        case UNLIKE_OUTFIT_BEGIN:
            return {
                ...state,
                error: null
            };
        case UNLIKE_OUTFIT_SUCCESS:
            return {
                ...state,
                outfits: state.outfits.map(outfit =>
                    outfit._id === action.payload.id
                        ? { ...outfit, likes: action.payload.likes }
                        : outfit
                ),
                currentOutfit: state.currentOutfit && state.currentOutfit._id === action.payload.id
                    ? { ...state.currentOutfit, likes: action.payload.likes }
                    : state.currentOutfit
            };
        case UNLIKE_OUTFIT_FAIL:
            return {
                ...state,
                error: action.payload.error
            };

        // Add Comment
        case ADD_COMMENT_BEGIN:
            return {
                ...state,
                loading: true,
                error: null
            };
        case ADD_COMMENT_SUCCESS:
            return {
                ...state,
                loading: false,
                comments: [action.payload.data.comment, ...state.comments]
            };
        case ADD_COMMENT_FAIL:
            return {
                ...state,
                loading: false,
                error: action.payload.error
            };

        // Get Comments
        case GET_COMMENTS_BEGIN:
            return {
                ...state,
                loading: true,
                error: null
            };
        case GET_COMMENTS_SUCCESS:
            return {
                ...state,
                loading: false,
                comments: action.payload.data.comments
            };
        case GET_COMMENTS_FAIL:
            return {
                ...state,
                loading: false,
                error: action.payload.error
            };

        // Delete Comment
        case DELETE_COMMENT_BEGIN:
            return {
                ...state,
                loading: true,
                error: null
            };
        case DELETE_COMMENT_SUCCESS:
            return {
                ...state,
                loading: false,
                comments: state.comments.filter(comment => comment._id !== action.payload.commentId)
            };
        case DELETE_COMMENT_FAIL:
            return {
                ...state,
                loading: false,
                error: action.payload.error
            };

        default:
            return state;
    }
};

export default outfitReducer;
