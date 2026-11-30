import jwt from 'jsonwebtoken'
import {JWT_SECRET} from '../config/env.js'
import User from '../Models/userModel.js'
const authorize = async (req, res, next) => {
    try {
        let token;
        if(req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
            token= req.headers.authorization.split(' ')[1];
        }

        if(!token) {
            return res.status(401).json({msg: 'Unauthorized'})
        }

        // if token found than we have to verify it 

        const decoded = jwt.verify(token, JWT_SECRET)
        // again checking the database that user exist in it or not
        const user = await User.findById(decoded.userId)
        if(!user) {
            return res.status(401).json({msg: 'Unauthorized'})
        }

        req.user = user
        next()

    } catch (error) {
        res.status(401).json({msg: 'Unauthorized', error : error.message})
    }
}

export default authorize