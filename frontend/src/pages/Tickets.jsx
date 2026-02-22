import React, { useState, useEffect } from 'react';
import api from '../api/api';
import Navbar from '../components/Navbar';
import { 
    Ticket, 
    PlusCircle, 
    Building2, 
    Hash, 
    Info, 
    User, 
    Wrench, 
    ClipboardList,
    Search 
} from 'lucide-react';

const Tickets = () => {
    const [tickets, setTickets] = useState([]);
    const [clientes, setClientes] = useState([]);
    const [tecnicos, setTecnicos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filtroCodigo, setFiltroCodigo] = useState('');

    const [form, setForm] = useState({
        codigo: '',      
        id_cliente: '',  
        id_tecnico: '',  
        descripcion: ''  
    });

    const fetchData = async () => {
        try {
            const [resTickets, resClientes, resTecnicos] = await Promise.all([
                api.get('/tickets'),
                api.get('/clientes'),
                api.get('/tecnicos')
            ]);
            setTickets(resTickets.data);
            setClientes(resClientes.data);
            setTecnicos(resTecnicos.data);
            setLoading(false);
        } catch (error) {
            console.error("Error al cargar datos:", error);
            setLoading(false);
        }
    };

    useEffect(() => { fetchData(); }, []);

    // Filtro optimizado
    const ticketsFiltrados = tickets.filter(t => 
        t.codigo?.toLowerCase().includes(filtroCodigo.toLowerCase())
    );

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // Enviamos SOLO lo que tu schema de Mongoose requiere
            const dataToSubmit = {
                codigo: form.codigo,
                id_cliente: form.id_cliente,
                id_tecnico: form.id_tecnico,
                descripcion: form.descripcion
            };

            await api.post('/tickets', dataToSubmit);
            setForm({ codigo: '', id_cliente: '', id_tecnico: '', descripcion: '' });
            fetchData();
            alert("Ticket registrado exitosamente");
        } catch (error) {
            alert("Error: " + (error.response?.data?.msg || "Datos incompletos o código duplicado"));
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 font-sans">
            <Navbar />
            
            <style>
                {`
                    .input-ticket {
                        width: 100%;
                        padding: 0.6rem 0.8rem;
                        background-color: #f8fafc;
                        border: 1px solid #e2e8f0;
                        border-radius: 0.75rem;
                        font-size: 0.875rem;
                        outline: none;
                    }
                    .input-ticket:focus {
                        border-color: #3b82f6;
                        background-color: white;
                    }
                    /* Corrección para el padding del buscador */
                    .search-input {
                        padding-left: 2.75rem !important;
                    }
                `}
            </style>

            <div className="max-w-[1600px] mx-auto p-6">
                <header className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
                        <div className="p-2 bg-blue-600 rounded-lg text-white">
                            <Ticket size={28} />
                        </div>
                        Gestión de Tickets
                    </h1>

                    {/* BUSCADOR CORREGIDO */}
                    <div className="relative w-full md:w-96">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                        <input 
                            type="text"
                            placeholder="Buscar por código..."
                            className="input-ticket search-input border-blue-100 focus:border-blue-500 shadow-sm"
                            value={filtroCodigo}
                            onChange={(e) => setFiltroCodigo(e.target.value)}
                        />
                    </div>
                </header>

                <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
                    <div className="xl:col-span-1">
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                            <h2 className="text-lg font-bold mb-6 text-slate-700 border-b pb-3">Nuevo Registro</h2>
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <label className="text-[10px] font-bold text-slate-400 uppercase">Código</label>
                                    <input type="text" required className="input-ticket mt-1 font-mono uppercase"
                                        value={form.codigo} onChange={e => setForm({...form, codigo: e.target.value})} />
                                </div>
                                <div>
                                    <label className="text-[10px] font-bold text-slate-400 uppercase">Cliente</label>
                                    <select required className="input-ticket mt-1 bg-white"
                                        value={form.id_cliente} onChange={e => setForm({...form, id_cliente: e.target.value})}>
                                        <option value="">Seleccione...</option>
                                        {clientes.map(c => <option key={c._id} value={c._id}>{c.nombre} {c.apellido}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label className="text-[10px] font-bold text-slate-400 uppercase">Técnico</label>
                                    <select required className="input-ticket mt-1 bg-white"
                                        value={form.id_tecnico} onChange={e => setForm({...form, id_tecnico: e.target.value})}>
                                        <option value="">Seleccione...</option>
                                        {tecnicos.map(t => <option key={t._id} value={t._id}>{t.nombre} {t.apellido}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label className="text-[10px] font-bold text-slate-400 uppercase">Descripción</label>
                                    <textarea required className="input-ticket mt-1 h-32 resize-none" 
                                        value={form.descripcion} onChange={e => setForm({...form, descripcion: e.target.value})} />
                                </div>
                                <button type="submit" className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl shadow-lg">
                                    Registrar Ticket
                                </button>
                            </form>
                        </div>
                    </div>

                    <div className="xl:col-span-3">
                        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                            <table className="w-full text-left text-sm">
                                <thead className="bg-slate-50 text-slate-400 uppercase text-[10px] font-bold">
                                    <tr>
                                        <th className="p-4 border-b">Código</th>
                                        <th className="p-4 border-b">Cliente</th>
                                        <th className="p-4 border-b">Problema</th>
                                        <th className="p-4 border-b">Técnico</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {ticketsFiltrados.map((t) => (
                                        <tr key={t._id} className="hover:bg-blue-50/50">
                                            <td className="p-4 font-mono font-bold text-blue-600">{t.codigo}</td>
                                            <td className="p-4">
                                                <div className="font-bold">{t.id_cliente?.nombre} {t.id_cliente?.apellido}</div>
                                                <div className="text-[10px] text-slate-400 uppercase">{t.id_cliente?.dependencia}</div>
                                            </td>
                                            <td className="p-4 text-slate-600 italic">"{t.descripcion}"</td>
                                            <td className="p-4 font-medium">{t.id_tecnico?.nombre}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Tickets;