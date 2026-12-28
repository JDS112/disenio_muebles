import userModel from "../models/user.js"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import {responderError} from "../errores.js"

const DURACION = 8 * 60 * 60 * 1000
const cookie = () => ({
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
})
const passwordValida = password => typeof password === "string" && password.length >= 8

const captchaValido = async token => {
    if (!process.env.RECAPTCHA_SECRET) return true
    if (typeof token !== "string") return false
    const respuesta = await fetch("https://www.google.com/recaptcha/api/siteverify", {
        method: "POST",
        body: new URLSearchParams({ secret: process.env.RECAPTCHA_SECRET, response: token }),
    })
    return (await respuesta.json()).success === true
}

export const login = async (req, res) => {
    const {email, password, captcha} = req.body
    try{
        if (typeof email !== "string" || typeof password !== "string") {
            return res.status(400).json({error: "Email y contraseña son requeridos"})
        }
        if (!await captchaValido(captcha)) {
            return res.status(400).json({error: "Verifica el CAPTCHA"})
        }
        const userFound = await userModel.findOne({email})
        if (!userFound || !await bcrypt.compare(password, userFound.password)) {
            return res.status(401).json({error: "Email o contraseña incorrectos"})
        }

        const token = jwt.sign({id: userFound.id}, process.env.JWT_SECRET, {expiresIn: DURACION / 1000})
        res.cookie("token", token, {...cookie(), maxAge: DURACION})
        res.json(userFound)
    }catch(error){
        responderError(res, error, "Error al iniciar sesion")
    }
}

export const logout = (req, res) => {
    res.clearCookie("token", cookie())
    res.json({message: "Sesion cerrada"})
}

export const me = (req, res) => res.json(req.user)

export const register = async(req, res) => {
    try {
        const {username,email, password,rol, estado} = req.body;
        if (!passwordValida(password)) {
            return res.status(400).json({error: "La contraseña debe tener al menos 8 caracteres"})
        }
        if (await userModel.findOne({email})) {
            return res.status(409).json({error: "Ya existe un usuario con ese email"})
        }
        const newUser = new userModel({
            uid: await userModel.generateCustomId(),    
            username: username,
            email: email,
            password: await bcrypt.hash(password,10),
            rol: rol,
            estado: estado,
        })
        const userSaved = await newUser.save()

        res.status(201).json(userSaved)
    } catch (error) {
        responderError(res, error, "Error al crear el usuario")
    }
}
export const getAllUsers = async(req, res) => {
    try {
        const users = await userModel.find()
        res.json(users);
    } catch (error) {
        responderError(res, error, "Error al obtener los usuarios")
    }
}

export const deleteUser = async (req, res) => {
    const uid = req.params.uid;

    try {
        const user = await userModel.findOneAndDelete({ uid: uid });  
        if (!user) {
            return res.status(404).json({ error: "Usuario no encontrado" });
        }

        res.json({ message: "Usuario eliminado correctamente" });
    } catch (error) {
        responderError(res, error, "Error al eliminar el usuario")
    }
};

export const updateUser = async (req, res) => {
    const uid = req.params.uid;
    const { username, email, password, rol, estado } = req.body;
  
    try {
        const user = await userModel.findOne({ uid: uid });
  
        if (!user) {
            return res.status(404).json({ error: "Usuario no encontrado" });
        }
        if (password && !passwordValida(password)) {
            return res.status(400).json({error: "La contraseña debe tener al menos 8 caracteres"})
        }
        if (email && email !== user.email && await userModel.findOne({email})) {
            return res.status(409).json({error: "Ya existe un usuario con ese email"})
        }
      
        user.username = username || user.username;
        user.email = email || user.email;
        user.password = password ? await bcrypt.hash(password, 10) : user.password;
        user.rol = rol || user.rol;
        user.estado = estado || user.estado;
  
        const updatedUser = await user.save();
  
        res.json(updatedUser);
    } catch (error) {
        responderError(res, error, "Error al actualizar el usuario")
    }
};
