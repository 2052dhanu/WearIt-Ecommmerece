import {createSlice , createAsyncThunk} from "@reduxjs/toolkit";
import axios from "axios";

// fetch all users (admin only) 
export const fetchUsers = createAsyncThunk("admin/fetchUsers" , async()=>{
    const response = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/admin/users` , 
        {
            header:{
                Authorization: `Bearer ${localStorage.getItem("userToken")}` ,
            }
        }
    )
    return response.data;
});

// Add the create user action 
export const addUsers = createAsyncThunk("admin/addUsers" , async(userData , 
    {rejectWithValue})=>{
    try {
        const response = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/admin/users` , 
            userData,
            {
                header:{
                    Authorization: `Bearer ${localStorage.getItem("userToken")}` ,
                }
            }
        );
        return response.data;
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
});

// Update user info
export const updatedUser = createAsyncThunk("admin/updatedUser" , async({id , name , email , role})=>{
    const response = await axios.put(`${import.meta.env.VITE_BACKEND_URL}/api/admin/users/${id}` ,
        {name , email , role} ,
        {
            headers:{
                Authorization: `Bearer ${localStorage.getItem("userToken")}`,
            }
        }
    );
    return response.data.user;
})

// delete a user
export const deleteUser = createAsyncThunk("admin/deleteUser" , async(id)=>{
    await axios.delete(`${import.meta.env.VITE_BACKEND_URL}/api/admin/users/${id}`,
        {
            headers:{
                Authorization: `Bearer ${localStorage.getItem("userToken")}`,
            }
        }
    );
    return id;
});

const adminSlice = createSlice({
    name: "admin",
    initialState:{
        users:[],
        loading : false,
        error: null,
    },
    reducers:{},
    extraReducers: (builder)=>{
        builder
        .addCase(fetchUsers.pending , (state)=>{
            state.loading=true
        })
        .addCase(fetchUsers.fulfilled , (state , action)=>{
            state.loading=false,
            state.users = action.payload
        })
        .addCase(fetchUsers.rejected , (state , action)=>{
            state.loading=false,
            state.error = action.error.message
        })
        // .addCase(updatedUser.pending , (state)=>{
        //     state.loading=true
        // })
        .addCase(updatedUser.fulfilled , (state, action)=>{
            const updatedUser = action.payload;

            const userIndex = state.users.findIndex(
                (user)=> user._id===updatedUser._id
            );
            
            if(userIndex !== -1){
                state.users[userIndex]=updatedUser;
            }
        })
        .addCase(deleteUser.fulfilled , (state, action)=>{
            state.users= state.users.filter((user)=> user._id!==action.payload);
        })
        .addCase(addUsers.pending , (state)=>{
            state.loading= true,
            state.error= null
        })
        .addCase(addUsers.fulfilled , (state , action)=>{
            state.loading= false,
            state.users.push(action.payload.user); // add a new user to the state
        })
        .addCase(addUsers.rejected , (state , action)=>{
            state.loading= false,
            state.error= action.payload.message
        })
    }
});

export default adminSlice.reducer;