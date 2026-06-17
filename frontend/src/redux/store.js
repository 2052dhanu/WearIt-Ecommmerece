// this(configureStore) help in setup of redux store , to manage state in our site 
import {configureStore} from "@reduxjs/toolkit";
import authReducer from "./slice/authSlice";
import productReducer from "./slice/productsSlice";
import cartReducer from "./slice/cartSlice";
import checkoutReducer from "./slice/checkoutSlice";
import orderReducer from "./slice/orderSlice";
import adminReducer from "./slice/adminSlice";
import adminProductReducer from "./slice/adminProductSlice";
import adminOrdersReducer from "./slice/adminOrderSlice";

// use config to create redux store
const store = configureStore({
    // conatins diff function of each functionality each 
    reducer: {
        auth : authReducer,
        products: productReducer,
        cart: cartReducer,
        checkout: checkoutReducer,
        orders: orderReducer,
        admin: adminReducer,
        adminProducts : adminProductReducer,
        adminOrders: adminOrdersReducer,
    },
});

export default store;