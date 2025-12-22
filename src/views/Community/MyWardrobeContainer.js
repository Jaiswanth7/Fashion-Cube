/*
 ** Author: Santosh Kumar Dash
 ** Author URL: http://santoshdash.epizy.com/
 ** Github URL: https://github.com/quintuslabs/fashion-cube
 */

import { connect } from "react-redux";
import { withRouter } from "react-router-dom";
import MyWardrobe from "./MyWardrobe";
import {
    getUserOutfits,
    createOutfit,
    deleteOutfit,
    likeOutfit
} from "../../redux/actions/outfitAction";
import { getCartByUserId } from "../../redux/actions/cartAction";
import { getSustainabilityRecommendations } from "../../redux/actions/sustainabilityAction";
import { getOutfitSuggestions } from "../../redux/actions/outfitSuggestionsAction";
import { getEvents, getEventSuggestions } from "../../redux/actions/eventAction";

const mapStateToProps = state => ({
    userOutfits: state.outfit.userOutfits,
    loading: state.outfit.loading,
    error: state.outfit.error,
    cart: state.cart.cart,
    sustainability: state.sustainability,
    outfitSuggestions: state.outfitSuggestions,
    events: state.event.events,
    eventSuggestions: state.event.currentSuggestions,
    eventsLoading: state.event.loading
});

const mapDispatchToProps = {
    getUserOutfits,
    createOutfit,
    deleteOutfit,
    likeOutfit,
    getCartByUserId,
    getSustainabilityRecommendations,
    getOutfitSuggestions,
    getEvents,
    getEventSuggestions
};

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(MyWardrobe));
