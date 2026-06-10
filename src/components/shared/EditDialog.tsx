    import { useDispatch } from "react-redux"
    import { Button } from "../../components/ui/button"
    import {
        Dialog,
        DialogClose,
        DialogContent,
        DialogDescription,
        DialogFooter,
        DialogHeader,
        DialogTitle,
        DialogTrigger,
    } from "../../components/ui/dialog"
    import { Field, FieldGroup } from "../../components/ui/field"
    import { Input } from "../../components/ui/input"
    import { Label } from "../../components/ui/label"
    import { useFormik } from "formik"
    import { Edituser } from "../../reducer/todoslice"
    import { useState } from "react"

    export function EditDialog({user}) {

        const dispatch = useDispatch()

        const [open,setOpen] = useState(false)

        const formik = useFormik({
            enableReinitialize:true,
            initialValues: {
                name: user.name,
                job: user.job,
                img: user.img
            },
            onSubmit: (values) => {
                dispatch(Edituser({...values, id:user.id}))
                setOpen(false)
                formik.resetForm()
            }
        })

        return (
            <Dialog open={open} onOpenChange={setOpen}>
                <DialogTrigger asChild>
                    <Button variant="default">Edit</Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-sm">
                    <form onSubmit={formik.handleSubmit}>
                        <DialogHeader>
                            <DialogTitle>Edit profile</DialogTitle>
                            <DialogDescription>
                                Make changes to your profile here. Click save when you&apos;re
                                done.
                            </DialogDescription>
                        </DialogHeader>
                        <FieldGroup className="py-5">
                            <Field>
                                <Label htmlFor="img-1">Image</Label>
                                <Input value={formik.values.img} onChange={formik.handleChange} id="img-1" name="img" placeholder="Image" />
                            </Field>
                            <Field>
                                <Label htmlFor="name-1">Name</Label>
                                <Input id="name-1" name="name" onChange={formik.handleChange} value={formik.values.name} placeholder="Name" />
                            </Field>
                            <Field>
                                <Label htmlFor="job-1">Job</Label>
                                <Input value={formik.values.job} onChange={formik.handleChange} id="job-1" name="job" placeholder="Job" />
                            </Field>
                        </FieldGroup>
                        <DialogFooter>
                            <DialogClose asChild>
                                <Button variant="outline">Cancel</Button>
                            </DialogClose>
                            <Button type="submit">Save changes</Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        )
    }
