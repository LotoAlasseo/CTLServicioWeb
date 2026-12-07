import React, { useState } from 'react';
import { TextField } from "@material-ui/core";
// @material-ui/core
import { makeStyles } from "@material-ui/core/styles";
import styles from "../../assets/jss/material-dashboard-react/layouts/adminStyle.js";
//import styles from "../../assets/jss/material-dashboard-react/views/dashboardStyle.js";
//import styles from "../../assets/jss/material-dashboard-react/components/sidebarStyle.js";
import GridItem from "../../components/Grid/GridItem.js";
import GridContainer from "../../components/Grid/GridContainer.js";
import Button from "../../components/CustomButtons/Button.js";
import Card from "../../components/Card/Card.js";
import CardHeader from "../../components/Card/CardHeader.js";
import CardBody from "../../components/Card/CardBody.js";
import CardFooter from "../../components/Card/CardFooter.js";
import { loginUsuario } from '../../actions/UsuarioAction.js';

import bgImage from "../../assets/img/assessments.png";
import { useStateValue } from '../../contexto/store.js';
import { withRouter } from 'react-router-dom';

const useStyles = makeStyles(styles);

const Login = (props) => {
    const mainPanel = React.createRef();

    const [{ usuarioSesion }, dispatch] = useStateValue();

    const [usuario, setUsuario] = useState({
        Email: '',
        Password: ''
    });

    const ingresarValoresMemoria = e => {
        const { name, value } = e.target;
        setUsuario(anterior => ({
            ...anterior,
            [name]: value
        }));
    };

    const iniciarUsuario = e => {
        e.preventDefault();
        loginUsuario(usuario, dispatch).then(response => {
            //console.log('login exitoso', response);
            if (response.status === 200) {
                window.localStorage.setItem('token_seguridad', response.data.token);
                props.history.push(window.localStorage.getItem("perfil_activo") ? "/" : "/perfil");
            } else {
                dispatch({
                    type: "OPEN_SNACKBAR",
                    openMensaje: {
                        open: true,
                        mensaje: "No se pudo inciar sesion",
                        severity: "error"
                    }
                })
            }
        });
    };

    const classes = useStyles();

    return (
        <div className={classes.mainPanel} ref={mainPanel}
            style={{
                backgroundImage: "url(" + bgImage + ")",
                zIndex: "1",
                minHeight: "100vh",
                width: "100%",
                display: "block",
                top: "0",
                left: "0",
                backgroundSize: "cover",
                backgroundPosition: "center center"
            }}>
            <GridContainer
                direction="column"
                justify="center"
                alignItems="center"
                style={{ minHeight: '100vh' }}
            >
                <GridItem>
                    <Card>
                        <CardHeader color="primary" >
                            <h4 className={classes.cardTitleWhite}>Iniciar Sesión</h4>
                            <p className={classes.cardCategoryWhite}>Ingresa la información requerida</p>
                        </CardHeader>
                        <CardBody>
                            <GridContainer>
                                <GridItem xs={12} sm={12} md={12}>
                                    <TextField
                                        name="Email" value={usuario.Email} onChange={ingresarValoresMemoria} label="Correo Electronico"
                                        margin="normal" fullWidth
                                    />
                                </GridItem>
                                <GridItem xs={12} sm={12} md={12}>
                                    <TextField
                                        name="Password" value={usuario.Password} onChange={ingresarValoresMemoria} label="Password"
                                        margin="normal" fullWidth type="password"
                                    />
                                </GridItem>
                            </GridContainer>
                        </CardBody>
                        <CardFooter>
                            <Button type="submit" onClick={iniciarUsuario} color="primary" fullWidth>Iniciar</Button>
                        </CardFooter>
                    </Card>
                </GridItem>
            </GridContainer>
        </div>
    );
};

export default withRouter(Login);