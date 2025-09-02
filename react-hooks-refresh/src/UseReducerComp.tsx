import { useReducer, useState } from "react"

type Verbs = 'ADD' | 'SUBTRACT' | 'MULTIPLY'
interface Action {
    verb: Verbs;
    payLoad: number;
}

const dispatchFn = (state: number, action: Action) => {
    switch (action.verb) {
        case 'ADD':
            return state + action.payLoad
        case 'SUBTRACT':
            return state - action.payLoad
        case 'MULTIPLY':
            return state * action.payLoad
        default:
            return state
    }
}
export const UseReducerComp = () => {
    const [s, d] = useReducer(dispatchFn, 1)
    const [inp, setInput] = useState(0)
    return <>
        <input
            type='number'
            onChange={(e) => setInput(Number(e.target.value))}
            value={inp} />
        <div style={{ display: 'flex', gap: '2px' }}>
            <input type='button' onClick={() => d({ payLoad: inp, verb: 'ADD' })} value="ADD" />
            <input type='button' onClick={() => d({ payLoad: inp, verb: 'SUBTRACT' })} value="SUBTRACT" />
            <input type='button' onClick={() => d({ payLoad: inp, verb: 'MULTIPLY' })} value="MULTIPLY" />
        </div>
        <div>Output:{s}</div>
    </>
}