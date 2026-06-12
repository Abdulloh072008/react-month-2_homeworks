import { MoreHorizontalIcon } from "lucide-react"

import { Button } from "../../components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "../../components/ui/dropdown-menu"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "../../components/ui/table"
import { useAtom } from "jotai"
import { dataAtom, DeleteAtom } from "../../store/todoAtom"
import { useDispatch, useSelector } from "react-redux"
import type { RootState } from "../../store/store"
import { useData } from "../../store/todoZustand"
import { Deleteusers } from "../../reducer/todoslice"
import { AddDialog } from "./AddDialog"
import { EditDialog } from "./EditDialog"
import { Input } from "../ui/input"
import { useState } from "react"
import { InfoDialog } from "./InfoDialog"

export function Tables() {
    const [datas] = useAtom(dataAtom)
    const [,Deleteitems] = useAtom(DeleteAtom)

    const { data } = useSelector((state: RootState) => state.Todo)
    const dispatch = useDispatch()

    const { User,DeleteZustand,Checkbox } = useData()

    const [name,setName] = useState("")

    const Data = datas.map((jotai) => ({
        jotai,
        redux: data.find((user) => user.id == jotai.id),
        zustand: User.find((user) => user.id == jotai.id)
    }))

    const handleDelete = (id:number) => (

        Deleteitems(id),
        dispatch(Deleteusers(id)),
        DeleteZustand(id)
    )
    return (
        <section className="max-w-220 m-auto mt-10">
            <div className="flex items-center gap-5">
                <AddDialog />
                <Input value={name} onChange={(e) => setName(e.target.value)} className="w-60" type="search" placeholder="Search Name" />
            </div>
            <Table className="mt-10">
                <TableHeader>
                    <TableRow>
                        <TableHead className="w-10"><input type="checkbox" /></TableHead>
                        <TableHead className="w-70">FullName</TableHead>
                        <TableHead>Role</TableHead>
                        <TableHead>Age</TableHead>
                        <TableHead>Job</TableHead>
                        <TableHead className="w-30">Status</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {Data.filter((user) => user.redux.name.toLocaleLowerCase().includes(name.toLocaleLowerCase()))
                    .map((user) => (
                        <TableRow key={user.jotai.id}>
                            <TableCell className="font-medium">
                                <input onClick={() => Checkbox(user.zustand.id)} type="checkbox" checked={user.zustand.status} />
                            </TableCell>
                            <TableCell className="font-medium">
                                <div className="flex items-center gap-2 text-[17px]">
                                    <p>{user.redux.name}</p>
                                    <p>{user.redux.surename}</p>
                                </div>
                            </TableCell>
                            <TableCell className="text-[17px]">{user.zustand.role}</TableCell>
                            <TableCell className="text-[17px]">{user.jotai.age}</TableCell>
                            <TableCell className="text-[17px]">{user.jotai.job}</TableCell>
                            <TableCell className="text-[17px]">{user.zustand.status ? <span className="text-green-500">Active</span> : <span className="text-red-500">Not Acyive</span>}</TableCell>
                            <TableCell className="text-right">
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="ghost" size="icon" className="size-8">
                                            <MoreHorizontalIcon />
                                            <span className="sr-only">Open menu</span>
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end">
                                        <DropdownMenuItem onSelect={(e) => e.preventDefault()}><EditDialog user={user}/></DropdownMenuItem>
                                        <DropdownMenuItem onSelect={(e) => e.preventDefault()}><InfoDialog user={user} /></DropdownMenuItem>
                                        <DropdownMenuSeparator />
                                        <DropdownMenuItem onClick={() => handleDelete(user.jotai.id)} variant="destructive">
                                            Delete
                                        </DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </section>
    )
}
