import HttpCliente from '../servicios/HttpCliente';
import axios from 'axios';

const instancia = axios.create();
instancia.CancelToken = axios.CancelToken;
instancia.isCancel = axios.isCancel;

export const tecnicosReportes = (id) => {
    return new Promise((resolve, _error) => {
        HttpCliente.get(`/supervisor/reportes/${id}`).then(response => {
            resolve(response);
        }).catch((error) => {
            resolve(error);
        });
    });
}

export const tecnicosRefacciones = (id) => {
    return new Promise((resolve, _error) => {
        HttpCliente.get(`/supervisor/refacciones/${id}`).then(response => {
            resolve(response);
        }).catch((error) => {
            resolve(error);
        });
    });
}

export const dashboardSuper = () => {
    return new Promise((resolve, _error) => {
        HttpCliente.get('/supervisor/tablero').then(response => {
            resolve(response);
        }).catch((error) => {
            resolve(error);
        });
    });
}

export const activos = () => {
    return new Promise((resolve, _error) => {
        HttpCliente.get('/supervisor/activos').then(response => {
            resolve(response);
        }).catch((error) => {
            resolve(error);
        });
    });
}

export const listatec = (id) => {
    return new Promise((resolve, _error) => {
        HttpCliente.get(`/supervisor/tecnicos/${id}`).then(response => {
            resolve(response);
        }).catch((error) => {
            resolve(error);
        });
    });
}

export const cambiarPrior = (data) => {
    return new Promise((resolve, _error) => {
        HttpCliente.post('/supervisor/prioridad', data).then(response => {
            resolve(response);
        }).catch((error) => {
            resolve(error);
        });
    });
}