import { Router } from 'express';
import { 
    getTickets, 
    getTicketById, 
    createTicket, 
    updateTicket, 
    deleteTicket 
} from '../controllers/ticketController.js';
import { verificarTokenMiddleware } from '../middleware/jwt.js';

const router = Router();

// Obtener todos los tickets (Lista general)
router.get('/', verificarTokenMiddleware, getTickets);

// Obtener un ticket específico por ID
router.get('/:id', verificarTokenMiddleware, getTicketById);

// Crear un nuevo ticket (Gestión de reserva/asistencia)
router.post('/', verificarTokenMiddleware, createTicket);

// Actualizar un ticket (Cambiar estado, descripción, técnico o cliente)
router.put('/:id', verificarTokenMiddleware, updateTicket);

// Eliminar un ticket (Cerrar o borrar registro)
router.delete('/:id', verificarTokenMiddleware, deleteTicket);

export default router;