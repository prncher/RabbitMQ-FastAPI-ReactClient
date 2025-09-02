/* eslint-disable react-refresh/only-export-components */
import React from "react";


interface AppContextProviderProps {
    children: React.ReactNode
}

interface AppContextProviderValues {
    num:number;
    setNum?:(num:number)=>void
}

const init:AppContextProviderValues = {
    num:0
}
export const AppContext = React.createContext<Partial<AppContextProviderValues>>(init)


export const AppContextProvider = (props: AppContextProviderProps) => {
    const [values,setValue] = React.useState<AppContextProviderValues>({...init,
        setNum:(num)=>{
            console.log("Inside context provider setNum")
            setValue({...values,num})
        }
    })
    return <AppContext.Provider value={values}>
        Num:{values.num}
        {props.children}
    </AppContext.Provider>
}