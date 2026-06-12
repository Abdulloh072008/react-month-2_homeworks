import { createSlice } from '@reduxjs/toolkit'

interface IData{
    id:number,
    name:string,
    surename:string
}

export interface todoState {
  data: IData[]
}

const initialState: todoState = {
  data: [
    {id:1,name:"abdulloh",surename:"Homidov"},
    {id:2,name:"abubakr",surename:"Homidov"}
  ],
}

export const todoSlice = createSlice({
  name: 'Todo',
  initialState,
  reducers: {
    Deleteusers: (state,{payload}) => {
      state.data=state.data.filter((user) => user.id != payload)
    },

    Addusers: (state,{payload}) => {
      state.data.push(payload)
    },

    Editusers: (state,{payload}) => {
      state.data=state.data.map((user) => user.id == payload.id ? payload : user)
    }
  },
})

export const {Deleteusers,Addusers,Editusers} = todoSlice.actions

export default todoSlice.reducer