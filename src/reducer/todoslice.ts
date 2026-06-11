import { createSlice } from '@reduxjs/toolkit'

interface IData{
    id:number,
    email:string,
    country:string
}

export interface todoState {
  data: IData[],
}

const initialState: todoState = {
  data: [
    {id:1,email:"abdulloh@gmail.com",country:"Dushanbe"},
    {id:2,email:"abubaker@gmail.com",country:"Dushanbe"}
  ],
}

export const todoSlice = createSlice({
  name: 'Todo',
  initialState, 
  reducers: {
    Deleteuser: (state,{payload}) => {
      state.data = state.data.filter((user) => user.id != payload)
    },

    AddUser: (state,{payload}) =>{
      state.data.push(payload)
    },
 
    EditUser: (state,{payload}) => {
      state.data = state.data.map((user) => user.id == payload.id ? payload : user)
    }
  },
})

export const {Deleteuser,AddUser,EditUser} = todoSlice.actions

export default todoSlice.reducer