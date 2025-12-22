/*
 ** Author: Santosh Kumar Dash
 ** Author URL: http://santoshdash.epizy.com/
 ** Github URL: https://github.com/quintuslabs/fashion-cube
 */

import { connect } from "react-redux";
import NavBar from "./NavBar";
import { getCartByUserId, removeFromCart } from "../../redux/actions/cartAction";
import { getDepartments } from "../../redux/actions/DepartmentAction";

const mapStoreToProps = state => ({
  departments: state.department.departments,
  cart: state.cart.cart
});

const mapDispatchToProps = dispatch => ({
  getDepartments: dispatch(getDepartments()),
  getCartByUserId: () => dispatch(getCartByUserId()),
  removeFromCart: (productId) => dispatch(removeFromCart(productId))
});

export default connect(mapStoreToProps, mapDispatchToProps)(NavBar);
