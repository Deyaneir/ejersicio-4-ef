import Ticket from '../models/Ticket.js';

// Obtener todos los tickets
export const getTickets = async (req, res) => {
    try {
        const tickets = await Ticket.find().populate('id_tecnico id_cliente');
        res.json(tickets);
    } catch (error) {
        res.status(500).json({ msg: "Error al obtener tickets" });
    }
};

// LA FUNCIÓN QUE FALTABA: Obtener por ID
export const getTicketById = async (req, res) => {
    try {
        const ticket = await Ticket.findById(req.params.id).populate('id_tecnico id_cliente');
        if (!ticket) return res.status(404).json({ msg: "Ticket no encontrado" });
        res.json(ticket);
    } catch (error) {
        res.status(500).json({ msg: "Error en el servidor" });
    }
};

// Crear ticket
export const createTicket = async (req, res) => {
    try {
        const nuevoTicket = new Ticket(req.body);
        await nuevoTicket.save();
        res.status(201).json(nuevoTicket);
    } catch (error) {
        res.status(400).json({ msg: "Error al crear el ticket" });
    }
};

// Actualizar ticket
export const updateTicket = async (req, res) => {
    try {
        const actualizado = await Ticket.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(actualizado);
    } catch (error) {
        res.status(400).json({ msg: "Error al actualizar" });
    }
};

// Eliminar ticket
export const deleteTicket = async (req, res) => {
    try {
        await Ticket.findByIdAndDelete(req.params.id);
        res.json({ msg: "Ticket eliminado correctamente" });
    } catch (error) {
        res.status(400).json({ msg: "Error al eliminar" });
    }
};