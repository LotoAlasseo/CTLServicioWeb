import React, { useState, useEffect } from "react";
import styles from "../../assets/jss/material-dashboard-react/views/dashboardStyle.js";

// @material-ui/core components
import { makeStyles } from "@material-ui/core/styles";

// core components
import GridItem from "../../components/Grid/GridItem.js";
import GridContainer from "../../components/Grid/GridContainer.js";
import Button from "../../components/CustomButtons/Button.js";
import Card from "../../components/Card/Card.js";
import CardHeader from "../../components/Card/CardHeader.js";
import CardBody from "../../components/Card/CardBody.js";
import CardFooter from "../../components/Card/CardFooter.js";

import { TextField } from "@material-ui/core";
import { useStateValue } from "../../contexto/store";
import CardIcon from "../../components/Card/CardIcon.js";
import { PersonAdd } from "@material-ui/icons";
import { nuevoUsuario } from "../../actions/UsuarioAction.js";

const useStyles = makeStyles(styles);

export default function AgregarUsuario(props) {
    const [{ sesionUsuario }, dispatch] = useStateValue();

    const classes = useStyles();

    const [usuario, setUsuario] = useState({
        nombreCompleto: '',
        email: '',
        Password: '',
        Confirmar: '',
        userName: '',
        uId: 0
    });

    const [validador, setValidador] = useState({
        nombre: true,
        email: true,
        pass: true,
        user: true,
        uid: true,
        confirmar: true,
        iguales: true
    });

    const cambiarValores = e => {
        const { name, value } = e.target;
        setUsuario(anterior => ({
            ...anterior,
            [name]: value
        }));
        //usuario.[name].length > 0 ? setValidador(anterior => ({ ...anterior, nombre: true })) : setValidador(anterior => ({ ...anterior, nombre: false }))
    }

    useEffect(() => {
        if (usuario.Password === usuario.Confirmar) {
            setValidador(anterior => ({ ...anterior, iguales: true }));
        } else {
            setValidador(anterior => ({ ...anterior, iguales: false }));
        }
    }, [usuario]);

    const cambiarValoresPass = e => {
        e.preventDefault();

        const { name, value } = e.target;
        setUsuario(anterior => ({
            ...anterior,
            [name]: value
        }));

        if (usuario.Password === usuario.Confirmar) {
            setValidador(anterior => ({ ...anterior, iguales: true }));
        } else {
            setValidador(anterior => ({ ...anterior, iguales: false }));
        }
    }

    const addUsuario = e => {
        e.preventDefault();

        let validador = true;

        if (usuario.nombreCompleto.length < 1) {
            setValidador(anterior => ({ ...anterior, nombre: false }));
            validador = false;
        }

        if (usuario.email.length < 1) {
            setValidador(anterior => ({ ...anterior, email: false }));
            validador = false;
        }

        if (usuario.Password.length < 1) {
            setValidador(anterior => ({ ...anterior, pass: false }));
            validador = false;
        }

        if (usuario.Confirmar.length < 1) {
            setValidador(anterior => ({ ...anterior, confirmar: false }));
            validador = false;
        }

        if (usuario.userName.length < 1) {
            setValidador(anterior => ({ ...anterior, user: false }));
            validador = false;
        }

        if (usuario.uId.length < 1) {
            setValidador(anterior => ({ ...anterior, uid: false }));
            validador = false;
        }

        if (usuario.Password === usuario.Confirmar) {
            setValidador(anterior => ({ ...anterior, iguales: true }));
        } else {
            setValidador(anterior => ({ ...anterior, iguales: false }));
            validador = false;
        }

        let param = {
            UserName: usuario.userName,
            Email: usuario.email,
            NombreCompleto: usuario.nombreCompleto,
            Password: usuario.Password,
            UId: parseInt(usuario.uId)
        }

        if (validador) {

            nuevoUsuario(param).then(response => {
                if (response.status === 200) {
                    dispatch({
                        type: "OPEN_SNACKBAR",
                        openMensaje: {
                            open: true,
                            mensaje: "Se agrego el usuario",
                            severity: "success"
                        }
                    })
                    props.history.replace("/admin/usuarios");
                } else {
                    dispatch({
                        type: "OPEN_SNACKBAR",
                        openMensaje: {
                            open: true,
                            mensaje: "No se pudo agregar el usuario revise la información",
                            severity: "error"
                        }
                    })
                }
            }).catch(response => {
                {console.log("error", response)}
                dispatch({
                    type: "OPEN_SNACKBAR",
                    openMensaje: {
                        open: true,
                        mensaje: "No se pudieron guardar los cambios: " + Object.keys(response),
                        severity: "error"
                    }
                })
            });

        }
    }

    return (
        <div>
            <GridContainer>
                <GridItem xs={12} sm={12} md={12}>
                    <Card>
                        <CardHeader color="info" stats icon>
                            <CardIcon color="primary">
                                <PersonAdd />
                            </CardIcon>
                            <p className={classes.cardCategory}>Completa la informaci&oacute;n</p>
                            <h4 className={classes.cardTitle}>Nuevo Usuario</h4>
                        </CardHeader>
                        {console.log("lll", usuario)}
                        {console.log("222", validador)}
                        <CardBody>
                            <GridContainer>
                                <GridItem xs={12} sm={12} md={6}>
                                    {validador.user ?
                                        <TextField
                                            name="userName" value={usuario.userName} onChange={cambiarValores} label="Usuario"
                                            margin="normal" fullWidth
                                        />
                                        : <TextField error helperText="No puede estar vacio"
                                            name="userName" value={usuario.userName} onChange={cambiarValores} label="Usuario"
                                            margin="normal" fullWidth
                                        />
                                    }
                                </GridItem>
                                <GridItem xs={12} sm={12} md={6}>
                                    {validador.uid ?
                                        <TextField
                                            name="uId" value={usuario.uId} onChange={cambiarValores} label="Usuario Id"
                                            margin="normal" fullWidth
                                        />
                                        : <TextField error helperText="No puede estar vacio"
                                            name="uId" value={usuario.uId} onChange={cambiarValores} label="Usuario Id"
                                            margin="normal" fullWidth
                                        />
                                    }
                                </GridItem>
                            </GridContainer>
                            <GridContainer>
                                <GridItem xs={12} sm={12} md={12}>
                                    {validador.nombre ?
                                        <TextField
                                            name="nombreCompleto" value={usuario.nombreCompleto} onChange={cambiarValores} label="Nombre"
                                            margin="normal" fullWidth
                                        />
                                        : <TextField error helperText="No puede estar vacio"
                                            name="nombreCompleto" value={usuario.nombreCompleto} onChange={cambiarValores} label="Nombre"
                                            margin="normal" fullWidth
                                        />
                                    }
                                </GridItem>
                                <GridItem xs={12} sm={12} md={12}>
                                    {validador.email ?
                                        <TextField
                                            name="email" value={usuario.email} onChange={cambiarValores} label="Correo Electronico"
                                            margin="normal" fullWidth
                                        />
                                        : <TextField error helperText="No puede estar vacio"
                                            name="email" value={usuario.email} onChange={cambiarValores} label="Correo Electronico"
                                            margin="normal" fullWidth
                                        />
                                    }
                                </GridItem>
                                <GridItem xs={12} sm={12} md={6}>
                                    {validador.pass ?
                                        <TextField
                                            name="Password" value={usuario.Password} onChange={cambiarValoresPass} label="Password"
                                            margin="normal" fullWidth type="password"
                                        />
                                        : <TextField error helperText="No puede estar vacio"
                                            name="Password" value={usuario.Password} onChange={cambiarValoresPass} label="Password"
                                            margin="normal" fullWidth type="password"
                                        />
                                    }
                                </GridItem>
                                <GridItem xs={12} sm={12} md={6}>
                                    {validador.confirmar && validador.iguales ?
                                        <TextField
                                            name="Confirmar" value={usuario.Confirmar} onChange={cambiarValoresPass} label="Confirmar Password"
                                            margin="normal" fullWidth type="password"
                                        />
                                        : <TextField error helperText={validador.iguales ? "No puede estar vacio" : "Las contraseñas no coinciden "}
                                            name="Confirmar" value={usuario.Confirmar} onChange={cambiarValoresPass} label="Confirmar Password"
                                            margin="normal" fullWidth type="password"
                                        />
                                    }
                                </GridItem>
                                <GridItem xs={12} sm={12} md={6}>

                                </GridItem>
                            </GridContainer>
                        </CardBody>
                        <CardFooter>
                            <Button type="submit" color="primary" onClick={addUsuario} round>Agregar</Button>
                        </CardFooter>
                    </Card>
                </GridItem>

            </GridContainer>
        </div>
    );
};