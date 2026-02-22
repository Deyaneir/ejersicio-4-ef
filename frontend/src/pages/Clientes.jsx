import React, { useState, useEffect } from 'react';
import api from '../api/api';
import Navbar from '../components/Navbar';
import { 
    UserPlus, Users, Building2, Search 
} from 'lucide-react';

const Clientes = () => {
    const [clientes, setClientes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [busqueda, setBusqueda] = useState('');
    
    const [form, setForm] = useState({ 
        cedula: '', 
        nombre: '', 
        apellido: '', 
        ciudad: '',
        email: '', 
        direccion: '',
        telefono: '',
        fecha_nacimiento: '',
        dependencia: '' 
    });

    const dependenciasDisponibles = [
        "Dirección", "Subdirección", "Secretaría", "Bienestar Estudiantil",
        "Biblioteca", "Laboratorios", "Mantenimiento", "Sistemas", "Docencia"
    ];

    const fetchClientes = async () => {
        try {
            const { data } = await api.get('/clientes');
            setClientes(data);
            setLoading(false);
        } catch (error) {
            console.error("Error al cargar clientes:", error);
            setLoading(false);
        }
    };

    useEffect(() => { fetchClientes(); }, []);

    // --- SECCIÓN CORREGIDA ---
    const clientesFiltrados = clientes.filter(c => {
        const termino = busqueda.toLowerCase();
        
        // Convertimos a String y usamos un fallback de "" por seguridad
        const cedula = String(c.cedula || "").toLowerCase();
        const nombre = String(c.nombre || "").toLowerCase();
        const apellido = String(c.apellido || "").toLowerCase();

        return (
            cedula.includes(termino) ||
            nombre.includes(termino) ||
            apellido.includes(termino)
        );
    });
    // -------------------------

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/clientes', form);
            setForm({ 
                cedula: '', nombre: '', apellido: '', ciudad: '',
                email: '', direccion: '', telefono: '', 
                fecha_nacimiento: '', dependencia: '' 
            });
            fetchClientes();
            alert("Cliente registrado con éxito");
        } catch (error) {
            alert("Error: " + (error.response?.data?.message || "Error al guardar"));
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 font-sans">
            <Navbar />
            
            <style>
                {`
                    .input-style {
                        width: 100%;
                        padding: 0.5rem 0.75rem;
                        background-color: #f8fafc;
                        border: 1px solid #e2e8f0;
                        border-radius: 0.6rem;
                        font-size: 0.875rem;
                        outline: none;
                        transition: all 0.2s;
                    }
                    .input-style:focus {
                        border-color: #16a34a;
                        background-color: white;
                        box-shadow: 0 0 0 3px rgba(22, 163, 74, 0.1);
                    }
                    .search-container {
                        padding-left: 2.5rem !important;
                    }
                `}
            </style>

            <div className="max-w-[1600px] mx-auto p-6">
                <header className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
                        <Users className="text-green-600" size={32} /> Directorio de Clientes
                    </h1>

                    <div className="relative w-full md:w-96">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input 
                            type="text"
                            placeholder="Buscar por cédula o nombre..."
                            className="input-style search-container border-green-100 focus:border-green-500 shadow-sm"
                            value={busqueda}
                            onChange={(e) => setBusqueda(e.target.value)}
                        />
                    </div>
                </header>

                <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
                    {/* FORMULARIO */}
                    <div className="xl:col-span-1">
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 sticky top-6">
                            <h2 className="text-lg font-bold mb-6 flex items-center gap-2 text-slate-700 border-b pb-2">
                                <UserPlus size={20} className="text-green-600" /> Registro
                            </h2>
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <input type="text" placeholder="Cédula" required className="input-style font-mono" 
                                value={form.cedula} onChange={e => setForm({...form, cedula: e.target.value})} />
                                
                                <div className="grid grid-cols-2 gap-2">
                                    <input type="text" placeholder="Nombres" required className="input-style" 
                                    value={form.nombre} onChange={e => setForm({...form, nombre: e.target.value})} />
                                    <input type="text" placeholder="Apellidos" required className="input-style" 
                                    value={form.apellido} onChange={e => setForm({...form, apellido: e.target.value})} />
                                </div>

                                <input type="email" placeholder="Email" required className="input-style" 
                                value={form.email} onChange={e => setForm({...form, email: e.target.value})} />

                                <div className="grid grid-cols-2 gap-2">
                                    <input type="text" placeholder="Teléfono" className="input-style" 
                                    value={form.telefono} onChange={e => setForm({...form, telefono: e.target.value})} />
                                    <input type="text" placeholder="Ciudad" className="input-style" 
                                    value={form.ciudad} onChange={e => setForm({...form, ciudad: e.target.value})} />
                                </div>

                                <input type="text" placeholder="Dirección" className="input-style" 
                                value={form.direccion} onChange={e => setForm({...form, direccion: e.target.value})} />

                                <div>
                                    <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">F. Nacimiento</label>
                                    <input type="date" className="input-style mt-1" 
                                    value={form.fecha_nacimiento} onChange={e => setForm({...form, fecha_nacimiento: e.target.value})} />
                                </div>

                                <div>
                                    <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Dependencia</label>
                                    <select required className="input-style mt-1 bg-white"
                                    value={form.dependencia} onChange={e => setForm({...form, dependencia: e.target.value})}>
                                        <option value="" disabled>Seleccione...</option>
                                        {dependenciasDisponibles.map((dep, i) => (
                                            <option key={i} value={dep}>{dep}</option>
                                        ))}
                                    </select>
                                </div>

                                <button type="submit" className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-xl transition-all shadow-md mt-4">
                                    Registrar Cliente
                                </button>
                            </form>
                        </div>
                    </div>

                    {/* TABLA FILTRADA */}
                    <div className="xl:col-span-3">
                        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead className="bg-slate-50 text-slate-500 text-[10px] uppercase font-bold">
                                        <tr>
                                            <th className="p-4 border-b">Cédula</th>
                                            <th className="p-4 border-b">Nombre</th>
                                            <th className="p-4 border-b">F. Nacimiento</th>
                                            <th className="p-4 border-b">Dependencia</th>
                                            <th className="p-4 border-b">Ubicación</th>
                                            <th className="p-4 border-b">Email</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100">
                                        {loading ? (
                                            <tr><td colSpan="6" className="p-12 text-center text-slate-400 italic">Cargando...</td></tr>
                                        ) : clientesFiltrados.length === 0 ? (
                                            <tr><td colSpan="6" className="p-12 text-center text-slate-400 italic font-medium">No se encontraron clientes</td></tr>
                                        ) : (
                                            clientesFiltrados.map((c) => (
                                                <tr key={c._id || c.cedula} className="hover:bg-green-50/50 transition-colors text-sm">
                                                    <td className="p-4 font-mono font-bold text-slate-600 uppercase">
                                                        {c.cedula}
                                                    </td>
                                                    <td className="p-4">
                                                        <div className="font-bold text-slate-800">{c.nombre} {c.apellido}</div>
                                                        <div className="text-[10px] text-slate-400">{c.telefono}</div>
                                                    </td>
                                                    <td className="p-4 text-[11px] text-slate-600">
                                                        {c.fecha_nacimiento || '---'}
                                                    </td>
                                                    <td className="p-4">
                                                        <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-[10px] font-bold uppercase border border-green-200 whitespace-nowrap">
                                                            {c.dependencia}
                                                        </span>
                                                    </td>
                                                    <td className="p-4 text-[11px]">
                                                        <div className="font-bold text-slate-700">{c.ciudad}</div>
                                                        <div className="text-slate-400 truncate max-w-[120px]">{c.direccion}</div>
                                                    </td>
                                                    <td className="p-4 text-[11px] text-blue-500 italic">
                                                        {c.email}
                                                    </td>
                                                </tr>
                                            ))
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Clientes;