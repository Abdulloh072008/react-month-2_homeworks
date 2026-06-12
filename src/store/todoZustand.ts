import {create} from "zustand"

interface IUsers{
    id:number,
    status:boolean,
    role:string
}

interface IData{
    User:IUsers[]
    DeleteZustand:(id:number) => void
    AddZustand:(user: IUsers) => void
    EditZustand:(updatuser: IUsers) => void
    Checkbox: (id:number) => void
}

export const useData = create<IData>((set) => ({
    User:[
        {id:1,status:true,role:"Admin"},
        {id:2,status:false,role:"Admin"},
    ],

    DeleteZustand: (id) => set((state) => ({User: state.User.filter((user) => user.id != id)})),
    AddZustand: (user) => set((state) => ({User: [...state.User,user]})),
    EditZustand: (updauser) => set((state) => ({User: state.User.map((user) => user.id == updauser.id ? updauser : user)})),
    Checkbox: (id) => set((state) => ({User: state.User.map((user) => user.id == id ? {...user,status: !user.status} : user)}))
}))