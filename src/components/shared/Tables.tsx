import { MoreHorizontalIcon } from "lucide-react"

import { useAtom } from "jotai"
import { useDispatch, useSelector } from "react-redux"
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
import { Deleteuser, Searchuser } from "../../reducer/todoslice"
import type { RootState } from "../../store/store"
import { checkuser, dataAtom, DeleteAtom } from "../../store/todoAtom"
import { useData } from "../../store/todoZustand"
import { EditDialog } from "./EditDialog"
import { Input } from "../ui/input"

export function Tables() {
    const [datas] = useAtom(dataAtom)
    const [, Deleteitems] = useAtom(DeleteAtom)
    const [, Checkuser] = useAtom(checkuser)
    const { data } = useSelector((store: RootState) => store.Todo)
    const dispatch = useDispatch()
    const { user, Deleteusers } = useData()

    const Data = datas.map((jotai, i) => ({
        jotai,
        redux: data[i],
        zustand: user[i]
    }))

    const handleDelete = ((id:number) => {
        Deleteitems(id)
        dispatch(Deleteuser(id))
        Deleteusers(id)
    })

    console.log(Data)
    return (
        <>
              <Input onChange={(e) => dispatch(Searchuser(e?.target?.value))} className="w-60" type="search" placeholder="Search Name" />

        <Table className="max-w-3xl mx-auto mt-10">
            <TableHeader>
                <TableRow>
                    <TableHead className="w-10"><input type="checkbox" /></TableHead>
                    <TableHead className="w-60">Name</TableHead>
                    <TableHead className="w-30">Role</TableHead>
                    <TableHead>Age</TableHead>
                    <TableHead>Job</TableHead>
                    <TableHead className="w-35">status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {Data.filter((user) => user?.redux?.name.toLocaleLowerCase().includes(user?.redux?.name.toLowerCase()))
                .map((user) => (
                    <TableRow key={user?.jotai?.id}>
                        <TableCell className="font-medium">
                            <input type="checkbox" checked={user?.jotai?.status} onChange={() => Checkuser(user?.jotai?.id)} />
                        </TableCell>
                        <TableCell className="font-medium">
                            <div className="flex items-center gap-2">
                                <p className="text-[17px]">{user?.redux?.name}</p>
                                <p className="text-[17px]">{user?.redux?.surename}</p>
                            </div>
                        </TableCell>
                        <TableCell className="font-medium">
                            <p className="text-[17px]">{user?.jotai?.role}</p>
                        </TableCell>
                        <TableCell className="font-medium">
                            <p className="text-[17px]">{user?.zustand?.age}</p>
                        </TableCell>
                        <TableCell>
                            <p className="text-[17px]">{user?.zustand?.job}</p>
                        </TableCell>
                        <TableCell>
                            <p className={user?.jotai?.status ? "text-green-500 text-[17px]" : "text-red-500 text-[17px]"}>{user?.jotai?.status ? <span>Active</span> : <span>Not Active</span>}</p>
                        </TableCell>
                        <TableCell className="text-right">
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" size="icon" className="size-8">
                                        <MoreHorizontalIcon />
                                        <span className="sr-only">Open menu</span>
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                    <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                                        <EditDialog user={user} />
                                    </DropdownMenuItem>
                                    <DropdownMenuItem>Duplicate</DropdownMenuItem>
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
        </>
    )
}
