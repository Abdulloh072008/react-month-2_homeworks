import { useAtom } from "jotai";
import { Badge } from "../../components/ui/badge"
import { Button } from "../../components/ui/button"
import {
    Card,
    CardAction,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "../../components/ui/card"
import { deleteDataAomt, getLoadableAtom } from "../../store/todoAtom";

export function Cards() {
    const [value] = useAtom(getLoadableAtom)
    const [, deletedata] = useAtom(deleteDataAomt)
    console.log(value);


    if (value.state == "loading") {
        return <h1>Loading...</h1>
    }
    if (value.state == "hasError") {
        return <h1>Error...</h1>
    }
    return (
        <section className="max-w-300 m-auto mt-10 mb-10">

            <div className="flex items-center flex-wrap gap-6">
                {value.data.map((user) => (
                    <Card className="relative  w-full max-w-sm pt-0">
                        <img
                            src={user.img}
                            alt="Event cover"
                            className="relative z-20 aspect-video w-full object-cover"
                        />
                        <CardHeader>
                            <CardAction>
                                <Badge className={user.status ? "bg-green-500":"bg-red-500"} variant="secondary">{user.status ? <span className="text-white">Active</span> : <span className="text-white">Not Active</span>}</Badge>
                            </CardAction>
                            <CardTitle>{user.name}</CardTitle>
                            <CardDescription>
                                {user.email}
                            </CardDescription>
                        </CardHeader>
                        <CardFooter>
                            <Button variant="default">Edit</Button>
                            <Button onClick={() => deletedata(user.id)} variant="destructive">Delete</Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </section>
    )
}
