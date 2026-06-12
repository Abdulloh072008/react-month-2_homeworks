import { createSlice } from '@reduxjs/toolkit'

interface IData{
    id:number,
    name:string,
    age:string,
}

export interface todoState {
  data: IData[]
}

const initialState: todoState = {
  data: [
    {id:1,name:"abdulloh",age:"23"},
    {id:2,name:"abubakr",age:"23"}
  ],
}

export const todoSlice = createSlice({
  name: 'Todo',
  initialState,
  reducers: {
    DeleteUsers: (state,{payload}) => {
      state.data = state.data.filter((user) => user.id != payload)
    },

    AddUsers: (state,{payload}) => {
      state.data.push(payload)
    },

    EditUsers: (state,{payload}) => {
      state.data = state.data.map((user) => user.id == payload.id ? payload : user)
    }
  },
})

export const {DeleteUsers,AddUsers,EditUsers} = todoSlice.actions

export default todoSlice.reducer