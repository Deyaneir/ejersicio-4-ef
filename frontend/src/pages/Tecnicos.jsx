import React, { useState, useEffect } from 'react';
import api from '../api/api';
import Navbar from '../components/Navbar';
import { UserPlus, HardHat, Mail, CreditCard, MapPin, Users, Search } from 'lucide-react';

const Tecnicos = () => {
    const [tecnicos, setTecnicos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [busqueda, setBusqueda] = useState(''); // Estado para el buscador
    
    const [form, setForm] = useState({ 
        nombre: '', 
        apellido: '', 
        cedula: '', 
        email: '', 
        ciudad: '', 
        genero: '' 
    });

    const fetchTecnicos = async () => {
        try {
            const { data } = await api.get('/tecnicos');
            setTecnicos(data);
            setLoading(false);
        } catch (error) {
            console.error("Error al cargar técnicos:", error);
            setLoading(false);
        }
    };

    useEffect(() => { fetchTecnicos(); }, []);

    // Lógica de filtrado dinámico
    const tecnicosFiltrados = tecnicos.filter(t => {
        const termino = busqueda.toLowerCase();
        const cedula = String(t.cedula || "").toLowerCase();
        const nombreCompleto = String(`${t.nombre} ${t.apellido}`).toLowerCase();
        
        return cedula.includes(termino) || nombreCompleto.includes(termino);
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/tecnicos', form);
            setForm({ nombre: '', apellido: '', cedula: '', email: '', ciudad: '', genero: '' });
            fetchTecnicos();
            alert("¡Técnico registrado correctamente!");
        } catch (error) {
            const msg = error.response?.data?.message || "Error al guardar. Revisa la conexión.";
            alert("Error: " + msg);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 font-sans">
            <Navbar />
            
            <div className="max-w-7xl mx-auto p-6">
                {/* Encabezado con buscador */}
                <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-extrabold text-slate-800 flex items-center gap-3">
                            <HardHat className="text-blue-600" size={32} /> 
                            Panel de Gestión Técnica
                        </h1>
                        <p className="text-slate-500 text-sm mt-1">Administración de personal técnico ESFOT.</p>
                    </div>

                    {/* BUSCADOR */}
                    <div className="relative w-full md:w-80">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input 
                            type="text"
                            placeholder="Buscar por cédula o nombre..."
                            className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl shadow-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                            value={busqueda}
                            onChange={(e) => setBusqueda(e.target.value)}
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    
                    {/* FORMULARIO */}
                    <div className="lg:col-span-1">
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                            <h2 className="text-lg font-bold text-slate-700 mb-6 flex items-center gap-2">
                                <UserPlus size={20} className="text-blue-600" /> Nuevo Registro
                            </h2>
                            
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Cédula</label>
                                    <div className="relative">
                                        <CreditCard className="absolute left-3 top-3 text-slate-300" size={18} />
                                        <input type="text" required className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" 
                                        placeholder="17XXXXXX" value={form.cedula} onChange={e => setForm({...form, cedula: e.target.value})} />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Nombre</label>
                                        <input type="text" required className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" 
                                        value={form.nombre} onChange={e => setForm({...form, nombre: e.target.value})} />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Apellido</label>
                                        <input type="text" required className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" 
                                        value={form.apellido} onChange={e => setForm({...form, apellido: e.target.value})} />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Email</label>
                                    <input type="email" required className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" 
                                    value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Ciudad</label>
                                    <input type="text" required className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" 
                                    value={form.ciudad} onChange={e => setForm({...form, ciudad: e.target.value})} />
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Género</label>
                                    <select required className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                                    value={form.genero} onChange={e => setForm({...form, genero: e.target.value})}>
                                        <option value="">Seleccione...</option>
                                        <option value="Masculino">Masculino</option>
                                        <option value="Femenino">Femenino</option>
                                        <option value="Otro">Otro</option>
                                    </select>
                                </div>

                                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition-all shadow-md mt-4">
                                    Registrar Técnico
                                </button>
                            </form>
                        </div>
                    </div>

                    {/* TABLA DE DATOS REORGANIZADA */}
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                            <div className="p-4 border-b bg-slate-50 flex justify-between items-center">
                                <span className="text-slate-700 font-bold flex items-center gap-2">
                                    <Users size={18} className="text-blue-600" /> Personal Registrado
                                </span>
                                <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded-md font-bold">
                                    {tecnicosFiltrados.length} Resultados
                                </span>
                            </div>
                            
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead className="bg-slate-100 text-slate-500 text-xs uppercase font-bold">
                                        <tr>
                                            <th className="p-4">Cédula</th> {/* Movido al inicio */}
                                            <th className="p-4">Técnico</th>
                                            <th className="p-4">Email</th>
                                            <th className="p-4 text-center">Ciudad</th>
                                            <th className="p-4 text-center">Género</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100">
                                        {loading ? (
                                            <tr><td colSpan="5" className="p-8 text-center text-slate-400">Cargando...</td></tr>
                                        ) : tecnicosFiltrados.length === 0 ? (
                                            <tr><td colSpan="5" className="p-8 text-center text-slate-400 font-medium italic">No se encontraron técnicos</td></tr>
                                        ) : (
                                            tecnicosFiltrados.map((t) => (
                                                <tr key={t._id} className="hover:bg-blue-50/30 transition-colors">
                                                    <td className="p-4 font-mono font-bold text-blue-700 text-sm">
                                                        {t.cedula}
                                                    </td>
                                                    <td className="p-4">
                                                        <div className="font-bold text-slate-800 uppercase text-xs">{t.nombre} {t.apellido}</div>
                                                    </td>
                                                    <td className="p-4 text-xs text-slate-600">
                                                        {t.email}
                                                    </td>
                                                    <td className="p-4 text-center">
                                                        <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-1 rounded uppercase">
                                                            {t.ciudad || '---'}
                                                        </span>
                                                    </td>
                                                    <td className="p-4 text-center">
                                                        <span className={`text-[10px] uppercase px-2 py-1 rounded-full font-bold shadow-sm ${
                                                            t.genero === 'Masculino' ? 'bg-blue-500 text-white' : 
                                                            t.genero === 'Femenino' ? 'bg-pink-500 text-white' : 'bg-slate-400 text-white'
                                                        }`}>
                                                            {t.genero || 'N/A'}
                                                        </span>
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

export default Tecnicos;