import { useDispatch, useSelector } from "react-redux"
import type { RootState } from "./store/store"
import { Cards } from "./components/shared/Cards"
import { AddDialog } from "./components/shared/AddDialog"
import { Searchdata } from "./reducer/todoslice"

const App = () => {
  const {data} = useSelector((store:RootState) => store.Todo)
  const dispatch = useDispatch()
  return (
    <>

    <div>
      <AddDialog />
      <input onChange={(e) => dispatch(Searchdata(e.target.value))} className="border-2 p-3 " type="search" placeholder="Search Name" />
    </div>

      <div className="flex items-center justify-center gap-10 mt-10 flex-wrap">
        {data.map((user) =>(
          <Cards key={user.id} user={user} />
        ))}
      </div>
    </>
  )
}

export default App