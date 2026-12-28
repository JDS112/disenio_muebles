import app from "./app.js"
import {connect} from "./db.js"

for (const variable of ["MONGO_URI", "JWT_SECRET"]) {
    if (!process.env[variable]) {
        console.error(`Falta ${variable}. Copia .env.example a .env y completalo.`)
        process.exit(1)
    }
}

await connect()
console.log("La conexion se realizo con exito")
const port = process.env.PORT || 3000
app.listen(port, () => console.log("Servidor escuchando en el puerto "+port))
