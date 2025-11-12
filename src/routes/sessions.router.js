import { Router } from 'express';
import { UserModel } from '../models/User.model.js';
import jsonwebtoken from 'jsonwebtoken';
import 'dotenv/config';
import passport from 'passport';

const router = Router();

// POST /api/sessions/login
router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ status: 'error', error: 'Email y contraseña son requeridos.' });
    }

    try {
        const user = await UserModel.findOne({ email });


        if (!user) {
            return res.status(401).json({ status: 'error', error: 'Credenciales inválidas.' });
        }


        if (!user.isValidPassword(password)) {
            return res.status(401).json({ status: 'error', error: 'Credenciales inválidas.' });
        }


        const payload = {
            id: user._id,
            email: user.email,
            first_name: user.first_name,
            role: user.role,
            cart: user.cart
        };
        const token = jsonwebtoken.sign(payload, process.env.JWT_SECRET, {
            expiresIn: '1h' 
        });


        res.cookie('authToken', token, {
            httpOnly: true, 
            maxAge: 3600000 
        }).json({ status: 'success', message: 'Login exitoso.' });

    } catch (error) {
        console.error('Error en el login:', error);
        res.status(500).json({ status: 'error', error: 'Error interno del servidor.' });
    }
});


router.get(
    '/current',
    passport.authenticate('jwt', { session: false }), 
    (req, res) => {

        res.json({ status: 'success', payload: req.user });
    }
);

export default router;