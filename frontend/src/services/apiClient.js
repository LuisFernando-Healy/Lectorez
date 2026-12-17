const API_BASE_URL = 'http://localhost:5000/api';

export async function  apiRequest(endpoint ,options={}) {
    const token = localStorage.getItem('librox_token');
    
    const headers = {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...(options.headers || {})
    }

    let response;
    try {
        response = await fetch(`${API_BASE_URL}${endpoint}`, {
            ...options,
            headers
        });
    } catch {
        throw new Error('No se pudo conectar con el servidor. Verifica que el backend esté activo.');
    }

    const data = await response.json().catch(() => ({}));

    if (!response.ok || data.success === false) {
        if (response.status === 401) {
            localStorage.removeItem('librox_token');
        }
        throw new Error(data.message || 'Error en la solicitud al servidor');
    }

    return data;
}





