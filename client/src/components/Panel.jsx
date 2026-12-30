/* eslint-disable react/prop-types */
import {useContext, useEffect, useState} from "react"
import {Link, NavLink, useLocation} from "react-router-dom"
import {AppContext} from "../context/AppContext.jsx"
import {logoutReq} from "../api/userApi.js"
import {mensajeError} from "../api/axios.js"
import {ROLES} from "../formato.js"
import Avatar from "./Avatar.jsx"
import Equipo from "./Equipo.jsx"
import Icono from "./Icono.jsx"

const SECCIONES = {
  admin: [
    ["/admin/inicio", "Inicio", "inicio"],
    ["/admin/pedido", "Pedidos", "pedido"],
    ["/admin/mueble", "Muebles", "mueble"],
    ["/admin/cliente", "Clientes", "cliente"],
    ["/admin/empleado", "Empleados", "equipo"],
  ],
  recepcionista: [
    ["/recepcionista", "Clientes", "cliente"],
    ["/recepcionista/muebles", "Muebles", "mueble"],
  ],
  jefeCarpintero: [["/jefe", "Pedidos", "pedido"]],
  carpintero: [["/carpintero", "Mis pedidos", "pedido"]],
  carpinteroLabrado: [["/carpintero", "Mis pedidos", "pedido"]],
}

function Usuario() {
  const {user, setUser, avisar} = useContext(AppContext)
  const salir = async () => {
    try {
      await logoutReq()
      setUser(null)
    } catch (error) {
      avisar(mensajeError(error), true)
    }
  }
  return (
    <div className="flex items-center gap-2 bg-[#232428] px-2 py-2">
      <Avatar nombre={user.username} uid={user.uid}/>
      <div className="min-w-0 flex-1 leading-tight" title={user.email}>
        <p className="truncate text-sm font-semibold text-titulo">{user.username}</p>
        <p className="truncate text-xs text-tenue">{ROLES[user.rol]}</p>
      </div>
      <button className="boton-icono" aria-label="Cerrar sesión" title="Cerrar sesión" onClick={salir}><Icono nombre="salir"/></button>
    </div>
  )
}

// canales: {id, nombre, cantidad?}. El elegido viaja en la URL (?ver=) para que funcione el boton Atras.
function Panel({titulo, canales, canal, acciones, equipo, pie, children}) {
  const {user} = useContext(AppContext)
  const {pathname, search} = useLocation()
  const [abierto, setAbierto] = useState(null)
  useEffect(() => setAbierto(null), [pathname, search])
  useEffect(() => {
    if (!abierto) return
    const alPulsar = e => e.key === "Escape" && setAbierto(null)
    window.addEventListener("keydown", alPulsar)
    return () => window.removeEventListener("keydown", alPulsar)
  }, [abierto])
  const alternar = cual => setAbierto(abierto === cual ? null : cual)
  const actual = canales.find(c => c.id === canal)

  return (
    <div className="flex h-dvh overflow-hidden">
      <a href="#contenido" className="boton-accion sr-only z-50 focus:not-sr-only focus:!absolute focus:left-2 focus:top-2 focus:!inline-flex focus:!px-4">Ir al contenido</a>
      {abierto && <button aria-label="Cerrar panel" tabIndex={-1} className={`fixed inset-0 z-20 bg-black/60 ${abierto === "equipo" ? "xl:hidden" : "lg:hidden"}`} onClick={() => setAbierto(null)}/>}

      <div id="navegacion" className={`flex shrink-0 transition-[transform,visibility] duration-200 ease-out max-lg:fixed max-lg:inset-y-0 max-lg:left-0 max-lg:z-30 ${abierto === "menu" ? "" : "max-lg:invisible max-lg:-translate-x-full"}`}>
        <nav aria-label="Secciones" className="flex w-[72px] flex-col items-center gap-2 overflow-y-auto bg-barra py-3">
          <img src="/icono.svg" alt="Diseño de Muebles" className="h-12 w-12 shrink-0"/>
          <span className="my-1 h-0.5 w-8 shrink-0 rounded bg-linea"/>
          {SECCIONES[user.rol].map(([ruta, nombre, icono]) => (
            <NavLink key={ruta} to={ruta} end className="group relative flex w-full shrink-0 flex-col items-center gap-1 focus-visible:outline-offset-[-2px]">
              {({isActive}) => (
                <>
                  <span className={`absolute left-0 top-6 w-1 -translate-y-1/2 rounded-r bg-titulo transition-[height] duration-200 ${isActive ? "h-10" : "h-0 group-hover:h-5"}`}/>
                  <span className={`flex h-12 w-12 items-center justify-center transition-[border-radius,background-color] duration-200 ${isActive ? "rounded-2xl bg-accion text-white" : "rounded-3xl bg-fondo text-cuerpo group-hover:rounded-2xl group-hover:bg-accion group-hover:text-white"}`}><Icono nombre={icono} className="h-6 w-6"/></span>
                  <span className={`text-[11px] leading-tight ${isActive ? "font-semibold text-titulo" : "text-tenue"}`}>{nombre}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>
        <div className="flex w-60 flex-col bg-panel">
          <p className="flex h-14 shrink-0 items-center border-b border-barra px-4 font-semibold text-titulo">Diseño de Muebles</p>
          <nav aria-label={`Filtros de ${titulo}`} className="flex-1 overflow-y-auto px-2 py-4">
            <p className="mb-1 px-2 text-sm font-semibold text-tenue">{titulo}</p>
            <ul className="space-y-0.5">
              {canales.map(({id, nombre, cantidad}) => (
                <li key={id}>
                  <Link to={id ? `?ver=${encodeURIComponent(id)}` : pathname} aria-current={id === canal ? "page" : undefined} className={`flex min-h-9 items-center gap-2 rounded px-2 transition-colors duration-150 ${id === canal ? "bg-linea font-medium text-titulo" : "text-tenue hover:bg-realce hover:text-cuerpo"}`}>
                    <Icono nombre="canal" className="h-4 w-4"/>
                    <span className="min-w-0 flex-1 truncate">{nombre}</span>
                    {cantidad > 0 && <span className="text-sm tabular-nums">{cantidad}</span>}
                  </Link>
                </li>
              ))}
            </ul>
            {pie}
          </nav>
          <Usuario/>
        </div>
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 shrink-0 items-center gap-2 border-b border-barra px-2 sm:px-4 lg:pl-6">
          <button className="boton-icono lg:hidden" aria-label="Abrir menú" aria-expanded={abierto === "menu"} aria-controls="navegacion" onClick={() => alternar("menu")}><Icono nombre="menu"/></button>
          <h1 className="min-w-0 flex-1 truncate text-lg font-semibold">{actual.nombre}</h1>
          {acciones}
          {equipo && <button className="boton-icono xl:hidden" aria-label="Ver carpinteros" aria-expanded={abierto === "equipo"} aria-controls="equipo" onClick={() => alternar("equipo")}><Icono nombre="equipo"/></button>}
        </header>
        <div className="flex min-h-0 flex-1">
          <main id="contenido" tabIndex={-1} className="relative min-w-0 flex-1 overflow-y-auto pb-8 focus:outline-none">{children}</main>
          {equipo && (
            <aside id="equipo" aria-label="Carpinteros" className={`w-60 shrink-0 bg-panel transition-[transform,visibility] duration-200 ease-out max-xl:fixed max-xl:inset-y-0 max-xl:right-0 max-xl:z-30 ${abierto === "equipo" ? "" : "max-xl:invisible max-xl:translate-x-full"}`}>
              <Equipo/>
            </aside>
          )}
        </div>
      </div>
    </div>
  )
}

export default Panel
