/*
 ** Author: Santosh Kumar Dash
 ** Author URL: http://santoshdash.epizy.com/
 ** Github URL: https://github.com/quintuslabs/fashion-cube
 */

import React, { Component } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import PropTypes from "prop-types";
import "./ShareOutfitModal.css";

class ShareOutfitModal extends Component {
    constructor(props) {
        super(props);
        this.state = {
            title: "",
            description: "",
            selectedProducts: [],
            isPublic: true,
            errors: {}
        };
    }

    handleProductToggle = (product) => {
        const { selectedProducts } = this.state;
        const index = selectedProducts.findIndex(p => p._id === product._id);

        if (index > -1) {
            selectedProducts.splice(index, 1);
        } else {
            selectedProducts.push(product);
        }

        this.setState({ selectedProducts: [...selectedProducts] });
    };

    handleSubmit = (e) => {
        e.preventDefault();
        const { title, description, selectedProducts, isPublic } = this.state;

        // Validation
        const errors = {};
        if (!title.trim()) {
            errors.title = "Title is required";
        }
        if (selectedProducts.length === 0) {
            errors.products = "Please select at least one product";
        }

        if (Object.keys(errors).length > 0) {
            this.setState({ errors });
            return;
        }

        const outfitData = {
            title: title.trim(),
            description: description.trim(),
            products: selectedProducts.map(p => p._id),
            imagePath: selectedProducts[0]?.imagePath || "",
            isPublic
        };

        this.props.onSubmit(outfitData);
        this.handleClose();
    };

    handleClose = () => {
        this.setState({
            title: "",
            description: "",
            selectedProducts: [],
            isPublic: true,
            errors: {}
        });
        this.props.onHide();
    };

    render() {
        const { show, cartProducts, modalTitle, submitButtonText } = this.props;
        const { title, description, selectedProducts, isPublic, errors } = this.state;

        return (
            <Modal show={show} onHide={this.handleClose} size="lg" centered>
                <Modal.Header closeButton>
                    <Modal.Title>{modalTitle || "Share Your Outfit"}</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form onSubmit={this.handleSubmit}>
                        <Form.Group className="mb-3">
                            <Form.Label>Outfit Title *</Form.Label>
                            <Form.Control
                                type="text"
                                placeholder="e.g., Summer Casual Look"
                                value={title}
                                onChange={(e) => this.setState({ title: e.target.value })}
                                isInvalid={!!errors.title}
                            />
                            <Form.Control.Feedback type="invalid">
                                {errors.title}
                            </Form.Control.Feedback>
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label>Description</Form.Label>
                            <Form.Control
                                as="textarea"
                                rows={3}
                                placeholder="Describe your outfit style..."
                                value={description}
                                onChange={(e) => this.setState({ description: e.target.value })}
                            />
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label>Select Products *</Form.Label>
                            {errors.products && (
                                <div className="text-danger mb-2">{errors.products}</div>
                            )}
                            <div className="products-selection">
                                {cartProducts && cartProducts.length > 0 ? (
                                    cartProducts.map((product) => (
                                        <div
                                            key={product._id}
                                            className={`product-select-item ${selectedProducts.find(p => p._id === product._id) ? "selected" : ""
                                                }`}
                                            onClick={() => this.handleProductToggle(product)}
                                        >
                                            <img src={product.imagePath} alt={product.title} />
                                            <div className="product-select-info">
                                                <h5>{product.title}</h5>
                                                <p>₹ {product.price}</p>
                                            </div>
                                            <div className="product-select-checkbox">
                                                {selectedProducts.find(p => p._id === product._id) && (
                                                    <i className="fas fa-check"></i>
                                                )}
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <p className="no-products-message">
                                        No products available. Add items to your cart first!
                                    </p>
                                )}
                            </div>
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Check
                                type="checkbox"
                                label="Make this outfit public"
                                checked={isPublic}
                                onChange={(e) => this.setState({ isPublic: e.target.checked })}
                            />
                        </Form.Group>
                    </Form>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={this.handleClose}>
                        Cancel
                    </Button>
                    <Button variant="primary" onClick={this.handleSubmit}>
                        {submitButtonText || "Share Outfit"}
                    </Button>
                </Modal.Footer>
            </Modal>
        );
    }
}

ShareOutfitModal.propTypes = {
    show: PropTypes.bool.isRequired,
    onHide: PropTypes.func.isRequired,
    onSubmit: PropTypes.func.isRequired,
    cartProducts: PropTypes.array,
    modalTitle: PropTypes.string,
    submitButtonText: PropTypes.string
};

export default ShareOutfitModal;
