import React from 'react';
import { useStateValue } from '../contexto/store';
import { Route, Redirect } from 'react-router-dom';

function RutaSegura({ component: Componet, ...rest }) {
    const [{ sesionUsuario }, dispatch] = useStateValue();

    return (
        <Route {...rest} >
            {
                (props) => sesionUsuario ?
                    (
                        sesionUsuario.autenticado === true ?
                            (
                                window.localStorage.getItem("perfil_activo") ?
                                    (
                                        <Componet {...props} {...rest} />
                                    )
                                    :
                                    <Redirect to="/perfil" />
                            )
                            :
                            <Redirect to="/login" />
                    )
                    :
                    <Redirect to="/login" />
            }
        </Route>
    )
}

export default RutaSegura;