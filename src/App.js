import React, { useState, useEffect } from 'react';
import Principal from './components/Principal';

import './custom.css'
import RutaSegura from './components/RutaSegura';
import { Route } from 'react-router-dom';
import Login from './views/UserProfile/Login';
import { obtenerUsuarioActual } from './actions/UsuarioAction';
import { useStateValue } from './contexto/store';
import { Snackbar } from '@material-ui/core';
import Alert from '@material-ui/lab/Alert';
import SelectPerfil from './views/UserProfile/SelectPerfil';


function App() {
    //static displayName = App.name;
    const [{ openSnackbar }, dispatch] = useStateValue();
    const [iniciaApp, setIniciaApp] = useState(false);

    useEffect(() => {
        obtenerUsuarioActual(dispatch).then((response) => {
            setIniciaApp(true);
        }).catch((error) => {
            setIniciaApp(true);
        });
    }, [iniciaApp]);

    return iniciaApp === false ? null : (
        <React.Fragment>
            <Snackbar
                anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
                open={openSnackbar ? openSnackbar.open : false}
                autoHideDuration={3000}
                ContentProps={{ "aria-describedby": "message-id" }}
                
                onClose={() =>
                    dispatch({
                        type: "OPEN_SNACKBAR",
                        openMensaje: {
                            open: false,
                            mensaje: "",
                            severity: ""
                        }
                    })

                }
            >
                <Alert severity={openSnackbar ? openSnackbar.severity : "warning"} variant="filled">
                    {openSnackbar ? openSnackbar.mensaje : ""}
                </Alert>
            </Snackbar>
            
            <RutaSegura exact path="/" component={Principal} />
            <Route exact path="/login" component={Login} />
            <Route exact path="/perfil" component={SelectPerfil} />
        </React.Fragment>
    )
};

export default App;
