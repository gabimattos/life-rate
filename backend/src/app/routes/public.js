import express from 'express';
import { PrismaClient} from '@prisma/client';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const router = express.Router();
const prisma = new PrismaClient();

const JWT_SECRET =  process.env.JWT_SECRET;

router.post('/register', async (req, res) => {

    try{
        const user = req.body;
        const salt = await bcrypt.genSalt(10);
        const encryptedPassword = await bcrypt.hash(user.password, salt);

        const newUser = await prisma.user.create({
            data: {
                email: user.email,
                name: user.name,
                password: encryptedPassword
            }
        })

        res.status(201).json(newUser);

    } catch (error) {
        console.error(error);
        res.status(500).send('Error when register user.');
    }
});

router.post('/login', async (req, res) => {
    try{
        const user = req.body;
        const findUser = await prisma.user.findUnique({
            where: {
                email: user.email,    
            }
        })
        if(!user){
            return res.status(404).send('User not found.');
        }
        const isMatch = await bcrypt.compare(user.password, findUser.password);
        if(!isMatch){
            return  res.status(400).send('Invalid password.');
        }
        const token =jwt.sign({id: findUser.id}, JWT_SECRET, {expiresIn: '1h'});
        res.status(200).send(token);

    } catch (error) {
        console.error(error);
        res.status(500).send('Error in login.');
    }
    
});

export default router;