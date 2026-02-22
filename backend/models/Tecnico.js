import mongoose from 'mongoose';

const tecnicoSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  apellido: { type: String, required: true },
  cedula: { type: String, required: true, unique: true },
  fecha_nacimiento: { type: String },
  genero: { type: String },
  ciudad: { type: String }, // <--- AGREGA ESTA LÍNEA
  direccion: { type: String },
  telefono: { type: String },
  email: { type: String, required: true }
});

export default mongoose.model('Tecnico', tecnicoSchema);