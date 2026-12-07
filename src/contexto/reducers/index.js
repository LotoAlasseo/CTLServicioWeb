import sesionUsuarioReducer from './sesionUsuarioReducer';
import openSBReducer from './openSBReducer';

export const mainReducer = ({ sesionUsuario, openSnackbar }, action) => {
    return {
        sesionUsuario: sesionUsuarioReducer(sesionUsuario, action),
        openSnackbar: openSBReducer(openSnackbar, action)
    }
}