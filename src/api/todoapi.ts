import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const api = "https://to-dos-api.softclub.tj/api/to-dos"

export const getData = createAsyncThunk("Todo/getData" , async() => {
  try {
    const {data} = await axios.get(api)
    return data.data
  } catch (error) {
    console.error(error);
  }
})

export const deleteData = createAsyncThunk("Todo/deleteData", async(id,{dispatch}) => {
    try {
        const { data } = await axios.delete(`${api}?id=${id}`)
        dispatch(getData())
        return data.error
    } catch (error) {
        console.error(error);
    }
})

export const postData = createAsyncThunk("Todo/postData", async(formData:FormData,{dispatch}) => {
    try {
        const {data} = await axios.post(api, formData)
        dispatch(getData())
        return data.data
    } catch (error) {
        console.error(error);
    }
})

    export const editData = createAsyncThunk("Todo/editData" ,async(id ,{dispatch}) => {
        try {
            const {data} = await axios.put(`${api}/${id}`)
            dispatch(getData())
            return data.data
        } catch (error) {
            console.error(error);
        }
    })