import { create } from "zustand"
import img from "../assets/hero.png"

interface IUser {
    id: number,
    status: boolean,
    img: string,
}

interface IData {
    DeleteZustand: (id: number) => void,
    AddZustand: (newUser: IUser) => void,
    EditZustand: (updatuser: IUser) => void,
    user: IUser[]
}

export const useData = create<IData>((set) => ({
    user: [
        {
            id: 1,
            status: true,
            img: img
        },
        {
            id: 2,
            status: false,
            img: img
        },
    ],

    DeleteZustand: (id) => set((state) => ({ user: state.user.filter((user) => user.id != id) })),
    AddZustand: (newUser) => set((state) => ({ user: [...state.user, newUser] })),
    EditZustand: (updatuser) => set((state) => ({ user: state.user.map((user) => user.id == updatuser.id ? updatuser : user) }))
}))