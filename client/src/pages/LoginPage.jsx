import {useContext, useState} from "react"
import {Navigate} from "react-router-dom"
import {useForm} from "react-hook-form"
import sillon from "../assets/mueble.gif"
import {loginReq} from "../api/userApi.js"
import {mensajeError} from "../api/axios.js"
import {INICIO} from "../components/RutaPrivada.jsx"
import {AppContext} from "../context/AppContext.jsx"

const CAMPOS = [
  {nombre: "email", etiqueta: "Correo electrónico", type: "email", autoComplete: "username", falta: "Escribí tu correo"},
  {nombre: "password", etiqueta: "Contraseña", type: "password", autoComplete: "current-password", falta: "Escribí tu contraseña"},
]

function LoginPage() {
  const {user, setUser} = useContext(AppContext)
  const [error, setError] = useState("")
  const {register, handleSubmit, formState: {errors, isSubmitting}} = useForm()
  const entrar = async datos => {
    setError("")
    try {
      setUser((await loginReq(datos)).data)
    } catch (error) {
      setError(mensajeError(error))
    }
  }
  if (user) return <Navigate to={INICIO[user.rol]} replace/>
  return (
    <main className="flex min-h-dvh items-center justify-center bg-marca sm:p-6">
      <div className="flex w-full max-w-4xl overflow-hidden bg-fondo max-sm:min-h-dvh max-sm:items-center sm:rounded-lg sm:shadow-[0_24px_60px_rgb(70_55_0/0.35)]">
        <div className="w-full p-6 sm:p-10 md:w-[55%]">
          <img src="/icono.svg" alt="" className="mb-6 h-14 w-14"/>
          <h1 className="text-3xl font-semibold tracking-tight">Diseño de Muebles</h1>
          <p className="mb-8 mt-2 text-tenue">Iniciá sesión para ver los pedidos del taller.</p>
          <form onSubmit={handleSubmit(entrar)} noValidate className="space-y-5">
            {CAMPOS.map(({nombre, etiqueta, falta, ...props}) => (
              <div key={nombre}>
                <label htmlFor={nombre} className="mb-1.5 block text-sm font-semibold text-tenue">{etiqueta}</label>
                <input id={nombre} {...props} className="campo" aria-invalid={!!errors[nombre]} aria-describedby={errors[nombre] ? `${nombre}-error` : undefined} {...register(nombre, {required: falta})}/>
                {errors[nombre] && <p id={`${nombre}-error`} className="mt-1 text-sm text-peligro-claro">{errors[nombre].message}</p>}
              </div>
            ))}
            {error && <p role="alert" className="text-sm text-peligro-claro">{error}</p>}
            <button type="submit" disabled={isSubmitting} className="boton-accion min-h-11 w-full text-base">{isSubmitting ? "Entrando…" : "Iniciar sesión"}</button>
          </form>
        </div>
        <img src={sillon} alt="" className="hidden w-[45%] object-cover object-left-bottom md:block motion-reduce:!hidden"/>
      </div>
    </main>
  )
}

export default LoginPage
