import React, { useState, useEffect } from "react";
import { actualizarUsuario } from "../../actions/UsuarioAction"
import ImageUploader from 'react-images-upload';

// @material-ui/core components
import { makeStyles } from "@material-ui/core/styles";

// core components
import GridItem from "../../components/Grid/GridItem.js";
import GridContainer from "../../components/Grid/GridContainer.js";
import Button from "../../components/CustomButtons/Button.js";
import Card from "../../components/Card/Card.js";
import CardHeader from "../../components/Card/CardHeader.js";
import CardAvatar from "../../components/Card/CardAvatar.js";
import CardBody from "../../components/Card/CardBody.js";
import CardFooter from "../../components/Card/CardFooter.js";

import avatar from "../../hojitas.png";
import { TextField } from "@material-ui/core";
import { useStateValue } from "../../contexto/store";
import { obtenerDataImagen } from "../../actions/ImagenAction";

const styles = {
    cardCategoryWhite: {
        color: "rgba(255,255,255,.62)",
        margin: "0",
        fontSize: "14px",
        marginTop: "0",
        marginBottom: "0"
    },
    cardTitleWhite: {
        color: "#FFFFFF",
        marginTop: "0px",
        minHeight: "auto",
        fontWeight: "300",
        fontFamily: "'Roboto', 'Helvetica', 'Arial', sans-serif",
        marginBottom: "3px",
        textDecoration: "none"
    }
};

const useStyles = makeStyles(styles);

export default function UserProfile() {
    const [{ sesionUsuario }, dispatch] = useStateValue();

    const [usuario, setUsuario] = useState({
        nombreCompleto: '',
        email: '',
        Password: '',
        Confirmar: '',
        userName: '',
        imagenPerfil: null,
        fotoUrl: '',
        uId: 0
    });

    const cambiarValores = e => {
        const { name, value } = e.target;
        setUsuario(anterior => ({
            ...anterior,
            [name]: value
        }));
    }

    const classes = useStyles();

    const actUsuario = e => {
        e.preventDefault();
        //console.log("ss", usuario);
        actualizarUsuario(usuario, dispatch).then(response => {
            if (response.status === 200) {
                dispatch({
                    type: "OPEN_SNACKBAR",
                    openMensaje: {
                        open: true,
                        mensaje: "Se guardaron los cambios en el Perfil",
                        severity: "success"
                    }
                })

                window.localStorage.setItem("token_seguridad", response.data.token);
            } else {
                dispatch({
                    type: "OPEN_SNACKBAR",
                    openMensaje: {
                        open: true,
                        mensaje: "No se pudieron guardar los cambios: " + Object.keys(response.data.errors),
                        severity: "error"
                    }
                })
            }
            //console.log("se actualizo usuario");
        }).catch(error => {
            console.log(error);
        })
        //console.log(usuario);
    }

    useEffect(() => {
        console.log("lll",sesionUsuario);
        setUsuario(sesionUsuario.usuario);
        setUsuario(anterior => ({
            ...anterior,
            fotoUrl: sesionUsuario.usuario.imagenPerfil ? sesionUsuario.usuario.imagenPerfil.data : null
        }))
    }, []);

    const subirFoto = (imagenes) => {
        const foto = imagenes[0];
        const fotoUrl = URL.createObjectURL(foto);

        obtenerDataImagen(foto).then(respuesta => {
            //console.log('resp', respuesta);
            setUsuario(anterior => ({
                ...anterior,
                imagenPerfil: respuesta,
                fotoUrl: fotoUrl
            }));
        });
    };

    return (
        <div>
            <GridContainer>
                <GridItem xs={12} sm={12} md={8}>
                    <Card>
                        <CardHeader color="primary">
                            <h4 className={classes.cardTitleWhite}>Perfil de Usuario</h4>
                            <p className={classes.cardCategoryWhite}>Completa la informaci&oacute;n</p>
                        </CardHeader>
                        {console.log("lll", sesionUsuario)}
                        <CardBody>
                            <GridContainer>
                                <GridItem xs={12} sm={12} md={6}>
                                    <TextField
                                        name="userName" value={usuario.userName} onChange={cambiarValores} label="Usuario"
                                        margin="normal" fullWidth
                                    />
                                </GridItem>
                                <GridItem xs={12} sm={12} md={6}>
                                    <TextField
                                        name="email" value={usuario.email} onChange={cambiarValores} label="Correo Electronico"
                                        margin="normal" fullWidth
                                    />
                                </GridItem>
                            </GridContainer>
                            <GridContainer>
                                <GridItem xs={12} sm={12} md={12}>
                                    <TextField
                                        name="nombreCompleto" value={usuario.nombreCompleto} onChange={cambiarValores} label="Nombre"
                                        margin="normal" fullWidth
                                    />
                                </GridItem>
                                <GridItem xs={12} sm={12} md={6}>
                                    <TextField
                                        name="Password" value={usuario.Password} onChange={cambiarValores} label="Password"
                                        margin="normal" fullWidth type="password"
                                    />
                                </GridItem>
                                <GridItem xs={12} sm={12} md={6}>
                                    <TextField
                                        name="Confirmar" value={usuario.Confirmar} onChange={cambiarValores} label="Confirmar Password"
                                        margin="normal" fullWidth type="password"
                                    />
                                </GridItem>
                                <GridItem xs={12} sm={12} md={6}>

                                </GridItem>
                            </GridContainer>
                        </CardBody>
                        <CardFooter>
                            <Button type="submit" color="primary" onClick={actUsuario} round>Actualizar</Button>
                        </CardFooter>
                    </Card>
                </GridItem>
                <GridItem xs={12} sm={12} md={4}>
                    <Card profile>
                        <CardAvatar profile>
                            <a href="#pablo" onClick={e => e.preventDefault()}>
                                <img src={usuario.fotoUrl || avatar} alt="..." />
                            </a>
                        </CardAvatar>
                        <CardBody profile>

                            <h4 className={classes.cardTitle}>
                                {usuario.nombreCompleto}
                            </h4>
                            <h6 className={classes.cardCategory}>
                                {usuario.email}
                            </h6>

                            <ImageUploader
                                withIcon={false}
                                buttonText='Seleciona una imagen de perfil'
                                onChange={subirFoto}
                                imgExtension={['.jpg', '.gif', '.png', '.gif', '.jpeg']}
                                maxFileSize={5242880}
                                buttonStyles={{ color: "primary" }}
                                singleImage={true}
                            />
                        </CardBody>
                    </Card>
                </GridItem>
            </GridContainer>
        </div>
    );
}
