export const responderError = (res, error, mensaje) => {
    if (error.name === "ValidationError" || error.name === "CastError") {
        return res.status(400).json({ error: "Datos invalidos" })
    }
    console.error(error)
    res.status(500).json({ error: mensaje })
}
