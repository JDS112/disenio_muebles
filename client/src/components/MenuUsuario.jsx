import {useContext, useState} from "react"
import iconUser from "../assets/User.png"
import {AppContext} from "../context/AppContext.jsx"
import {logoutReq} from "../api/userApi.js"
import {mostrarError} from "../api/axios.js"
function MenuUsuario() {
  const [open, setOpen] = useState(false)
  const {user, setUser} = useContext(AppContext)
  const cerrarSesion = async () => {
    try {
      await logoutReq()
      setUser(null)
    } catch (error) {
      mostrarError(error)
    }
  }
  return (
    <>
      <button aria-label="Menu de usuario" aria-expanded={open} className="p-2 hover:bg-[rgb(43,45,49)] rounded-lg duration-300 hover:scale-105" onClick={()=> setOpen(!open)}>
        <img src={iconUser} alt="" className="h-10" />
      </button>
      {
        open && (
          <div className="absolute right-0 top-full bg-[rgb(49,51,56)] p-4 text-white rounded-md shadow-lg z-50">
            <div className="w-full border-b-2 border-gray-400">
              <h1 className="p-2 rounded-md w-full"><span className="font-bold">Nombre: </span>{user.username}</h1>
              <p className="p-2 text-gray-200"><span className="font-bold">Email: </span>{user.email}</p>
              <p className="p-2 text-gray-200"><span className="font-bold">Rol: </span>{user.rol}</p>
            </div>
            <button className="p-2 mt-2 w-full hover:bg-red-600 rounded-lg duration-300 hover:scale-95" onClick={cerrarSesion}>Cerrar sesion</button>
          </div>
        )
      }
    </>
  )
}

export default MenuUsuario
