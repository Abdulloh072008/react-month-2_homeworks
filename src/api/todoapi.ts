import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";


export const getData = createAsyncThunk("todo/getData" ,async() =>{
    try {
        const { data } = await axios.get("")
        return data
    } catch (error) {
        console.log(error);
    }
})