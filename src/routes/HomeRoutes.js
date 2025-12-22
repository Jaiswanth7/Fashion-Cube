/*
 ** Author: Santosh Kumar Dash
 ** Author URL: http://santoshdash.epizy.com/
 ** Github URL: https://github.com/quintuslabs/fashion-cube
 */

import React, { Component } from "react";
import { Redirect } from "react-router-dom";

// Layout Types
import BaseLayout from "../layouts/BaseLayout";

// Route Views
import Home from "../views/Home/HomeContainer";
import SingleProductContainer from "../views/Product/SingleProductContainer";
import CategoryContainer from "../views/Category/CategoryContainer";
import CommunityFeedContainer from "../views/Community/CommunityFeedContainer";
import OutfitDetailContainer from "../views/Community/OutfitDetailContainer";

var routes = [
  {
    path: "/fashion-cube",
    exact: true,
    layout: BaseLayout,
    component: Home,
  },

  {
    path: "/home",
    layout: BaseLayout,
    component: () => <Redirect to="/fashion-cube" />,
  },
  {
    path: "/fashion-cube/single-product/:id",
    layout: BaseLayout,
    component: SingleProductContainer,
  },
  {
    path: "/fashion-cube/shops/:category",
    layout: BaseLayout,
    component: CategoryContainer,
  },
  {
    path: "/fashion-cube/community",
    exact: true,
    layout: BaseLayout,
    component: CommunityFeedContainer,
  },
  {
    path: "/fashion-cube/community/outfit/:id",
    layout: BaseLayout,
    component: OutfitDetailContainer,
  },
];

export default routes;
