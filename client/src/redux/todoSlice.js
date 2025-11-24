import {createAsyncThunk,createSlice} from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL="http://localhost:8080/api/todos/";

export const fetchTodos=createAsyncThunk("/todos/fetch",async()=>{
    const res=await axios.get(API_URL);
    return res.data;
});

export const addTodo=createAsyncThunk("/todos/add",async(todo)=>{
    const res=await axios.post(API_URL,todo);
    return res.data;
});

export const updateTodo=createAsyncThunk("/todos/update",async({id,data})=>{
    const res=await axios.put(`${API_URL}${id}`,data);
    return res.data;
});

export const deleteTodo=createAsyncThunk("/todos/delete",async({id})=>{
    const res=await axios.delete(`${API_URL}${id}`);
    return id;
});

const todoSlice=createSlice({
    name:"todos",
    initialState:{items:[]},
    reducers:{},
    extraReducers:(builder)=>{
        builder
        .addCase(fetchTodos.fulfilled,(state,action)=>{
            state.items=action.payload;
        })
        .addCase(addTodo.fulfilled,(state,action)=>{
            state.items.push(action.payload);
        })
        .addCase(updateTodo.fulfilled,(state,action)=>{
            const index=state.items.findIndex(t=>t._id===action.payload._id);
            state.items[index]=action.payload;
        })
        .addCase(deleteTodo.fulfilled,(state,action)=>{
            state.items=state.items.filter(t => t._id !== action.payload);
        });
    },
});

export default todoSlice.reducer;