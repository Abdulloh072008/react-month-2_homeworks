import { useState } from "react"
import { useFormik } from "formik"
import { useDispatch } from "react-redux"
import type { AppDispatch } from "../../store/store"
import { postData } from "../../api/todoapi"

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

export function AddTodo() {
  const dispatch = useDispatch<AppDispatch>()
  const [open, setOpen] = useState(false)

  const formik = useFormik({
    initialValues: {
      name: "",
      description: "",
      images: [] as File[],
    },
    onSubmit: (values) => {
      const formData = new FormData()
      formData.append("name", values.name)
      formData.append("description", values.description)
      values.images.forEach((img) => {
        formData.append("images", img)
      })
      dispatch(postData(formData))
      formik.resetForm()
      setOpen(false)
    },
  })

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="default">Add New Todo</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add Todo</DialogTitle>
          <DialogDescription>
            Create a new task here. Click add when you are done.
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
          <div className="space-y-1">
            <Input
              type="file"
              multiple
              accept="image/*"
              className="cursor-pointer file:cursor-pointer"
              onChange={(e) => {
                formik.setFieldValue("images", Array.from(e.target.files || []))
              }}
            />
          </div>
          <DialogFooter className="pt-2">
            <Button type="submit">Add</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}