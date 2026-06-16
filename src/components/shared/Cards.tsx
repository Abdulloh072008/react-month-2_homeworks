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
import { useDispatch, useSelector } from "react-redux"
import type { RootState } from "../../store/store"
import { deleteData, getData } from "../../api/todoapi"
import { useEffect } from "react"
import { AddTodo } from "./AddDialog"
import { EditTodo } from "./EditDailog"

const url = "https://to-dos-api.softclub.tj/images"

export function Cards() {
    const dispatch = useDispatch()
    const { data } = useSelector((store: RootState) => store.Todo)

    useEffect(() => {
        dispatch(getData())
    }, []);


    return (
        <>
            <section className="max-w-300 m-auto mt-10">
                <div className="mb-10">
                    <AddTodo/>
                </div>
                <div className="flex items-center justify-between">
                    {data.map((user) => (
                        <Card key={user.id} className="relative w-90 p-0">
                            <img
                                src={`${url}/${user.images[0]?.imageName}`}
                                alt="Event cover"
                                className="relative z-20 aspect-video w-full object-cover"
                            />
                            <CardHeader>
                                <CardAction>
                                    <Badge className={user.isCompleted ? "bg-green-500" : "bg-red-500"} variant="secondary">{user.isCompleted ? <span className="text-white">Active</span> : <span className="text-white">Not Active</span>}</Badge>
                                </CardAction>
                                <CardTitle>{user.name}</CardTitle>
                                <CardDescription>
                                    {user.description}
                                </CardDescription>
                            </CardHeader>
                            <CardFooter>
                                <EditTodo user={user} />
                                <Button onClick={() => dispatch(deleteData(user.id))} variant="destructive">Delete</Button>
                            </CardFooter>
                        </Card>
                ))}
                </div>
            </section>
        </>
    )
}
