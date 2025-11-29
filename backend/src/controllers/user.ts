import type { Request, Response } from "express"
import bcrypt from "bcrypt"
import { User } from "../models/user.js"
import { where } from "sequelize"
import jwt from "jsonwebtoken"

export const register = async (req: Request, res: Response) => {
    const {name, lastname, email, password, credential, status} = req.body

    const userUnique = await User.findOne({where: { email:email }})

    if(userUnique) {
        return  res.status(400).json({
        msg: "Usuario ya existente con ese correo"
    })
    }

    const passwordHash = await bcrypt.hash(password, 10)


    try {
            User.create({
            name: name,
            lastname: lastname,
            email: email,
            password: passwordHash,
            credential: credential,
            status: 1
        })

        res.json({
            msg: `Usuario ${name} ${lastname} creado correctamente`
        })
    } catch (error) {
        res.status(400).json({
            msg:"Hubo un error al crear el usuario"
        })
    }
}

export const login = async (req: Request, res: Response) => {

    const { email, password } = req.body
    const userUnique:any = await User.findOne({where: { email:email }})

    if(!userUnique) {
            return res.status(404).json({
            msg: "Usuario no existente con ese correo"
        })
    }

    const passwordValid = await bcrypt.compare(password, userUnique.password)

    if(!passwordValid) {
            return  res.status(404).json({
            msg: "Contraseña incorrecta"
        })
    }

    const token = jwt.sign({
        email: email}, process.env.SECRET_KEY || "7d8f40a1f8b4c3e2b9f0e5a19d7a32cc6e1d92a5e4bfa1f37c8d9e0a52b0c6f3", {
            expiresIn: '1h'
        })

    res.json({token})
}