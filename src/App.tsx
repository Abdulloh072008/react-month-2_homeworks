import { AddDialog } from "./components/shared/AddDialog"
import { Tables } from "./components/shared/Tables"

const App = () => {
      return (
    <>
    <div className="max-w-3xl m-auto mt-10 flex items-center gap-4">
      <AddDialog />
    </div>
      <Tables/>
    </>
  )
}

export default App