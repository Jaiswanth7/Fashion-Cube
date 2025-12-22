
import React, { Component } from "react";
import LoginRegister from "../../components/LoginRegisterModal";
import Auth from "../../modules/Auth";
import "./OutfitDetail.css";

class OutfitDetail extends Component {
    constructor(props) {
        super(props);
        this.state = {
            modalShow: false,
            login: true,
            commentText: "",
            isLiked: false,
            isAdmin: false,
            currentUserId: null
        };
    }

    componentDidMount() {
        const outfitId = this.props.match.params.id;
        this.props.getOutfitById(outfitId);
        this.props.getComments(outfitId);
        this.checkAuthStatus();
    }

    checkAuthStatus = () => {
        const user = Auth.getUserDetails();
        if (user) {
            this.setState({
                isAdmin: user.admin === 'true',
                currentUserId: user.user_id
            });
        }
    }

    showHideModal = () => {
        this.setState({ modalShow: false });
    };

    loginClicked = () => {
        this.setState({ modalShow: true, login: true });
    };

    registerClicked = () => {
        this.setState({ modalShow: true, login: false });
    };

    handleLike = () => {
        if (
            Auth.getUserDetails() !== undefined &&
            Auth.getUserDetails() !== null &&
            Auth.getToken() !== undefined
        ) {
            const outfitId = this.props.match.params.id;
            if (this.state.isLiked) {
                this.props.unlikeOutfit(outfitId);
                this.setState({ isLiked: false });
            } else {
                this.props.likeOutfit(outfitId);
                this.setState({ isLiked: true });
            }
        } else {
            this.setState({ modalShow: true });
        }
    };

    handleCommentSubmit = (e) => {
        e.preventDefault();
        if (
            Auth.getUserDetails() !== undefined &&
            Auth.getUserDetails() !== null &&
            Auth.getToken() !== undefined
        ) {
            const outfitId = this.props.match.params.id;
            if (this.state.commentText.trim()) {
                this.props.addComment(outfitId, this.state.commentText);
                this.setState({ commentText: "" });
            }
        } else {
            this.setState({ modalShow: true });
        }
    };

    handleDeleteComment = (commentId) => {
        if (window.confirm("Are you sure you want to delete this comment?")) {
            this.props.deleteComment(commentId);
        }
    }

    handleProductClick = (productId) => {
        this.props.history.push(`/fashion-cube/single-product/${productId}`);
    };

    render() {
        const { outfit, comments, loading } = this.props;
        const { commentText, isLiked, isAdmin, currentUserId } = this.state;

        if (loading || !outfit) {
            return (
                <div className="loading-container">
                    <div className="spinner"></div>
                    <p>Loading outfit...</p>
                </div>
            );
        }

        return (
            <div className="outfit-detail-container">
                <div className="container">
                    <div className="outfit-detail-content">
                        <div className="row">
                            <div className="col-lg-7">
                                <div className="outfit-detail-image">
                                    <img src={outfit.imagePath} alt={outfit.title} />
                                </div>
                            </div>

                            <div className="col-lg-5">
                                <div className="outfit-detail-info">
                                    <h1 className="outfit-detail-title">{outfit.title}</h1>
                                    <p className="outfit-detail-creator">
                                        by <strong>{outfit.userId?.fullname || "Anonymous"}</strong>
                                    </p>

                                    {outfit.description && (
                                        <p className="outfit-detail-description">{outfit.description}</p>
                                    )}

                                    <div className="outfit-detail-stats">
                                        <button
                                            className={`outfit-detail-like-btn ${isLiked ? "liked" : ""}`}
                                            onClick={this.handleLike}
                                        >
                                            <i className={isLiked ? "fas fa-heart" : "far fa-heart"}></i>
                                            <span>{outfit.likes || 0} Likes</span>
                                        </button>
                                    </div>

                                    <div className="outfit-products-section">
                                        <h3>Products in this outfit</h3>
                                        <div className="outfit-products-list">
                                            {outfit.products && outfit.products.map((product) => (
                                                <div
                                                    key={product._id}
                                                    className="outfit-product-item"
                                                    onClick={() => this.handleProductClick(product._id)}
                                                >
                                                    <img src={product.imagePath} alt={product.title} />
                                                    <div className="outfit-product-info">
                                                        <h4>{product.title}</h4>
                                                        <p className="outfit-product-price">₹ {product.price}</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="outfit-comments-section">
                            <h3>Comments ({comments?.length || 0})</h3>

                            <form className="comment-form" onSubmit={this.handleCommentSubmit}>
                                <textarea
                                    className="comment-input"
                                    placeholder="Add a comment..."
                                    value={commentText}
                                    onChange={(e) => this.setState({ commentText: e.target.value })}
                                    rows="3"
                                />
                                <button type="submit" className="comment-submit-btn">
                                    Post Comment
                                </button>
                            </form>

                            <div className="comments-list">
                                {comments && comments.length > 0 ? (
                                    comments.map((comment) => (
                                        <div key={comment._id} className="comment-item">
                                            <div className="comment-header">
                                                <strong>{comment.userId?.fullname || "Anonymous"}</strong>
                                                <span className="comment-date">
                                                    {new Date(comment.createdAt).toLocaleDateString()}
                                                </span>
                                                {(isAdmin || currentUserId === comment.userId?._id) && (
                                                    <button
                                                        className="btn btn-danger btn-sm ml-2"
                                                        style={{ padding: '2px 6px', fontSize: '10px' }}
                                                        onClick={() => this.handleDeleteComment(comment._id)}
                                                    >
                                                        Delete
                                                    </button>
                                                )}
                                            </div>
                                            <p className="comment-text">{comment.text}</p>
                                        </div>
                                    ))
                                ) : (
                                    <p className="no-comments">No comments yet. Be the first to comment!</p>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                <LoginRegister
                    show={this.state.modalShow}
                    login={this.state.login}
                    registerClicked={() => this.registerClicked()}
                    loginClicked={() => this.loginClicked()}
                    onHide={() => this.showHideModal()}
                />
            </div>
        );
    }
}

export default OutfitDetail;
