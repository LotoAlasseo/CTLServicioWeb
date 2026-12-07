import HttpCliente from '../servicios/HttpCliente';
import axios from 'axios';

const instancia = axios.create();
instancia.CancelToken = axios.CancelToken;
instancia.isCancel = axios.isCancel;

export const listaReportes = (id) => {
    return new Promise((resolve, _error) => {
        HttpCliente.get(`/tecnico/reportes/${id}`).then(response => {
            resolve(response);
        }).catch((error) => {
            resolve(error);
        });
    });
}

export const listaRefaciones = (id) => {
    return new Promise((resolve, _error) => {
        HttpCliente.get(`/tecnico/refacciones/${id}`).then(response => {
            resolve(response);
        }).catch((error) => {
            resolve(error);
        });
    });
}

export const verReporte = (id) => {
    return new Promise((resolve, _error) => {
        HttpCliente.get(`/tecnico/reporte/${id}`).then(response => {
            resolve(response);
        }).catch((error) => {
            resolve(error);
        });
    });
}

export const iniciarReporte = (param) => {
    return new Promise((resolve, _eject) => {
        HttpCliente.post('/tecnico/iniciar', param).then(response => {
            resolve(response)
        }).catch((error) => {
            resolve(error)
        });
    });
}

export const llegadaReporte = (param) => {
    return new Promise((resolve, _eject) => {
        HttpCliente.post('/tecnico/llegada', param).then(response => {
            resolve(response)
        }).catch((error) => {
            resolve(error)
        });
    });
}

export const seguimientReporte = (param) => {
    return new Promise((resolve, _eject) => {
        HttpCliente.post('/tecnico/seguimiento', param).then(response => {
            resolve(response)
        }).catch((error) => {
            resolve(error)
        });
    });
}

export const cancelarReporte = (param) => {
    return new Promise((resolve, _eject) => {
        HttpCliente.post('/tecnico/cancelar', param).then(response => {
            resolve(response)
        }).catch((error) => {
            resolve(error)
        });
    });
}

export const guardarSeguimiento = (param) => {
    return new Promise((resolve, _eject) => {
        HttpCliente.post('/tecnico/seguimiento/guardar', param).then(response => {
            resolve(response)
        }).catch((error) => {
            resolve(error)
        });
    });
}

export const listarRefacciones = (param) => {
    return new Promise((resolve, _eject) => {
        HttpCliente.post('/tecnico/refacciones/lista', param).then(response => {
            resolve(response)
        }).catch((error) => {
            resolve(error)
        });
    });
}

export const agregarRefacciones = (param) => {
    return new Promise((resolve, _eject) => {
        HttpCliente.post('/tecnico/seguimiento/refacciones', param).then(response => {
            resolve(response)
        }).catch((error) => {
            resolve(error)
        });
    });
}

export const agregarImagen = (param) => {
    return new Promise((resolve, _eject) => {
        HttpCliente.post('/tecnico/seguimiento/imagen', param).then(response => {
            resolve(response)
        }).catch((error) => {
            resolve(error)
        });
    });
}

export const listarImagenes = (id) => {
    return new Promise((resolve, _error) => {
        HttpCliente.get(`/tecnico/seguimiento/imagenes/${id}`).then(response => {
            resolve(response);
        }).catch((error) => {
            resolve(error);
        });
    });
}

export const infoRefaccion = (param) => {
    return new Promise((resolve, _eject) => {
        HttpCliente.post('/tecnico/refacciones/info', param).then(response => {
            resolve(response)
        }).catch((error) => {
            resolve(error)
        });
    });
}