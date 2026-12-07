import React, { useState, useEffect } from "react";
import { actualizarUsuario, addRole, listaPerfiles, verInfoUsuario, removeRole } from "../../actions/UsuarioAction"
import ImageUploader from 'react-images-upload';
import styles from "../../assets/jss/material-dashboard-react/views/dashboardStyle.js";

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
import CardIcon from "../../components/Card/CardIcon.js";

import Icon from "@material-ui/core/Icon";
import avatar from "../../hojitas.png";
import { Switch, TextField } from "@material-ui/core";
import { useStateValue } from "../../contexto/store";
import { obtenerDataImagen } from "../../actions/ImagenAction";

const useStyles = makeStyles(styles);

export default function VerProfile(props) {
    const [{ sesionUsuario }, dispatch] = useStateValue();

    let Paramvalue = props.match.params.id;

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

    const [perfiles, setPerfiles] = useState([]);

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

                //window.localStorage.setItem("token_seguridad", response.data.token);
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

    const chPerfil = (e, perfil) => {

        let nw = [];

        perfiles.map((lop, k) => {
            //console.log("ee", e.target.checked);
            nw.push({
                id: lop.id,
                name: lop.name,
                auto: lop.name === perfil ? e.target.checked : lop.auto,
                val: lop.val
            });
            if (e.target.checked !== lop.val && lop.name === perfil) {
                e.target.checked ? addRole({ UserName: usuario.userName, RoleNombre: perfil }) : removeRole({ UserName: usuario.userName, RoleName: perfil })
            }
        });

        setPerfiles(nw);
    }

    useEffect(() => {
        let ddd = { id: Paramvalue }
        verInfoUsuario(ddd).then(response => {
            if (response.status === 200) {
                setUsuario(response.data);

                if (response.data.imagenPerfil) {
                    setUsuario(anterior => ({
                        ...anterior,
                        fotoUrl: response.data.imagenPerfil.data
                    }))
                }
            } else {
                props.history.push("/admin/usuarios");
            }
        }).catch(error => {
            //props.history.push("/admin/usuarios");
        });
    }, []);

    useEffect(() => {
        listaPerfiles().then(response => {
            if (response.status === 200) {
                const per = [];
                response.data.map((ele, ke) => {

                    let ap = false;

                    if (usuario.perfiles) {
                        (usuario.perfiles.map(m => m === ele.name ? ap = true : null))
                        console.log("22", ele.name)
                    };

                    per.push({
                        id: ele.id,
                        name: ele.name,
                        auto: ap,
                        val: ap
                    })
                });
                setPerfiles(per);
            }
        });

    }, [usuario]);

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
                        <CardHeader color="info" stats icon>
                            <CardIcon color="info">
                                <Icon>
                                    person
                                </Icon>
                            </CardIcon>
                            <p className={classes.cardCategory}>Perfil de Usuario</p>
                            <h4 className={classes.cardTitle}>{usuario.userName}</h4>
                        </CardHeader>
                        {console.log("usuario", usuario)}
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
                                        name="uId" value={usuario.uId} onChange={cambiarValores} label="Usuario ID"
                                        margin="normal" fullWidth
                                    />
                                </GridItem>
                                <GridItem xs={12} sm={12} md={12}>
                                    <TextField
                                        name="nombreCompleto" value={usuario.nombreCompleto} onChange={cambiarValores} label="Nombre"
                                        margin="normal" fullWidth
                                    />
                                </GridItem>
                                <GridItem xs={12} sm={12} md={12}>
                                    <TextField
                                        name="email" value={usuario.email} onChange={cambiarValores} label="Correo Electronico"
                                        margin="normal" fullWidth
                                    />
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
                            <a href="#Imagen" onClick={e => e.preventDefault()}>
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
                <GridItem xs={12} sm={12} md={6}>
                    <Card>
                        <CardHeader color="info" stats icon>
                            <CardIcon color="info">
                                <Icon>
                                    group_work
                                </Icon>
                            </CardIcon>
                            <p className={classes.cardCategory}>Lista de </p>
                            <h4 className={classes.cardTitle}>Roles Asignados</h4>
                        </CardHeader>
                        <CardBody>
                            {perfiles.map((ele, key) =>
                                <GridContainer >
                                    <GridItem xs={12} sm={12} md={6}>
                                        <h4 className={classes.cardTitle}>{ele.name}</h4>
                                    </GridItem>
                                    <GridItem xs={12} sm={12} md={6}>
                                        <Switch checked={ele.auto} name="auto" color="primary" onChange={(event) => { chPerfil(event, ele.name) }} />
                                    </GridItem>
                                </GridContainer>
                            )}
                        </CardBody>
                    </Card>
                </GridItem>
                <GridItem xs={12} sm={12} md={6}>
                    <Card color="danger" stats icon>
                        <CardHeader color="danger" stats icon>
                            <CardIcon color="danger">
                                <Icon>
                                    security
                                </Icon>
                            </CardIcon>
                            <p className={classes.cardCategory}>Cambiar </p>
                            <h4 className={classes.cardTitle}>Password</h4>
                        </CardHeader>
                        <CardBody>
                            <GridContainer>
                                <GridItem xs={12} sm={12} md={12}>
                                    <TextField
                                        name="Password" value={usuario.Password} onChange={cambiarValores} label="Password"
                                        margin="normal" fullWidth type="password"
                                    />
                                </GridItem>
                                <GridItem xs={12} sm={12} md={12}>
                                    <TextField
                                        name="Confirmar" value={usuario.Confirmar} onChange={cambiarValores} label="Confirmar Password"
                                        margin="normal" fullWidth type="password"
                                    />
                                </GridItem>
                                <GridItem xs={12} sm={12} md={6}>
                                    <CardFooter>
                                        <Button type="submit" color="danger" onClick={actUsuario} round>Actualizar</Button>
                                    </CardFooter>
                                </GridItem>
                            </GridContainer>
                        </CardBody>
                    </Card>
                </GridItem>
            </GridContainer>
        </div>
    );
}
