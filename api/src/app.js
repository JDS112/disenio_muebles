import express from "express"
import cors from "cors"
import cookieParser from "cookie-parser"
import userRoutes from "./routes/user.route.js"
import muebleRoutes from "./routes/mueble.route.js"
import clienteRoutes from "./routes/cliente.route.js"
import pedidoRoutes from "./routes/pedido.route.js"

const app = express()
app.use(cors({credentials: true, origin: process.env.CLIENT_URL || 'http://localhost:5173'}))
app.use(express.json())
app.use(cookieParser())
app.use("/api", userRoutes)
app.use("/api", muebleRoutes)
app.use("/api", clienteRoutes)
app.use("/api", pedidoRoutes)
app.use((error, req, res, next) => {
    if (error.status && error.status < 500) return res.status(error.status).json({ error: "Pedido invalido" })
    console.error(error)
    res.status(500).json({ error: "Error del servidor" })
})

export default app
