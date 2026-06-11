import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "../../components/ui/dialog"
import { useState } from "react"

export function InfoDialog({ user }) {
    const [open, setOpen] = useState(false)

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <p>Info</p>
            </DialogTrigger>
            <DialogContent className="sm:max-w-sm">
                <DialogHeader>
                    <DialogTitle>User Info</DialogTitle>
                </DialogHeader>
                <div className="flex flex-col gap-3">
                    <img className="w-60 block m-auto" src={user.zustand.img} alt="" />
                    <p><strong>Name: </strong>{user.jotai.name}</p>
                    <p><strong>Job: </strong>{user.jotai.job}</p>
                    <p><strong>Country: </strong>{user.redux.country}</p>
                    <p><strong>Email: </strong>{user.redux.email}</p>
                    <p><strong>Status: </strong><span className={user.zustand.status ? "text-green-500" : "text-red-500"}>{user.zustand.status ? "Active" : "Inactive"}</span></p>
                </div>
            </DialogContent>
        </Dialog>
    )
}