import express from "express"
import {addMueble, getMuebles, updateMueble, deleteMueble} from "../controllers/mueble.controller.js"
import { auth } from "../middlewares/auth.js"

const router = express.Router()

router.post("/addMueble", auth("admin"), addMueble)

router.get("/getMuebles", auth("admin", "recepcionista"), getMuebles)

router.put("/updateMueble/:uid", auth("admin"), updateMueble)

router.delete("/deleteMueble/:uid", auth("admin"), deleteMueble)


export default router
