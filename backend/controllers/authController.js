import Usuario from '../models/Usuario.js';
import { generarToken } from '../middleware/jwt.js';

export const login = async (req, res) => {
    const { email, password } = req.body;

    try {
        // Verificar si el usuario existe
        const usuario = await Usuario.findOne({ email, password });
        if (!usuario) {
            return res.status(401).json({ msg: "Usuario o contraseña incorrectos." });
        }

        // Generar el JWT usando nuestra función del middleware
        const token = generarToken(usuario._id);

        res.json({
            msg: `Bienvenido - ${usuario.nombre}`,
            usuario: {
                nombre: usuario.nombre,
                apellido: usuario.apellido,
                email: usuario.email
            },
            token
        });

    } catch (error) {
        res.status(500).json({ msg: "Error en el servidor, contacte al admin." });
    }
};