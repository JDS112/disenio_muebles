/* eslint-disable react/prop-types */
import {useContext} from "react"
import {useQueryClient} from "react-query"
import {AppContext} from "../context/AppContext.jsx"
import {Confirmar} from "./Dialogo.jsx"

function Eliminar({tipo, nombre, borrar, alCerrar}) {
  const cache = useQueryClient()
  const {avisar} = useContext(AppContext)
  return (
    <Confirmar titulo={`Eliminar ${tipo}`} accion={`Eliminar ${tipo}`} peligro alCerrar={alCerrar} alConfirmar={async () => {
      await borrar()
      cache.invalidateQueries()
      avisar(`Se eliminó ${nombre}`)
    }}>
      Vas a eliminar <strong className="break-words text-titulo">{nombre}</strong>. No se puede deshacer.
    </Confirmar>
  )
}

export default Eliminar
