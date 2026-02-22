import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';

// Importación de rutas
import authRoutes from './routes/authRoutes.js';
import tecnicoRoutes from './routes/tecnicoRoutes.js';
import clienteRoutes from './routes/clienteRoutes.js';
import ticketRoutes from './routes/ticketRoutes.js';

// Configuración de variables de entorno
dotenv.config();

const app = express();

// --- Middlewares ---
// Permite peticiones desde el frontend (CORS)
app.use(cors());
// Permite que el servidor entienda formato JSON
app.use(express.json());

// --- Definición de Rutas (Endpoints) ---
app.use('/api/auth', authRoutes);         // Módulo Login
app.use('/api/tecnicos', tecnicoRoutes);   // Módulo Técnicos
app.use('/api/clientes', clienteRoutes);   // Módulo Clientes
app.use('/api/tickets', ticketRoutes);     // Módulo Tickets (Gestión de Reservas)

// --- Configuración de Base de Datos y Servidor ---
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/gestion_tickets';

mongoose.connect(MONGO_URI)
    .then(() => {
        console.log('✅ Conexión exitosa a MongoDB');
        app.listen(PORT, () => {
            console.log(`🚀 Servidor ejecutándose en http://localhost:${PORT}`);
        });
    })
    .catch((error) => {
        console.error('❌ Error de conexión a la base de datos:', error.message);
    });

// Manejo de rutas no encontradas (404)
app.use((req, res) => {
    res.status(404).json({ mensaje: "Ruta no encontrada" });
});