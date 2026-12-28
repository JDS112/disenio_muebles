import ListaPedidos from "../components/ListaPedidos"
import MenuUsuario from "../components/MenuUsuario"
function JefePage() {
  return (
    <div className="bg-[rgb(49,51,56)] h-screen w-screen">
        <div className="">
            <nav className="w-screen bg-[rgb(30,31,34)] text-white p-2 flex justify-between items-center shadow-xl relative">
            <h1 className=" text-white text-2xl text-center my-2 w-full">Pedidos Pendientes</h1>
            <MenuUsuario/>
            </nav>
        </div>
        <ListaPedidos/>
    </div>
  )
}

export default JefePage