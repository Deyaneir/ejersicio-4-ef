import mongoose from 'mongoose';

const clienteSchema = new mongoose.Schema({
  cedula: { type: Number, required: true, unique: true },
  nombre: { type: String, required: true },
  apellido: { type: String, required: true },
  ciudad: { type: String },
  email: { type: String, required: true },
  direccion: { type: String },
  telefono: { type: String },
  fecha_nacimiento: { type: String },
  dependencia: { type: String }
});

// ASEGÚRATE DE QUE AQUÍ DIGA 'Cliente' y NO 'Tecnico'
export default mongoose.model('Cliente', clienteSchema);