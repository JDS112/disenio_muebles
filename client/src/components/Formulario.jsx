/* eslint-disable react/prop-types */
import {useId, useState} from "react"
import {useForm} from "react-hook-form"
import {mensajeError} from "../api/axios.js"
import {Dialogo, PieDialogo} from "./Dialogo.jsx"

function Campo({campo, register, error}) {
  const id = useId()
  const {nombre, etiqueta, opciones, reglas, ancho, ...props} = campo
  const comunes = {
    id,
    className: "campo",
    "aria-invalid": !!error,
    "aria-describedby": error ? `${id}-error` : undefined,
    ...register(nombre, {required: "Completá este campo", ...reglas}),
  }
  return (
    <div className={ancho ? "sm:col-span-2" : ""}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-tenue">{etiqueta}</label>
      {opciones
        ? <select {...comunes}>{opciones.map(([valor, texto]) => <option key={valor} value={valor}>{texto}</option>)}</select>
        : <input type="text" {...props} {...comunes}/>}
      {error && <p id={`${id}-error`} className="mt-1 text-sm text-peligro-claro">{error.message}</p>}
    </div>
  )
}

function Formulario({titulo, campos, valores, accion, alGuardar, alCerrar}) {
  const [error, setError] = useState("")
  const {register, handleSubmit, formState: {errors, isSubmitting}} = useForm({defaultValues: valores})
  const enviar = async datos => {
    setError("")
    try {
      await alGuardar(datos)
      alCerrar()
    } catch (error) {
      setError(mensajeError(error))
    }
  }
  return (
    <Dialogo titulo={titulo} alCerrar={alCerrar}>
      <form onSubmit={handleSubmit(enviar)} noValidate>
        <div className="grid gap-x-4 gap-y-5 px-6 pb-6 sm:grid-cols-2">
          {campos.map(campo => <Campo key={campo.nombre} campo={campo} register={register} error={errors[campo.nombre]}/>)}
        </div>
        <PieDialogo error={error}>
          <button type="button" className="boton-suave" onClick={alCerrar}>Cancelar</button>
          <button type="submit" className="boton-accion" disabled={isSubmitting}>{isSubmitting ? "Guardando…" : accion}</button>
        </PieDialogo>
      </form>
    </Dialogo>
  )
}

export default Formulario
