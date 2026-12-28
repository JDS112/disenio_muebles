import express from "express"

import {getPedidos, addPedido, deletePedido, updatePedido, asignarPedido, finalizarPedido} from "../controllers/pedido.controller.js"
import { auth } from "../middlewares/auth.js"

const router = express.Router()

router.get('/getPedidos', auth("admin", "jefeCarpintero", "carpintero", "carpinteroLabrado"), getPedidos)

router.post("/addPedido", auth("admin", "recepcionista"), addPedido)

router.delete("/deletePedido/:nroPedido", auth("admin"), deletePedido)

router.put("/updatePedido/:nroPedido", auth("admin"), updatePedido)

router.put("/asignarPedido/:nroPedido", auth("admin", "jefeCarpintero"), asignarPedido)

router.put("/finalizarPedido/:nroPedido", auth("carpintero", "carpinteroLabrado"), finalizarPedido)

export default router
