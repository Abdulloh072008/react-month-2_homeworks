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
import { Deleteuser } from "../../reducer/todoslice"
import type { RootState } from "../../store/store"
import { DeleteAtom, filteredatom } from "../../store/todoatoms"
import { useData } from "../../store/todoZustand"
import { EditDialogs } from "./EditDailog"
import { InfoDialog } from "./InfoDailog"

export function TableActions() {
    const [datas] = useAtom(filteredatom)
    const [, Deleteitems] = useAtom(DeleteAtom)

    const { data } = useSelector((store: RootState) => store.Todo)
    const dispatch = useDispatch()

    const { user, DeleteZustand } = useData()

    const Data = datas.map((jotai, i) => ({
        jotai,
        zustand: user[i],
        redux: data[i]
    }))

    const handleDelete = (id: number) => {
        Deleteitems(id)
        dispatch(Deleteuser(id))
        DeleteZustand(id)
    }
    return (
        <>

            <Table className="max-w-280 m-auto mt-10">
                <TableHeader>
                    <TableRow>
                        <TableHead className="w-60">User</TableHead>
                        <TableHead className="w-80">Email</TableHead>
                        <TableHead>Job</TableHead>
                        <TableHead>Country</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {Data.map((user) => (
                        <TableRow key={user.jotai.id}>
                            <TableCell>
                                <div className="flex items-center gap-2">
                                    <img className="w-10" src={user.zustand.img} alt="" />
                                    <p>{user.jotai.name}</p>
                                </div>
                            </TableCell>
                            <TableCell>{user.redux.email}</TableCell>
                            <TableCell>{user.jotai.job}</TableCell>
                            <TableCell>{user.redux.country}</TableCell>
                            <TableCell className={` ${user.zustand.status ? "text-green-500 " : "text-red-500 "}`} >
                                {user.zustand.status ? "Active" : "Inactive"}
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
                                            <EditDialogs user={user} />
                                        </DropdownMenuItem>
                                        <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                                            <InfoDialog user={user}/>
                                        </DropdownMenuItem>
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
