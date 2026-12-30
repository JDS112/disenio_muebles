/* eslint-disable react/prop-types */
import {useCallback, useEffect, useState, createContext} from "react"
import {useQueryClient} from "react-query"
import {getMe} from "../api/userApi.js"

export const AppContext = createContext()
export default function AppContextProvider({children}) {
    // undefined: todavia no se sabe si hay sesion; null: no hay
    const [user, setUser] = useState()
    const [aviso, setAviso] = useState(null)
    const queryClient = useQueryClient()
    const avisar = useCallback((texto, esError = false) => setAviso({texto, esError}), [])
    useEffect(() => {
        getMe().then(res => setUser(res.data)).catch(() => setUser(null))
    }, [])
    useEffect(() => {
        // Al salir se descartan los datos cargados por el usuario anterior.
        if (user === null) queryClient.clear()
    }, [user, queryClient])
    useEffect(() => {
        if (!aviso) return
        const espera = setTimeout(() => setAviso(null), 5000)
        return () => clearTimeout(espera)
    }, [aviso])
    return (
        <AppContext.Provider value={{user, setUser, avisar}}>
            {children}
            <div role="status" className="pointer-events-none fixed inset-x-4 bottom-6 z-40 flex justify-center">
                {aviso && <p className={`rounded px-4 py-3 font-medium text-white shadow-[0_8px_24px_rgb(0_0_0/0.4)] ${aviso.esError ? "bg-peligro" : "bg-[#1a7044]"}`}>{aviso.texto}</p>}
            </div>
        </AppContext.Provider>
    )
}
