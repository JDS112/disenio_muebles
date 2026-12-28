import express from "express"
import { rateLimit } from "express-rate-limit"
import { register, login, logout, me, getAllUsers, updateUser, deleteUser} from "../controllers/user.controller.js"
import { auth } from "../middlewares/auth.js"
const router = express.Router()

const limiteLogin = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    skipSuccessfulRequests: true,
    message: {error: "Demasiados intentos. Proba de nuevo en 15 minutos"},
})

router.post("/login", limiteLogin, login)

router.post("/logout", logout)

router.get("/me", auth(), me)

router.post("/register", auth("admin"), register)

router.get("/users", auth("admin", "jefeCarpintero"), getAllUsers);

router.put("/users/:uid", auth("admin"), updateUser);

router.delete("/users/:uid", auth("admin"), deleteUser);

export default router;
