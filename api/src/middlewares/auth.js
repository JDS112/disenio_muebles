import jwt from "jsonwebtoken"
import userModel from "../models/user.js"

// Sin roles, alcanza con tener la sesion iniciada.
export const auth = (...roles) => async (req, res, next) => {
    let id
    try {
        id = jwt.verify(req.cookies.token, process.env.JWT_SECRET).id
    } catch {
        return res.status(401).json({ error: "Inicia sesion para continuar" })
    }
    try {
        // Se consulta la base en cada pedido para que borrar un usuario o cambiarle el rol tenga efecto inmediato.
        const user = await userModel.findById(id)
        if (!user) return res.status(401).json({ error: "Inicia sesion para continuar" })
        if (roles.length && !roles.includes(user.rol)) {
            return res.status(403).json({ error: "No tenes permiso para hacer esto" })
        }
        req.user = user
        next()
    } catch (error) {
        next(error)
    }
}
