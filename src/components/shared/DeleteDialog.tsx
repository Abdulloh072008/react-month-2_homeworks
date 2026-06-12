import { useAtom } from "jotai"
import { Trash2Icon } from "lucide-react"
import { useState } from "react"
import { useDispatch } from "react-redux"
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogMedia,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "../../components/ui/alert-dialog"
import { DeleteUsers } from "../../reducer/todoslice"
import { DeleteAtom } from "../../store/todoAtom"
import { useData } from "../../store/todoZustand"

export function DeleteDialog({ user }) {
    const [, Deleteitem] = useAtom(DeleteAtom)

    const dispatch = useDispatch()

    const { DeleteZustand } = useData()

    const [open, setOpen] = useState(false)

    const handleDelete = (id:number) => {
        dispatch(DeleteUsers(id))
        Deleteitem(id)
        DeleteZustand(id)
    }

    return (
        <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger asChild>
        <p>Delete</p>
      </AlertDialogTrigger>
      <AlertDialogContent size="sm">
        <AlertDialogHeader>
          <AlertDialogMedia className="bg-destructive/10 text-destructive dark:bg-destructive/20 dark:text-destructive">
            <Trash2Icon />
          </AlertDialogMedia>
          <AlertDialogTitle>Delete Profile</AlertDialogTitle>
          <AlertDialogDescription>
            This will permanently delete this profile. View{" "}
            <a href="#">Settings</a> delete any memories saved during this profile.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel variant="outline">Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={() => handleDelete(user.id)} variant="destructive">Delete</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
    )
}
