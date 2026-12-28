import { useContext } from "react"
import NavBar from "../../components/NavBar"
import TablaClientes from "../../components/TablaClientes"
import ModalCliente from "../../components/ModalCliente"
import { AppContext } from "../../context/AppContext"
import MenuUsuario from "../../components/MenuUsuario"
import ModalClienteEdit from "../../components/ModalClienteEdit"
function ClientePage() {
  const context = useContext(AppContext)
  return (
    <div className="flex flex-row">
      <div className="">
        <NavBar/>
      </div>
      <div className="bg-[rgb(43,45,49)] w-screen h-screen">
      <div className="">
            <nav className="w-full bg-[rgb(30,31,34)] text-white p-2 flex justify-between items-center shadow-xl relative">
            <h1 className=" text-white text-2xl text-center my-2 w-full animate-pulse">Clientes</h1>
            <MenuUsuario/>
            </nav>
        </div>
        <div className="p-4">
          <button className="p-4 text-white bg-green-600 hover:bg-green-500 hover:scale-105 duration-300 rounded-xl mb-2" onClick={()=> context.setOpen(true)}>Añadir Cliente</button>
          <ModalCliente/>
          <ModalClienteEdit/>
          <TablaClientes/>
        </div>
      </div>
    </div>
  )
}

export default ClientePage