import mongoose from 'mongoose';

const ticketSchema = new mongoose.Schema({
  codigo: { type: String, required: true, unique: true },
  descripcion: { type: String, required: true },
  // Relación con Técnicos (fk)
  id_tecnico: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Tecnico', 
    required: true 
  },
  // Relación con Clientes (fk)
  id_cliente: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Cliente', 
    required: true 
  }
});

export default mongoose.model('Ticket', ticketSchema);