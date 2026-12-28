import {useState, useEffect, createContext} from "react"
import {useQueryClient} from "react-query"
import {getMe} from "../api/userApi.js"

export const  AppContext = createContext();
export default function AppContextProvider({children}){
    const [isOpen, setIsOpen ] = useState(false)
    const [open, setOpen] = useState(false)
    const [object, setObject] = useState({})
    // undefined: todavia no se sabe si hay sesion; null: no hay
    const [user, setUser] = useState()
    const queryClient = useQueryClient()
    useEffect(() => {
        getMe().then(res => setUser(res.data)).catch(() => setUser(null))
    }, [])
    useEffect(() => {
        // Al salir se descartan los datos cargados por el usuario anterior.
        if (user === null) queryClient.clear()
    }, [user, queryClient])
    return (
        <AppContext.Provider value={{isOpen, setIsOpen, object, setObject, open , setOpen, user,setUser}}>
            {children}
        </AppContext.Provider>
    )
}