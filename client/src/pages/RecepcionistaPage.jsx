import { useContext } from "react"
import MenuUsuario from "../components/MenuUsuario"
import iconPedido from "../assets/Pedidos.svg"
import { AppContext } from "../context/AppContext";
import ModalPedido from "../components/ModalPedido"
import ModalCliente from "../components/ModalCliente"
function RecepcionistaPage() {
  const context = useContext(AppContext)
  
  return (
    <div className="bg-[rgb(43,45,49)] h-screen w-screen">
      <div>
        <nav className="w-screen bg-[rgb(30,31,34)] flex justify-end rounded-b-xl relative">
          <div className="flex items-center">
            <button className="p-2 rounded-lg flex items-center text-white hover:bg-green-600 duration-300 mr-2" onClick={()=> context.setIsOpen(true)}>
              <img src={iconPedido} className="h-10" />
              Añadir Pedido
            </button>
            <button className="p-2 rounded-lg flex items-center text-white hover:bg-green-600 duration-300 mr-[40vw]" onClick={()=> context.setOpen(true)}>
              <img src={iconPedido} className="h-10" />
              Añadir Cliente
            </button>
          </div>
          <div className="flex justify-end ">
            <MenuUsuario/>
          </div>
        </nav>
      </div>
      <ModalPedido/>
      <ModalCliente/>
    </div>
  );
}

export default RecepcionistaPage;
