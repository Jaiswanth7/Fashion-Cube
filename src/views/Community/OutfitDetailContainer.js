/*
 ** Author: Santosh Kumar Dash
 ** Author URL: http://santoshdash.epizy.com/
 ** Github URL: https://github.com/quintuslabs/fashion-cube
 */

import { connect } from "react-redux";
import OutfitDetail from "./OutfitDetail";
import {
    getOutfitById,
    likeOutfit,
    unlikeOutfit,
    addComment,
    getComments,
    deleteComment
} from "../../redux/actions/outfitAction";

const mapStateToProps = state => ({
    outfit: state.outfit.currentOutfit,
    comments: state.outfit.comments,
    loading: state.outfit.loading,
    error: state.outfit.error
});

const mapDispatchToProps = {
    getOutfitById,
    likeOutfit,
    unlikeOutfit,
    addComment,
    getComments,
    deleteComment
};

export default connect(mapStateToProps, mapDispatchToProps)(OutfitDetail);
