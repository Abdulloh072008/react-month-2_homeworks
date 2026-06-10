import { useDispatch } from "react-redux"
import { Button } from "../../components/ui/button"
import {
    Card,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle
} from "../../components/ui/card"
import { Deleteuser } from "../../reducer/todoslice"
import { EditDialog } from "./EditDialog"

export function Cards({user}) {
    const dispatch = useDispatch()
  return (
    <Card className="relative w-80 pt-0">
      <div className="absolute " />
      <img
        src={user.img}
        alt="Event cover"
        className="relative  aspect-video object-cover"
      />
      <CardHeader>
        <CardTitle>{user.name}</CardTitle>
        <CardDescription>
          {user.job}
        </CardDescription>
      </CardHeader>
      <CardFooter>
        <Button onClick={() => dispatch(Deleteuser(user.id))} variant="destructive">Delete</Button>
        <EditDialog user={user} />
      </CardFooter>
    </Card>
  )
}
