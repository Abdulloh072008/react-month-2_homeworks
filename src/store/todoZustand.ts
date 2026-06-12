import {create} from "zustand"

interface Todo{
    id:number,
    job:string,
    surename:string
}

interface IData{
    User: Todo[]
    DeleteZustand:(id:number) => void
    AddZustand:(users:Todo) => void
    EditZustand:(updatsuser:Todo) => void
}

export const useData = create<IData>((set) => ({
    User:[
        {id:1,surename:"homidov",job:"Adidas"},
        {id:2,surename:"homidov",job:"Google"},
    ],

    DeleteZustand: (id) => set((state) => ({User : state.User.filter((user) => user.id != id)})),
    AddZustand: (users) => set((state) => ({User: [...state.User,users]})) ,
    EditZustand: (updatuser) => set((state) => ({User: state.User.map((user) => user.id == updatuser.id ? updatuser : user)})) 
}))