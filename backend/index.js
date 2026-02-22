import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import mongoose from 'mongoose';

// Importar Rutas
import authRoutes from './routes/authRoutes.js';
import tecnicoRoutes from './routes/tecnicoRoutes.js';
import clienteRoutes from './routes/clienteRoutes.js';
import ticketRoutes from './routes/ticketRoutes.js';

dotenv.config();
const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Definición de Endpoints
app.use('/api/auth', authRoutes);
app.use('/api/tecnicos', tecnicoRoutes);
app.use('/api/clientes', clienteRoutes);
app.use('/api/tickets', ticketRoutes);

// Conexión a MongoDB y Arranque del Servidor
const PORT = process.env.PORT || 5000;
mongoose.connect('mongodb://localhost:27017/gestionTickets')
  .then(() => {
    app.listen(PORT, () => console.log(`Servidor corriendo en el puerto ${PORT}`));
  })
  .catch(err => console.log("Error de conexión:", err));