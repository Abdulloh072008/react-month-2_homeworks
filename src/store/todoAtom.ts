import {atom} from "jotai"

interface IUserAtom {
    id:number,
    job:string,
    age:number
}



export const dataAtom = atom<IUserAtom[]>([
    {id:1,job:"Adidas",age:23},
    {id:2,job:"Amazon",age:23},
])

export const DeleteAtom = atom(null,(get,set,id) => {
    set(dataAtom,get(dataAtom).filter((user) => user.id != id))
})

export const AddAtom = atom(null,(get,set,user:IUserAtom) => {
    set(dataAtom,[...get(dataAtom),user])
})

export const EditAtom = atom(null,(get,set,updatuser:IUserAtom) => {
    set(dataAtom,get(dataAtom).map((user) => user.id == updatuser.id ? updatuser : user))
})