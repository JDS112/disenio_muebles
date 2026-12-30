/* eslint-disable react/prop-types */
function Consulta({consulta, children}) {
  if (consulta.isLoading) {
    return (
      <div role="status" className="space-y-3 p-4 sm:p-6">
        <span className="sr-only">Cargando…</span>
        {["w-3/4", "w-2/3", "w-4/5", "w-1/2"].map(ancho => (
          <div key={ancho} className="flex animate-pulse items-center gap-4 py-2">
            <div className="h-10 w-10 rounded-full bg-realce"/>
            <div className={`h-4 rounded bg-realce ${ancho}`}/>
          </div>
        ))}
      </div>
    )
  }
  if (consulta.isError) {
    return (
      <div role="alert" className="p-4 sm:p-6">
        <p className="mb-4">No se pudieron cargar los datos. Revisá la conexión y probá de nuevo.</p>
        <button className="boton-suave" onClick={() => consulta.refetch()}>Reintentar</button>
      </div>
    )
  }
  return children(consulta.data.data)
}

export default Consulta
