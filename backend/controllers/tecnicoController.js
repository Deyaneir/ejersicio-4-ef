import Tecnico from '../models/Tecnico.js';

export const getTecnicos = async (req, res) => {
    const tecnicos = await Tecnico.find();
    res.json(tecnicos);
};

export const createTecnico = async (req, res) => {
    try {
        // Añadimos 'genero' a la destrucción del body
        const { nombre, apellido, cedula, email, ciudad, genero } = req.body; 
        
        const nuevoTecnico = new Tecnico({
            nombre,
            apellido,
            cedula,
            email,
            ciudad,
            genero // <--- Esto lo guarda en la BD
        });

        await nuevoTecnico.save();
        res.status(201).json(nuevoTecnico);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

export const updateTecnico = async (req, res) => {
    const { id } = req.params;
    const actualizado = await Tecnico.findByIdAndUpdate(id, req.body, { new: true });
    res.json(actualizado);
};

export const deleteTecnico = async (req, res) => {
    await Tecnico.findByIdAndDelete(req.params.id);
    res.json({ mensaje: "Técnico eliminado" });
};