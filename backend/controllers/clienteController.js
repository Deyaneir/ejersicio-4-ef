import Cliente from '../models/Cliente.js';

export const getClientes = async (req, res) => {
    const clientes = await Cliente.find();
    res.json(clientes);
};

export const createCliente = async (req, res) => {
    try {
        const nuevoCliente = new Cliente(req.body);
        await nuevoCliente.save();
        res.status(201).json(nuevoCliente);
    } catch (error) {
        res.status(400).json({ error: "Error al crear cliente" });
    }
};

export const updateCliente = async (req, res) => {
    const actualizado = await Cliente.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(actualizado);
};

export const deleteCliente = async (req, res) => {
    await Cliente.findByIdAndDelete(req.params.id);
    res.json({ mensaje: "Cliente eliminado" });
};