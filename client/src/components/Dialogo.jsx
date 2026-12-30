/* eslint-disable react/prop-types */
import {useEffect, useId, useRef, useState} from "react"
import {mensajeError} from "../api/axios.js"
import Icono from "./Icono.jsx"

// Se monta al abrir y se desmonta al cerrar: el <dialog> nativo se ocupa del foco y de Escape.
export function Dialogo({titulo, alCerrar, children}) {
  const ref = useRef(null)
  const id = useId()
  useEffect(() => {
    const dialogo = ref.current
    dialogo.showModal()
    return () => dialogo.close()
  }, [])
  return (
    <dialog ref={ref} aria-labelledby={id} onCancel={e => { e.preventDefault(); alCerrar() }} className="m-auto max-h-[92dvh] w-[calc(100%-2rem)] max-w-xl overflow-y-auto rounded-lg bg-fondo p-0 text-cuerpo shadow-[0_16px_40px_rgb(0_0_0/0.45)]">
      <header className="flex items-center justify-between gap-4 py-4 pl-6 pr-4">
        <h2 id={id} className="text-xl font-semibold">{titulo}</h2>
        <button type="button" className="boton-icono" aria-label="Cerrar" onClick={alCerrar}><Icono nombre="cerrar"/></button>
      </header>
      {children}
    </dialog>
  )
}

export function PieDialogo({error, children}) {
  return (
    <>
      {error && <p role="alert" className="px-6 pb-4 text-sm text-peligro-claro">{error}</p>}
      <footer className="flex flex-wrap justify-end gap-3 bg-panel px-6 py-4">{children}</footer>
    </>
  )
}

export function Confirmar({titulo, children, accion, peligro, alConfirmar, alCerrar}) {
  const [error, setError] = useState("")
  const [enviando, setEnviando] = useState(false)
  const confirmar = async () => {
    setEnviando(true)
    setError("")
    try {
      await alConfirmar()
      alCerrar()
    } catch (error) {
      setError(mensajeError(error))
      setEnviando(false)
    }
  }
  return (
    <Dialogo titulo={titulo} alCerrar={alCerrar}>
      <p className="max-w-prose px-6 pb-6">{children}</p>
      <PieDialogo error={error}>
        <button type="button" className="boton-suave" onClick={alCerrar}>Cancelar</button>
        <button type="button" className={peligro ? "boton-peligro" : "boton-accion"} disabled={enviando} onClick={confirmar}>{accion}</button>
      </PieDialogo>
    </Dialogo>
  )
}
