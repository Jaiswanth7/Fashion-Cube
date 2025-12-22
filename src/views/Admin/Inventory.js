
import React, { Component } from 'react';
import API from '../../axios/API';
import Auth from '../../modules/Auth';

class Inventory extends Component {
    constructor(props) {
        super(props);
        this.state = {
            products: [],
            categories: [],
            departments: [],
            loading: true,
            error: null,
            showForm: false,
            editingProduct: null,
            formData: {
                title: '',
                price: '',
                quantity: '',
                description: '',
                category: '',
                department: '',
                imagePath: ''
            }
        };
    }

    componentDidMount() {
        const user = Auth.getUserDetails();
        if (!user || user.admin !== 'true') {
            this.props.history.push('/fashion-cube');
            return;
        }
        this.fetchData();
    }

    fetchData = () => {
        Promise.all([
            API({ method: 'get', url: '/products' }),
            API({ method: 'get', url: '/categories' }),
            API({ method: 'get', url: '/departments' })
        ]).then(([productsRes, categoriesRes, departmentsRes]) => {
            this.setState({
                products: productsRes.data.products || [],
                categories: categoriesRes.data.categories || [],
                departments: departmentsRes.data.departments || [],
                loading: false
            });
        }).catch(err => {
            this.setState({ loading: false, error: 'Failed to load data' });
        });
    }

    fetchProducts = () => {
        API({
            method: 'get',
            url: '/products'
        }).then(res => {
            this.setState({ products: res.data.products || [] });
        }).catch(err => {
            console.error("Failed to refresh products");
        });
    }

    handleDelete = (id) => {
        if (!window.confirm("Are you sure?")) return;
        API({
            method: 'delete',
            url: `/products/${id}`
        }).then(() => {
            this.fetchProducts();
        }).catch(err => {
            alert("Failed to delete product");
        });
    }

    handleEdit = (product) => {
        window.scrollTo(0, 0);
        this.setState({
            showForm: true,
            editingProduct: product,
            formData: {
                title: product.title,
                price: product.price,
                quantity: product.quantity,
                description: product.description,
                category: product.category,
                department: product.department,
                imagePath: product.imagePath
            }
        });
    }

    handleAddNew = () => {
        this.setState({
            showForm: true,
            editingProduct: null,
            formData: {
                title: '',
                price: '',
                quantity: '',
                description: '',
                category: this.state.categories.length > 0 ? this.state.categories[0].categoryName : '',
                department: this.state.departments.length > 0 ? this.state.departments[0].departmentName : '',
                imagePath: ''
            }
        });
    }

    handleChange = (e) => {
        this.setState({
            formData: {
                ...this.state.formData,
                [e.target.name]: e.target.value
            }
        });
    }

    handleSubmit = (e) => {
        e.preventDefault();
        const { editingProduct, formData } = this.state;

        // validate
        if (!formData.title || !formData.price || !formData.quantity || !formData.description || !formData.category || !formData.department || !formData.imagePath) {
            alert("Please fill all fields");
            return;
        }

        if (editingProduct) {
            API({
                method: 'put',
                url: `/products/${editingProduct._id}`,
                data: formData
            }).then(() => {
                this.setState({ showForm: false });
                this.fetchProducts();
            }).catch(err => alert("Failed to update"));
        } else {
            API({
                method: 'post',
                url: '/products',
                data: formData
            }).then(() => {
                this.setState({ showForm: false });
                this.fetchProducts();
            }).catch(err => alert("Failed to create"));
        }
    }

    render() {
        const { products, categories, departments, loading, showForm, formData, editingProduct } = this.state;

        if (loading) return <div className="container mt-5">Loading...</div>;

        return (
            <div className="container mt-5">
                <h2>Inventory Management</h2>

                {!showForm && (
                    <button className="btn btn-primary mb-3" onClick={this.handleAddNew}>Add New Product</button>
                )}

                {showForm && (
                    <div className="card mb-3">
                        <div className="card-header">{editingProduct ? 'Edit Product' : 'Add Product'}</div>
                        <div className="card-body">
                            <form onSubmit={this.handleSubmit}>
                                <div className="form-group">
                                    <label>Title</label>
                                    <input className="form-control" name="title" value={formData.title} onChange={this.handleChange} required />
                                </div>
                                <div className="form-group">
                                    <label>Price</label>
                                    <input type="number" className="form-control" name="price" value={formData.price} onChange={this.handleChange} required />
                                </div>
                                <div className="form-group">
                                    <label>Quantity</label>
                                    <input type="number" className="form-control" name="quantity" value={formData.quantity} onChange={this.handleChange} required />
                                </div>
                                <div className="form-group">
                                    <label>Category</label>
                                    <select className="form-control" name="category" value={formData.category} onChange={this.handleChange} required>
                                        <option value="">Select Category</option>
                                        {categories.map(c => (
                                            <option key={c._id} value={c.categoryName}>{c.categoryName}</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label>Department</label>
                                    <select className="form-control" name="department" value={formData.department} onChange={this.handleChange} required>
                                        <option value="">Select Department</option>
                                        {departments.map(d => (
                                            <option key={d._id} value={d.departmentName}>{d.departmentName}</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label>Image Path</label>
                                    <input className="form-control" name="imagePath" value={formData.imagePath} onChange={this.handleChange} />
                                </div>
                                <div className="form-group">
                                    <label>Description</label>
                                    <textarea className="form-control" name="description" value={formData.description} onChange={this.handleChange} />
                                </div>
                                <button type="submit" className="btn btn-success mr-2">Save</button>
                                <button type="button" className="btn btn-secondary" onClick={() => this.setState({ showForm: false })}>Cancel</button>
                            </form>
                        </div>
                    </div>
                )}

                <table className="table table-bordered">
                    <thead>
                        <tr>
                            <th>Title</th>
                            <th>Price</th>
                            <th>Quantity</th>
                            <th>Category</th>
                            <th>Department</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map(p => (
                            <tr key={p._id}>
                                <td>{p.title}</td>
                                <td>{p.price}</td>
                                <td>{p.quantity}</td>
                                <td>{p.category}</td>
                                <td>{p.department}</td>
                                <td>
                                    <button className="btn btn-info btn-sm mr-2" onClick={() => this.handleEdit(p)}>Edit</button>
                                    <button className="btn btn-danger btn-sm" onClick={() => this.handleDelete(p._id)}>Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        );
    }
}

export default Inventory;
