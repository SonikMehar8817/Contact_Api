import jwt from 'jsonwebtoken'
import { User } from '../models/User.js'

export const isAuthenticated = async (req,res,next) =>{
    const token = req.header('Auth')
    // console.log('check token = ',token); 

    if(!token) return res.json({message:'Login first'})

    const decoded = jwt.verify(token, process.env.JWT)

    console.log('jwt token',decoded)
    const id = decoded.userId;

    const user = await User.findById(id)

    if(!user) return res.json({message:'User not found'})

    req.user = user;

    next();
}