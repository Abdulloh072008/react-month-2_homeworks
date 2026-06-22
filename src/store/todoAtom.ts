import axios from "axios"
import {atom} from "jotai"
import {atomWithRefresh, loadable} from "jotai/utils"

export const api = "https://6994b0b0b081bc23e9c11306.mockapi.io/Data"

export const getDataAtom = atomWithRefresh(async() => {
    try {
        const {data} = await axios.get(api)
        return data
    } catch (error) {
        console.error(error);
        
    }
})

export const deleteDataAomt = atom(null,async(get,set,id) => {
    try {
        await axios.delete(`${api}/${id}`)
        set(getDataAtom)
    } catch (error) {
        console.error(error);
        
    }
})

export const postDataTom = atom(null,async(get,set) => {
    try {
        await axios.post(api)
        
    } catch (error) {
        console.error(error);
        
    }
})




export const getLoadableAtom = loadable(getDataAtom)