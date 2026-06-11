import { useAtom } from "jotai"
import { Dialogs } from "./components/shared/Dialog"
import { TableActions } from "./components/shared/Tables"
import { Input } from "./components/ui/input"
import { SearchAtom } from "./store/todoatoms"

const App = () => {
      const [, Searchitems] = useAtom(SearchAtom)
  
  return (
    <>
      <div className="flex gap-10 items-center mt-10">
        <Dialogs />
        <Input onChange={(e) => Searchitems(e.target.value)} type="search" className="w-80" placeholder="Search" />

      </div>
      <TableActions />
    </>
  )
}

export default App