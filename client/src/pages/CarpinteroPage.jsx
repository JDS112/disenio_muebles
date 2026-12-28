import MenuUsuario from "../components/MenuUsuario"
import PedidosCarpintero from "../components/PedidosCarpintero"
function CarpinteroPage() {
  return (
    <div className="bg-[rgb(43,45,49)] w-screen h-screen relative">
        <div className="">
            <nav className="w-screen bg-[rgb(30,31,34)] text-white p-2 flex justify-between items-center shadow-xl relative">
            <h1 className=" text-white text-2xl text-center my-2 w-full">Pedidos a Realizar</h1>
            <MenuUsuario/>
            </nav>
        </div>
        <PedidosCarpintero/>
    </div>
  )
}

export default CarpinteroPage