/*
 ** Author: Santosh Kumar Dash
 ** Author URL: http://santoshdash.epizy.com/
 ** Github URL: https://github.com/quintuslabs/fashion-cube
 */

import { connect } from "react-redux";
import CommunityFeed from "./CommunityFeed";
import { getPublicOutfits, likeOutfit, createOutfit } from "../../redux/actions/outfitAction";
import { getCartByUserId } from "../../redux/actions/cartAction";

const mapStateToProps = state => ({
    outfits: state.outfit.outfits,
    loading: state.outfit.loading,
    error: state.outfit.error,
    cart: state.cart.cart
});

const mapDispatchToProps = {
    getPublicOutfits,
    likeOutfit,
    createOutfit,
    getCartByUserId
};

export default connect(mapStateToProps, mapDispatchToProps)(CommunityFeed);
