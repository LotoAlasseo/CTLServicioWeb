export const initialState = {
    usuario: {
        nombreCompleto: '',
        email: '',
        userName: '',
        imagen: '',
        perfiles: []
    },
    autenticado: false,
    perfilActivo: ''
};

const sesionUsuarioReducer = (state = initialState, action) => {
    switch (action.type) {
        case "INICIAR_SESION":
            return {
                ...state,
                usuario: action.sesion,
                autenticado: action.autenticado,
                perfilActivo: action.perfilActivo
            };
        case "SALIR_SESION":
            return {
                ...state,
                usuario: action.nuevoUsuario,
                autenticado: action.autenticado,
                perfilActivo: action.perfilActivo
            };
        case "ACTUALIZAR_USUARIO":
            return {
                ...state,
                usuario: action.nuevoUsuario,
                autenticado: action.autenticado,
                perfilActivo: action.perfilActivo
            };
        case "CAMBIAR_PERFIL":
            return {
                ...state,
                usuario: action.sesion,
                autenticado: action.autenticado,
                perfilActivo: action.perfilActivo
            }
        default:
            return state;
    }
};

export default sesionUsuarioReducer;