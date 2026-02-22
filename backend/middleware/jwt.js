import jwt from 'jsonwebtoken';

const SECRET_KEY = process.env.JWT_SECRET || 'esfot_secret_2026';

// 1. Función para crear el token (se llama desde authController.js)
export const generarToken = (uid) => {
    return jwt.sign({ uid }, SECRET_KEY, { expiresIn: '8h' });
};

// 2. Middleware para proteger rutas (se usa en los archivos de routes)
export const verificarTokenMiddleware = (req, res, next) => {
    // Obtener el token del header 'Authorization'
    const token = req.header('x-token') || req.headers.authorization?.split(' ')[1];

    if (!token) {
        return res.status(401).json({
            msg: 'No hay token en la petición. Acceso denegado.'
        });
    }

    try {
        const { uid } = jwt.verify(token, SECRET_KEY);
        req.uid = uid; // Seteamos el id del usuario en la request
        next();
    } catch (error) {
        return res.status(401).json({
            msg: 'Token no válido o expirado. Inicie sesión nuevamente.'
        });
    }
};