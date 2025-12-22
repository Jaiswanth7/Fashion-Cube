/*
 ** Author: Santosh Kumar Dash
 ** Author URL: http://santoshdash.epizy.com/
 ** Github URL: https://github.com/quintuslabs/fashion-cube
 */

// Route Views
import React, { Component } from "react";
import { Redirect } from "react-router-dom";

// Layout Types
import BaseLayout from "../layouts/BaseLayout";

import CartContainer from "../views/Cart/CartContainer";
import MyWardrobeContainer from "../views/Community/MyWardrobeContainer";
import Calendar from "../views/Calendar/Calendar";
import Inventory from "../views/Admin/Inventory";

var PrivateRoutes = [
  {
    path: "/fashion-cube/cart",
    layout: BaseLayout,
    component: CartContainer,
  },
  {
    path: "/fashion-cube/my-wardrobe",
    layout: BaseLayout,
    component: MyWardrobeContainer,
  },
  {
    path: "/fashion-cube/calendar",
    layout: BaseLayout,
    component: Calendar,
  },
  {
    path: "/fashion-cube/admin/inventory",
    layout: BaseLayout,
    component: Inventory,
  },
];

export default PrivateRoutes;
