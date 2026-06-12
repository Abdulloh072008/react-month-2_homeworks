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
import { EditUsers } from "../../reducer/todoslice"
import { EditAtmo } from "../../store/todoAtom"
import { useData } from "../../store/todoZustand"

export function EditDialog({user}) {
    const dispatch = useDispatch()
    const [,Edititem] = useAtom(EditAtmo)
    const {EditZustand} = useData()

    const [open,setOpen] = useState(false)

    const formik = useFormik({
        enableReinitialize:true,
        initialValues:{
            name:user.name,
            surename:user.surename,
            age:user.age,
            job:user.job,
            address:user.address,
        },
        onSubmit(values){
            const id= user.id
            dispatch(EditUsers({id,name:values.name,age:values.age}))
            Edititem({id,address:values.address,status:true})
            EditZustand({id,surename:values.surename,job:values.job})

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
                        <DialogTitle>Edit profile</DialogTitle>
                    </DialogHeader>
                    <FieldGroup className="py-5">
                        <Field>
                            <Label htmlFor="name-1">Name</Label>
                            <Input value={formik.values.name} onChange={formik.handleChange} id="name-1" name="name"placeholder="Enter your Name" />
                        </Field>
                        <Field>
                            <Label htmlFor="surename-1">Surename</Label>
                            <Input value={formik.values.surename} onChange={formik.handleChange} id="surename-1" name="surename" placeholder="Enter your Surename"/>
                        </Field>
                        <Field>
                            <Label htmlFor="age-1">Age</Label>
                            <Input value={formik.values.age} onChange={formik.handleChange} id="age-1" name="age" placeholder="Enter your Age"/>
                        </Field>
                        <Field>
                            <Label htmlFor="job-1">Job</Label>
                            <Input value={formik.values.job} onChange={formik.handleChange} id="job-1" name="job" placeholder="Enter your Job"/>
                        </Field>
                        <Field>
                            <Label htmlFor="address-1">Address</Label>
                            <Input value={formik.values.address} onChange={formik.handleChange} id="address-1" name="address" placeholder="Enter your Address"/>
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
