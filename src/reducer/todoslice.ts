import { createSlice } from '@reduxjs/toolkit'
import img from "../assets/hero.png"

interface IData{
    id:number,
    name:string,
    img:string,
    job:string
}

export interface todoState {
  data: IData[]
}

const initialState: todoState = {
  data: [
    {id:1,name:"abdulloh",img:img,job:"adidas"}
  ],
}

export const todoSlice = createSlice({
  name: 'Todo',
  initialState,
  reducers: {
    
  },
})

export const {} = todoSlice.actions

export default todoSlice.reducer