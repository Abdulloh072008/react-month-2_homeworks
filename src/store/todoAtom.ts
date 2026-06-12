import {atom} from "jotai"

interface IData{
    id:number,
    address:string,
    status:boolean
}

export const dataAtom = atom<IData[]>([
    {id:1,address:"Abha",status:true},
    {id:2,address:"Abha",status:false}
])

export const DeleteAtom = atom(null,(get,set,id) => {
    set(dataAtom,get(dataAtom).filter((user) => user.id != id))
})

export const AddAtom = atom(null,(get,set,users: IData) => {
    set(dataAtom,[...get(dataAtom),users])
})

export const EditAtmo = atom(null,(get,set,updatsuser: IData) => {
    set(dataAtom,get(dataAtom).map((user) => user.id == updatsuser.id ? updatsuser : user))
})

export const CheckboxAtom = atom(null,(get,set,id) => {
    set(dataAtom,get(dataAtom).map((user) => user.id == id ? {...user,status:!user.status} : user))
})