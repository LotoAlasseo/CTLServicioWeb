import HttpCliente from '../servicios/HttpCliente';
import axios from 'axios';
import { error } from 'jquery';
import { Http } from '@material-ui/icons';

const instancia = axios.create();
instancia.CancelToken = axios.CancelToken;
instancia.isCancel = axios.isCancel;

export const registrarUsuario = usuario => {
    return new Promise((resolve, _eject) => {
        instancia.post('/usuario/registrar', usuario).then(resp => {
            resolve(resp);
        });
    });
};

export const obtenerUsuarioActual = (dispatch) => {
    return new Promise((resolve, _eject) => {
        HttpCliente.get('/usuario').then(response => {

            if (response.data && response.data.imagenPerfil) {
                let fotoPerfil = response.data.imagenPerfil;
                const nuevoFile = {
                    data: 'data:image/' + fotoPerfil.extension + ';base64,' + fotoPerfil.data,
                    extencion: fotoPerfil.extension,
                    nombre: fotoPerfil.nombre
                }
                response.data.imagenPerfil = nuevoFile
            }

            dispatch({
                type: "INICIAR_SESION",
                sesion: response.data,
                autenticado: true,
            });

            resolve(response);
        }).catch((error) => {
            resolve(error)
        });
    });
};

export const actualizarUsuario = (usuario, dispatch) => {
    return new Promise((resolve, _eject) => {
        //console.log("ww", usuario);
        HttpCliente.put('/usuario', usuario).then(response => {

            dispatch({
                type: 'INICIAR_SESION',
                sesion: response.data,
                autenticado: true,
                perfilActivo: ""
            });

            resolve(response);
        }).catch(error => {
            resolve(error.response);
        })
    });
};

export const loginUsuario = (usuario, dispatch) => {
    return new Promise((resolve, _eject) => {
        instancia.post('/usuario/login', usuario).then(response => {
            //console.log(usuario);
            if (response.data && response.data.imagenPerfil) {
                let fotoPerfil = response.data.imagenPerfil;
                const nuevoFile = "data:image/" + fotoPerfil.extension + ";base64," + fotoPerfil.data;
                response.data.imagenPerfil = nuevoFile;
            }

            dispatch({
                type: "INICIAR_SESION",
                sesion: response.data,
                autenticado: true,
                perfilActivo: ""
            })

            resolve(response);
        }).catch(error => {
            resolve(error.response);
        });
    })
};

export const listadoUsuarios = () => {
    return new Promise((resolve, _eject) => {
        HttpCliente.get('/usuario/lusuarios').then(response => {
            resolve(response);
        }).catch(error => {
            resolve(error.response);
        });
    });
};

export const verInfoUsuario = (param) => {
    return new Promise((resolve, _eject) => {
        HttpCliente.post('/usuario/info', param).then(response => { resolve(response); }).catch(error => { resolve(error); });
    });
};

export const listaPerfiles = () => {
    return new Promise((resolve, _eject) => {
        HttpCliente.get('/role/lista').then(response => {
            resolve(response);
        }).catch(error => { resolve(error) });
    });
};

export const addRole = (param) => {
    return new Promise((resolve, _eject) => {
        HttpCliente.post('/role/AgregarUsuarioRol', param).then(response => { resolve(response); }).catch(error => { resolve(error); });
    });
};

export const removeRole = (param) => {
    return new Promise((resolve, _eject) => {
        HttpCliente.post('/role/EliminarRoleUsuario', param).then(response => { resolve(response); }).catch(error => { resolve(error); });
    });
};

export const nuevoRol = (param) => {
    return new Promise((resolve, _eject) => {
        HttpCliente.post('/role/crear', param).then(response => { resolve(response); }).catch(error => { resolve(error); });
    });
};

export const removerRol = (param) => {
    return new Promise((resolve, _eject) => {
        HttpCliente.delete('/role/eliminar', param).then(response => { resolve(response); }).catch(error => { resolve(error); });
    });
};

export const nuevoUsuario = (param) => {
    return new Promise((resolve, _eject) => {
        HttpCliente.post('/usuario/registrar', param).then(response => { resolve(response); }).catch(error => { resolve(error); });
    });
};