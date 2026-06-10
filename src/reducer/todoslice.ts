import { createSlice } from '@reduxjs/toolkit'
import img from "../assets/hero.png"

export interface IData {
    id: number,
    name: string,
    img: string,
    job: string
}

export interface todoState {
    data: IData[]
    allData: IData[]
}

const initialState: todoState = {
    data: [
        { id: 1, name: "abdulloh", img: img, job: "adidas" },
        { id: 2, name: "Orzu", img: img, job: "adidas" },
        { id: 3, name: "Umar", img: img, job: "adidas" },
    ],
    allData:[
        { id: 1, name: "abdulloh", img: img, job: "adidas" },
        { id: 2, name: "Orzu", img: img, job: "adidas" },
        { id: 3, name: "Umar", img: img, job: "adidas" },
    ]
}

export const todoSlice = createSlice({
    name: 'Todo',
    initialState,
    reducers: {
        Deleteuser: (state, { payload }) => {
            state.data = state.data.filter((user) => user.id != payload)
            state.allData = state.allData.filter((user) => user.id != payload)
        },

        Adduser: (state, { payload }) => {
            state.data.push(payload)
            state.allData.push(payload)
        },

        Edituser: (state, { payload }) => {
            state.data = state.data.map((user) => user.id == payload.id ? payload : user)
            state.allData = state.allData.map((user) => user.id == payload.id ? payload : user)
        },

        Searchdata: (state, { payload }) => {
            if(!payload) {
                state.data=state.allData
            }else{
                state.data = state.allData.filter((user) => user.name.toLocaleLowerCase().includes(payload.toLocaleLowerCase()))
            }
            
        }
    },
})

export const { Deleteuser, Adduser, Edituser, Searchdata } = todoSlice.actions

export default todoSlice.reducer