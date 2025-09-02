import React, { useContext } from "react"
import { AppContext } from "./AppContext";

export interface MemoCompProps {
    num: number;
    setNum: (num: number) => void
}
export const MemoComp = React.memo(() => {
    const {num,setNum}=useContext(AppContext)
    console.log("Inside MemoComp",num)
    return (<div>
        <label>Set Number:</label>
        <input type="number"
            onChange={(e) => setNum && setNum(Number(e.target.value))}
            value={num} />
    </div>)
})