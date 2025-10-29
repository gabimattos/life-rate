import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET;

export const auth = (req, res, next) => {
    try{
    const token = req.header('Authorization')?.replace('Bearer ', '');
    if (!token) {
        return res.status(401).json({message: 'Acess denied. Token not found.'});
    }

    const decoded = jwt.verify(token.replace('Bearer ', ''), JWT_SECRET);
    req.userId = decoded.id;
    next()
    }
    catch(error){
        res.status(400).json({message: 'Invalid token.'});
    }
}

export default auth;