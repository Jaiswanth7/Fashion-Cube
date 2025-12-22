/*
 ** Author: Santosh Kumar Dash
 ** Author URL: http://santoshdash.epizy.com/
 ** Github URL: https://github.com/quintuslabs/fashion-cube
 */

import { combineReducers } from "redux";
import loginReducer from "./LoginReducer";
import registerReducer from "./RegisterReducer";
import departmentReducer from "./DepartmentReducer";
import productReducer from "./productReducer";
import variantReducer from "./variantsReducer";
import cartReducer from "./cartReducer";
import outfitReducer from "./outfitReducer";
import sustainabilityReducer from "./sustainabilityReducer";
import outfitSuggestionsReducer from "./outfitSuggestionsReducer";
import eventReducer from "./eventReducer";

const rootReducer = combineReducers({
  login: loginReducer,
  register: registerReducer,
  department: departmentReducer,
  product: productReducer,
  variant: variantReducer,
  cart: cartReducer,
  outfit: outfitReducer,
  sustainability: sustainabilityReducer,
  outfitSuggestions: outfitSuggestionsReducer,
  event: eventReducer
});

export default rootReducer;
