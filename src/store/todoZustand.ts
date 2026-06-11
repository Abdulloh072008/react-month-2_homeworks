import {create} from "zustand"
interface IUser{
    id:number,
    job:string,
    age:string
}

interface IData{
    user:IUser[],
    Deleteusers:(id:number) =>void
    AddUsers:(user:IUser) =>void
    Editusers:(updatusers:IUser) =>void
}

export const useData = create<IData>((set) => ({
    user:[
        {id:1,job:"Amazon",age:"13"},
        {id:2,job:"Adidas",age:"10"}
    ],

    Deleteusers: (id) => set((state) => ({user: state.user.filter((users) => users.id != id)})),
    AddUsers: (users) => set((state) => ({user: [...state.user,users]})),
    Editusers: (updatuers) => set((state) => ({user: state.user.map((users) => users.id == updatuers.id ? updatuers : users)}))
}))