import jwt from "jsonwebtoken"
import dotEnv from "dotenv"

dotEnv.config()
export const userMiddleware = (req, res, next)=>{
    const token = req.headers.authorization?.split(" ")[1];
    if(!token){
        return res.status(401).json({msg:"Token required/wrong token"})
    }
    try {
        const decoded= jwt.verify(token, process.env.JWT_SECRET)
        req.userId = decoded.userId
        next()
    } catch (error) {
        return res.status(403).json({msg:"invalid token"})
    }
}


