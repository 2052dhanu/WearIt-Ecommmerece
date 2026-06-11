// this(configureStore) help in setup of redux store , to manage state in our site 
import {configureStore} from "@reduxjs/toolkit";
import authReducer from "./slice/authSlice";

// use config to create redux store
const store = configureStore({
    // conatins diff function of each functionality each 
    reducer: {
        auth : authReducer,
    },
});

export default store;