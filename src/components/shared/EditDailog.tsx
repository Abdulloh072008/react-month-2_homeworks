import { useState } from "react"
import { useFormik } from "formik"
import { useDispatch } from "react-redux"
import type { AppDispatch } from "../../store/store"
import { editData } from "../../api/todoapi"

import { Button } from "../../components/ui/button"
import { Input } from "../../components/ui/input"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../../components/ui/dialog"

export function EditTodo({ user }: { user: { id: number; name: string; description: string } }) {
  const dispatch = useDispatch<AppDispatch>()
  const [open, setOpen] = useState(false)

  const formik = useFormik({
    initialValues: {
      name: user.name,
      description: user.description,
    },
    enableReinitialize: true,
    onSubmit: (values) => {
      dispatch(editData({ id: user.id, values }))
      setOpen(false)
    },
  })

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline">Edit</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Edit Todo</DialogTitle>
          <DialogDescription>
            Make changes to your task here. Click save when you're done.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={formik.handleSubmit} className="space-y-4 py-2">
          <div className="space-y-1">
            <Input
              name="name"
              placeholder="Name"
              value={formik.values.name}
              onChange={formik.handleChange}
            />
          </div>
          <div className="space-y-1">
            <Input
              name="description"
              placeholder="Description"
              value={formik.values.description}
              onChange={formik.handleChange}
            />
          </div>
          <DialogFooter className="pt-2">
            <Button type="submit">Save</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}