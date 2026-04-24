import { useSelector } from "react-redux"
import type { RootState } from "../features/store"
import Header from "./Header"
import TypeText from "./TypeText"
import Baseline from "./Baseline"

function Container() {
  const isFinished = useSelector((state: RootState) => state.type.isFinished)
  return (
    <div className="relative w-full md:max-w-360 mx-auto p-5 md:p-10 h-screen">
        <Header/>
        {isFinished ? <Baseline/> : <TypeText/>}
    </div>
  )
}

export default Container