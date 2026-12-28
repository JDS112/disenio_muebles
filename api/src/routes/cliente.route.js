import express from "express"
import {getClientes, addCliente, deleteCliente, updateCliente} from "../controllers/cliente.controller.js"
import { auth } from "../middlewares/auth.js"
const router = express.Router()

router.get("/getClientes", auth("admin", "recepcionista"), getClientes);

router.post("/addCliente", auth("admin", "recepcionista"), addCliente);

router.delete("/deleteCliente/:uid", auth("admin"), deleteCliente);

router.put("/updateCliente/:uid", auth("admin"), updateCliente);

export default router
