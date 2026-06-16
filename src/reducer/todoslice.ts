import { createSlice } from '@reduxjs/toolkit'

interface IData{
    id:number,
    name:string,
}

export interface todoState {
  data: IData[]
}

const initialState: todoState = {
  data: [],
}

export const todoSlice = createSlice({
  name: 'Todo',
  initialState,
  reducers: {
    
  },
})

// export const {} = todoSlice.actions

export default todoSlice.reducer