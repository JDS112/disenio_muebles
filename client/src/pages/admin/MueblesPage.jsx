import { useContext } from "react"
import TablaMuebles from '../../components/TablaMuebles'
import NavBar from '../../components/NavBar'
import ModalMueble from '../../components/ModalMueble'
import { AppContext } from '../../context/AppContext'
import ModalMuebleEdit from '../../components/ModalMuebleEdit'
import MenuUsuario from "../../components/MenuUsuario"
function MueblesPage() {

  const context = useContext(AppContext)
  return (
    <div className="flex flex-row">
      <div className="">
        <NavBar/>
      </div>
      <div className="bg-[rgb(43,45,49)] w-screen h-screen">
      <div className="">
            <nav className="w-full bg-[rgb(30,31,34)] text-white p-2 flex justify-between items-center shadow-xl relative">
            <h1 className=" text-white text-2xl text-center my-2 w-full animate-pulse">Muebles</h1>
            <MenuUsuario/>
            </nav>
        </div>
        <div className="p-4">
            <button className="p-4 text-white bg-green-600 hover:bg-green-500 hover:scale-105 duration-300 rounded-xl mb-2"onClick={()=> context.setIsOpen(true) }>Añadir Mueble</button>
            <ModalMueble/>
            <ModalMuebleEdit/>
            <TablaMuebles/>
        </div>
      </div>
    </div>
  )
}

export default MueblesPage