import type { NextFunction, Request, Response } from "express";
import jwt from 'jsonwebtoken'

const validateToken = (req: Request, res: Response, next: NextFunction) => {
    const headersToken = req.headers['authorization']
    console.log(headersToken)

    if(headersToken != undefined && headersToken.startsWith('Bearer ')) {
       try {
         const token = headersToken.slice(7)
         jwt.verify(token, process.env.SECRET_KEY || '7d8f40a1f8b4c3e2b9f0e5a19d7a32cc6e1d92a5e4bfa1f37c8d9e0a52b0c6f3')
         next()
       } catch (error) {
            res.status(401).json({
            msg:'Token Invalido'
        })
       }
    } else {
        res.status(401).json({
            msg:'Acceso Denegado'
        })
        
    }
}

export default validateToken