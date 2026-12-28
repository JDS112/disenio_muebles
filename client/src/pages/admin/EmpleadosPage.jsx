import { useContext } from "react"
import NavBar from "../../components/NavBar"
import TablaEmpleados from "../../components/TablaEmpleados"
import ModalEmpleado from "../../components/ModalEmpleado"
import { AppContext } from "../../context/AppContext"
import ModalEmpleadoEdit from "../../components/ModalEmpleadoEdit"
import MenuUsuario from "../../components/MenuUsuario"
function EmpleadosPage() {
  const appContext = useContext(AppContext)
  return (
    <div className="flex flex-row">
      <div className="">
        <NavBar/>
      </div>
      <div className="bg-[rgb(43,45,49)] w-screen h-screen">
      <div className="">
            <nav className="w-full bg-[rgb(30,31,34)] text-white p-2 flex justify-between items-center shadow-xl relative">
            <h1 className=" text-white text-2xl text-center my-2 w-full animate-pulse">Empleados</h1>
            <MenuUsuario/>
            </nav>
        </div>
        <div className="px-4">
            <button className="p-4 text-white bg-green-600 hover:bg-green-500 hover:scale-105 duration-300 rounded-xl my-2" onClick={
              () => appContext.setIsOpen(true)
            }>Añadir Empleado</button>
            <ModalEmpleado/>
            <TablaEmpleados/>
            <ModalEmpleadoEdit/>
        </div>
      </div>
    </div>
  )
}

export default EmpleadosPage