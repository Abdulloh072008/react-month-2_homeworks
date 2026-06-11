import { useFormik } from "formik"
import { useAtom } from "jotai"
import { useState } from "react"
import { useDispatch } from "react-redux"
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
import { Field, FieldGroup } from "../../components/ui/field"
import { Input } from "../../components/ui/input"
import { Label } from "../../components/ui/label"
import { Edituser } from "../../reducer/todoslice"
import { EditAtom } from "../../store/todoAtom"
import { useData } from "../../store/todoZustand"

export function EditDialog({user}) {
    const dispatch = useDispatch()
    const [, Edititems] = useAtom(EditAtom)
    const { Editusers } = useData()

    const [open, setOpen] = useState(false)

    const formik = useFormik({
        enableReinitialize:true,
        initialValues: {
            name: user.redux.name,
            surename: user.redux.surename,
            job: user.zustand.job,
            age: user.zustand.age,
            role: user.jotai.role
        },
        onSubmit(values) {
            const id = user.jotai.id
            dispatch(Edituser({ id, name: values.name, surename: values.surename }))
            Editusers({ id, job: values.job, age: values.age })
            Edititems({ id, status: true, role: values.role })

            formik.resetForm()
            setOpen(false)
        },
    })
    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <p>Edit</p>
            </DialogTrigger>
            <DialogContent className="sm:max-w-sm">
                <form onSubmit={formik.handleSubmit}>
                    <DialogHeader>
                        <DialogTitle>Edit profile</DialogTitle>
                    </DialogHeader>
                    <FieldGroup className="py-5">
                        <Field>
                            <Label htmlFor="name-1">Name</Label>
                            <Input value={formik.values.name} onChange={formik.handleChange}  id="name-1" name="name" placeholder="Enter your Name" />
                        </Field>
                        <Field>
                            <Label htmlFor="surename-1">Surename</Label>
                            <Input value={formik.values.surename} onChange={formik.handleChange} id="surename-1" name="surename" placeholder="Enter your Surname"/>
                        </Field>
                        <Field>
                            <Label htmlFor="role-1">Role</Label>
                            <Input value={formik.values.role} onChange={formik.handleChange} id="role-1" name="role" placeholder="Enter your Role"/>
                        </Field>
                        <Field>
                            <Label htmlFor="age-1">Age</Label>
                            <Input value={formik.values.age} onChange={formik.handleChange} id="age-1" name="age" placeholder="Enter your Age"/>
                        </Field>
                        <Field>
                            <Label htmlFor="job-1">Job</Label>
                            <Input value={formik.values.job} onChange={formik.handleChange} id="job-1" name="job" placeholder="Enter your Job"/>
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
