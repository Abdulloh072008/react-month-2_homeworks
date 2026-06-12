import { Button } from "../../components/ui/button"
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger
} from "../../components/ui/dialog"

export function InfoDialog({user}) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <p>Info</p>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Users Info</DialogTitle>
        </DialogHeader>
        <div>
            <p className="text-[18px]"><strong>Name: </strong><span>{user.name} </span> <span>{user.surename}</span></p>
            <p className="text-[18px]"><strong>Address: </strong><span>{user.address}</span></p>
            <p className="text-[18px]"><strong>Age: </strong><span>{user.age} years old</span></p>
            <p className="text-[18px]"><strong>Job: </strong><span>{user.job}</span></p>
            <p className="text-[18px]"><strong>Status: </strong><span>{user.status ? <span className="text-green-500">Active</span> : <span className="text-red-500">Not Active</span>}</span></p>
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Close</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
