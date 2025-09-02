import { useContext, useMemo, useState } from "react"
import { AppContext } from "./AppContext"

export interface UseMemoProps {
    input:number
}

export const UseMemoComp = () => {
    const {num}=useContext(AppContext)
    const [numb,setNum] = useState(0)
    
    const memoized = useMemo(() => {
        console.log(numb)
        return num ? num+ numb:numb
    },[numb, num])

    return <>
        <input type="number" onChange={(e)=>setNum(Number(e.target.value))} value={numb} />
        memoized:{memoized}
    </>
}