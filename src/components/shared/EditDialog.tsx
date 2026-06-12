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
import { Editusers } from "../../reducer/todoslice"
import { EditAtom } from "../../store/todoAtom"
import { useData } from "../../store/todoZustand"

export function EditDialog({user}) {

    const [, Edititems] = useAtom(EditAtom)
    const doispatch = useDispatch()
    const { EditZustand } = useData()

    const [open, setOpen] = useState(false)

    const formik = useFormik({
        enableReinitialize:true,
        initialValues: {
            name: user.redux.name,
            surename: user.redux.surename,
            age: user.jotai.age,
            job: user.jotai.job,
            role: user.zustand.role
        },
        onSubmit: (values) => {
            const id = user.jotai.id;
            doispatch(Editusers({ id, name: values.name, surename: values.surename }))
            Edititems({ id, job: values.job, age: values.age })
            EditZustand({ id, role: values.role, status: true })

            formik.resetForm()
            setOpen(false)
        }
    })
    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <p>Edit</p>
            </DialogTrigger>
            <DialogContent className="sm:max-w-sm">
                <form onSubmit={formik.handleSubmit}>
                    <DialogHeader>
                        <DialogTitle>Add profile</DialogTitle>
                    </DialogHeader>
                    <FieldGroup className="py-5">
                        <Field>
                            <Label htmlFor="name-1">Name</Label>
                            <Input id="name-1" name="name" value={formik.values.name} onChange={formik.handleChange} placeholder="Enter your Name" />
                        </Field>
                        <Field>
                            <Label htmlFor="surename-1">Surename</Label>
                            <Input id="surename-1" name="surename" value={formik.values.surename} onChange={formik.handleChange} placeholder="Enter your Surename"/>
                        </Field>
                        <Field>
                            <Label htmlFor="age-1">Age</Label>
                            <Input id="age-1" name="age" value={formik.values.age} onChange={formik.handleChange} placeholder="Enter your Age"/>
                        </Field>
                        <Field>
                            <Label htmlFor="job-1">Job</Label>
                            <Input id="job-1" name="job" value={formik.values.job} onChange={formik.handleChange} placeholder="Enter your Job"/>
                        </Field>
                        <Field>
                            <Label htmlFor="role-1">Role</Label>
                            <Input id="role-1" name="role" value={formik.values.role} onChange={formik.handleChange} placeholder="Enter your Role"/>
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
