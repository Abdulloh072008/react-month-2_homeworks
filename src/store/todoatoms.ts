import {atom} from "jotai"
interface IUsers{
    id:number,
    name:string,
    job:string
}
export const dataAtom = atom<IUsers[]>([
    {
        id:1,
        name:"abdulloh",
        job: "Bot"
    },
    {
        id:2,
        name:"abubakr",
        job: "Bot pro max"
    },
])

export const DeleteAtom = atom(null,(get,set,id) => {
    set(dataAtom,get(dataAtom).filter((user) => user.id != id))
})

export const AddAtom = atom(null,(get,set,newUser: IUsers) => {
    set(dataAtom,[...get(dataAtom),newUser])
})

export const EditAtom = atom(null,(get,set,updatuser: IUsers) => {
    set(dataAtom,get(dataAtom).map((user) => user.id == updatuser.id ? updatuser : user))
})

export const SearchAtom = atom("")
export const filteredatom = atom((get) => {
    const search = get(SearchAtom)
    const data = get(dataAtom)
    return data.filter((user) => user.name.toLocaleLowerCase().includes(search.toLocaleLowerCase()))
})