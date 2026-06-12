import { MoreHorizontalIcon } from "lucide-react"

import { useAtom } from "jotai"
import { useState } from "react"
import { useSelector } from "react-redux"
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
import type { RootState } from "../../store/store"
import { CheckboxAtom, dataAtom } from "../../store/todoAtom"
import { useData } from "../../store/todoZustand"
import { Input } from "../ui/input"
import { AddDialog } from "./AddDialog"
import { EditDialog } from "./EditDialog"
import { InfoDialog } from "./InfoDialog"
import { DeleteDialog } from "./DeleteDialog"

export function Tables() {
    const [datas] = useAtom(dataAtom)
    const [,Checkbox] =useAtom(CheckboxAtom)

    const { data } = useSelector((state: RootState) => state.Todo)

    const { User } = useData()

    const [name,setName] = useState("")

    const Data = datas.map((jotai) => ({
        ...jotai,
        ...data.find((user) => user.id == jotai.id),
        ...User.find((user) => user.id == jotai.id)
    }))
    return (
        <section className="max-w-220 m-auto mt-10">
            <div className="mb-10 flex items-center gap-5">
                <AddDialog />
                <Input className="w-60" value={name} onChange={(e) => setName(e.target.value)} placeholder="Search Name" type="saerch"/>
            </div>
            <Table >
                <TableHeader>
                    <TableRow>
                        <TableHead  className="w-10"><input type="checkbox" /></TableHead>
                        <TableHead  className="w-60">FullName</TableHead>
                        <TableHead>Address</TableHead>
                        <TableHead>Age</TableHead>
                        <TableHead>Job</TableHead>
                        <TableHead className="w-30">Status</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {Data.filter((user) => user.name.toLocaleLowerCase().includes(name.toLocaleLowerCase()))
                    .map((user) => (
                        <TableRow key={user.id}>
                            <TableCell className="font-medium"> 
                                <input onChange={() => Checkbox(user.id)} type="checkbox" checked={user.status} />
                            </TableCell>
                            <TableCell className="font-medium">
                                <div className="flex items-center gap-3 text-[17px]">
                                    <p>{user.name}</p>
                                    <p>{user.surename}</p>
                                </div>
                            </TableCell>
                            <TableCell className="text-[17px]">{user.address}</TableCell>
                            <TableCell className="text-[17px]">{user.age}</TableCell>
                            <TableCell className="text-[17px]">{user.job}</TableCell>
                            <TableCell className="text-[17px]">{user.status ? <span className="text-green-500">Active</span> : <span className="text-red-500">Not Active</span>}</TableCell>
                            <TableCell className="text-right">
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="ghost" size="icon" className="size-8">
                                            <MoreHorizontalIcon />
                                            <span className="sr-only">Open menu</span>
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end">
                                        <DropdownMenuItem onSelect={(e) => e.preventDefault()}><EditDialog user={user} /></DropdownMenuItem>
                                        <DropdownMenuItem onSelect={(e) => e.preventDefault()}><InfoDialog user={user} /></DropdownMenuItem>
                                        <DropdownMenuSeparator />
                                        <DropdownMenuItem onSelect={(e) => e.preventDefault()} variant="destructive">
                                            <DeleteDialog user={user} />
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
