import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:5000/api'
});

// Esto envía el token que generamos en middleware/jwt.js en cada clic
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export default api;