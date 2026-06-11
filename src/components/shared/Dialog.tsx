import { useAtom } from "jotai"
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
import { AddAtom } from "../../store/todoatoms"
import { useDispatch } from "react-redux"
import { useData } from "../../store/todoZustand"
import {useFormik} from "formik"
import { AddUser } from "../../reducer/todoslice"
import { useState } from "react"

export function Dialogs() {
    const [,Addjotai] = useAtom(AddAtom)
    const dispatch = useDispatch()
    const {AddZustand} = useData()

    const [open,setOpen] = useState(false)

    const formik = useFormik({
        initialValues:{
            name:"",
            email:"",
            country:"",
            job:"",
            img:""
        },
        onSubmit: (values) => {
            const id = Date.now()
            Addjotai({id,name:values.name,job:values.job})
            dispatch(AddUser({id,email:values.email,country:values.country}))
            AddZustand({id,status:true,img:values.img})

            formik.resetForm()
            setOpen(false)
        }
    })

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button variant="outline">Open Dialog</Button>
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
                    <FieldGroup>
                        <Field>
                            <Label htmlFor="img-1">Avatar</Label>
                            <Input value={formik.values.img} onChange={formik.handleChange} id="img-1" name="img" placeholder="Enter your Avatar" />
                        </Field>
                        <Field>
                            <Label htmlFor="name-1">Name</Label>
                            <Input value={formik.values.name} onChange={formik.handleChange} id="name-1" name="name" placeholder="Enter your name" />
                        </Field>
                        <Field>
                            <Label htmlFor="email-1">Email</Label>
                            <Input value={formik.values.email} onChange={formik.handleChange} id="email-1" name="email" placeholder="Enter your email" />
                        </Field>
                        <Field>
                            <Label htmlFor="job-1">Job</Label>
                            <Input value={formik.values.job} onChange={formik.handleChange} id="job-1" name="job" placeholder="Enter your job" />
                        </Field>
                        <Field>
                            <Label htmlFor="country-1">Country</Label>
                            <Input value={formik.values.country} onChange={formik.handleChange} id="country-1" name="country" placeholder="Enter your country" />
                        </Field>
                    </FieldGroup>
                    <DialogFooter>
                        <DialogClose asChild>
                            <Button onClick={() => setOpen(false)} variant="outline">Cancel</Button>
                        </DialogClose>
                        <Button type="submit">Save changes</Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog >
    )
}
