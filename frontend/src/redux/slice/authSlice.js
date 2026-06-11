// createSlice = creates Redux state + actions + reducers together
// State = Stores data  (application's data)
// Action = message/request to change state (Tells Redux what happened)
// Reducer = function that changes state (Actually updates the state)

// createAsyncThunk = handles async work like API requests and loading/error states

import {createSlice , createAsyncThunk} from "@reduxjs/toolkit";
import axios from "axios";

// Retrive user info and token from localstorage if avaliable 
const userFromStorage = localStorage.getItem("userInfo") 
    ? JSON.parse(localStorage.getItem("userInfo"))
    : null;

// check for an existing guest ID in the localStorage or generate a new one 
const initialGuestId= 
    localStorage.getItem("guestId") || `guest_${new Date().getTime()}`;
    localStorage.getItem("guestId" , initialGuestId);

// Initial State
const initialState = {
    user : userFromStorage,
    guestId: initialGuestId,
    loading : false,
    error : null,
};

// Async Thunk for user Login 
// Create an async Redux action called loginUser
export const loginUser = createAsyncThunk("auth/loginUser" , async(userData , {rejectWithValue})=>{
    try {
        // Send email and password to backend login API
        const response = await axios.post(
            `${import.meta.env.VITE_BACKEND_URL}/api/users/login` , 
            userData
        );

        // Save logged-in user details in browser localStorage
        localStorage.setItem("userInfo", JSON.stringify(response.data.user));

        // Save JWT token in localStorage for future authenticated requests
        localStorage.setItem("userToken" , response.data.token);

        // Return user data to Redux state
        return response.data.user;  // Return the user object from the response 

    } catch (error) {
        // If login fails, send error message to Redux
        return rejectWithValue(error.response.data);
    }
});

// Async Thunk for user registration
export const registerUser = createAsyncThunk("auth/registerUser" , async(userData , {rejectWithValue})=>{
    try {
        // Send email and password to backend register API
        const response = await axios.post(
            `${import.meta.env.VITE_BACKEND_URL}/api/users/register` , 
            userData
        );

        // Save logged-in user details in browser localStorage
        localStorage.setItem("userInfo", JSON.stringify(response.data.user));

        // Save JWT token in localStorage for future authenticated requests
        localStorage.setItem("userToken" , response.data.token);

        // Return user data to Redux state
        return response.data.user;  // Return the user object from the response 

    } catch (error) {
        // If register fails, send error message to Redux
        return rejectWithValue(error.response.data);
    }
});

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers :{
        logout: (state)=>{
            state.user = null;
            state.guestId = `guest_${new Date().getTime()}`; // reset guest ID on logout
            localStorage.removeItem("userInfo");
            localStorage.removeItem("userToken");
            localStorage.setItem("guestId" , state.guestId);   // set new guest ID in localStorage 
        },
        generateNewGuestId : (state)=>{
            state.guestId = `guest_${new Date().getTime()}`;
            localStorage.setItem("guestId" , state.guestId);
        }  
    },
    extraReducers: (builder)=>{
        builder
        .addCase(loginUser.pending , (state)=>{
            state.loading= true,
            state.error = null
        })
        .addCase(loginUser.fulfilled , (state , action)=>{
            state.loading= false,
            state.error = action.payload
        })
        .addCase(loginUser.rejected , (state , action)=>{
            state.loading= false,
            state.error = action.payload.message
        })
        .addCase(registerUser.pending , (state)=>{
            state.loading= true,
            state.error = null
        })
        .addCase(registerUser.fulfilled , (state , action)=>{
            state.loading= false,
            state.error = action.payload
        })
        .addCase(registerUser.rejected , (state , action)=>{
            state.loading= false,
            state.error = action.payload.message
        })
    }
});

export const {logout , generateNewGuestId} = authSlice.actions;
export default authSlice.reducer;

//Update the quantity of an item in the cart 
// export const updateCartItemQuantity = createAsyncThunk(
//     "cart/updateCartItemQuantity", async({productId , quantity , guestId , userId , size , color},
//     {rejectWithValue})=>{
//         try {
//             const response = await axios.put(`${import.meta.env.VITE_BACKEND_URL}/api/cart` , {
//                 productId , 
//                 quantity,
//                 guestId,
//                 userId,
//                 size,
//                 color,
//             });

//             return response.data;
//         } catch (error) {
//             return rejectWithValue(error.response.data);
//         }
//     }
// );

// Remove an item from the cart 
// export const removeFromCart = createAsyncThunk(
//     "cart/removeFromCart", async({productId, guestId , userId , size , color},
//     {rejectWithValue})=>{
//         try {
//             const response = await axios({
//                 method: "DELETE", 
//                 url : `${import.meta.env.VITE_BACKEND_URL}/api/cart`, 
//                 data: {productId , guestId, userId, size, color},
//             });

//             return response.data;
            
//         } catch (error) {
//             return rejectWithValue(error.response.data);
//         }
//     }
// );

// Merge gest cart into user cart
// export const mergeCart = createAsyncThunk("cart/mergeCart" , async({guestId , user} , {rejectWithValue})=>{
//     try {
//         const response = await axios.post(
//             `${import.meta.env.VITE_BACKEND_URL}/api/cart/merge` , 
//             {guestId , user},
//             {
//                 headers:{
//                     Authorization: `Bearer ${localStorage.getItem("userToken")}`,
//                 },
//             }
//         );
//         return response.data;
//     } catch (error) {
//         return rejectWithValue(error.response.data);
//     }
// });



// const cartSlice = createSlice({
//     name: "cart",
//     initialState: {
//         cart: loadCartFromStorage(),
//         loading: false,
//         error : null,
//     },
//     reducers:{
//         clearCart:(state)=>{
//             state.cart= {products: []};
//             localStorage.removeItem("cart");
//         }
//     },
//     extraReducers : (builder)=>{
//         builder
//         .addCase(fetchCart.pending, (state)=>{
//             state.loading= true;
//             state.error= null;
//         })
//         .addCase(fetchCart.fulfilled, (state , action)=>{
//             state.loading= false;
//             state.cart= action.payload;
//             saveCartToStorage(action.payload);
//         })
//         .addCase(fetchCart.rejected, (state , action)=>{
//             state.loading= false;
//             state.error= action.error.message || "Failed to fetch cart";
//         })
//         .addCase(addToCart.pending, (state)=>{
//             state.loading= true;
//             state.error= null;
//         })
//         .addCase(addToCart.fulfilled, (state , action)=>{
//             state.loading= false;
//             state.cart= action.payload;
//             saveCartToStorage(action.payload);
//         })
//         .addCase(addToCart.rejected, (state , action)=>{
//             state.loading= false;
//             state.error= action.payload?.message || "Failed to add to cart";
//         })
//         .addCase(updateCartItemQuantity.pending, (state)=>{
//             state.loading= true;
//             state.error= null;
//         })
//         .addCase(updateCartItemQuantity.fulfilled, (state , action)=>{
//             state.loading= false;
//             state.cart= action.payload;
//             saveCartToStorage(action.payload);
//         })
//         .addCase(updateCartItemQuantity.rejected, (state , action)=>{
//             state.loading= false;
//             state.error= action.payload?.message || "Failed to update item quantity";
//         })
//         .addCase(removeFromCart.pending, (state)=>{
//             state.loading= true;
//             state.error= null;
//         })
//         .addCase(removeFromCart.fulfilled, (state , action)=>{
//             state.loading= false;
//             state.cart= action.payload;
//             saveCartToStorage(action.payload);
//         })
//         .addCase(removeFromCart.rejected, (state , action)=>{
//             state.loading= false;
//             state.error= action.payload?.message || "Failed to remove item";
//         })
//         .addCase(mergeCart.pending, (state)=>{
//             state.loading= true;
//             state.error= null;
//         })
//         .addCase(mergeCart.fulfilled, (state , action)=>{
//             state.loading= false;
//             state.cart= action.payload;
//             saveCartToStorage(action.payload);
//         })
//         .addCase(mergeCart.rejected, (state , action)=>{
//             state.loading= false;
//             state.error= action.payload?.message || "Failed to merge cart";
//         })
//     }
// });

// export const  {clearCart} = cartSlice.actions;
// export default cartSlice.reducer;
