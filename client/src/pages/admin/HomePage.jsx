import NavBar from "../../components/NavBar"
import MenuUsuario from "../../components/MenuUsuario"
function HomePage() {
  return (
    <div className="flex flex-row">
      <div className="">
        <NavBar/>
      </div>
      <div className="bg-[rgb(43,45,49)] w-screen h-screen">
        <div className="">
            <nav className="w-full bg-[rgb(30,31,34)] text-white p-2 flex justify-between items-center shadow-xl relative">
            <h1 className=" text-white text-2xl text-center my-2 w-full animate-pulse">Inicio</h1>
            <MenuUsuario/>
            </nav>
        </div>
        <div className="w-full my-[40vh] text-zinc-300 flex flex-col items-center">
            <h1 className="text-3xl">Proyecto Diseño de muebles</h1>
            <hr className="w-[20vw] my-2" />
            <h2 className="text-xl">Proyecto desarrollado por: John Soliz</h2>
        </div>
      </div>
    </div>
  )
}

export default HomePage