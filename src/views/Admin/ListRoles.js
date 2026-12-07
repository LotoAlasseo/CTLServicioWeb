import React, { useState, useEffect } from "react";
import { useStateValue } from "../../contexto/store";

import GridItem from "../../components/Grid/GridItem.js";
import GridContainer from "../../components/Grid/GridContainer.js";
import Button from "../../components/CustomButtons/Button.js";
import Card from "../../components/Card/Card.js";
import CardHeader from "../../components/Card/CardHeader.js";
import CardAvatar from "../../components/Card/CardAvatar.js";
import CardBody from "../../components/Card/CardBody.js";
import CardFooter from "../../components/Card/CardFooter.js";
import CardIcon from "../../components/Card/CardIcon.js";
import styles from "../../assets/jss/material-dashboard-react/views/dashboardStyle.js";
import Icon from "@material-ui/core/Icon";
import { TextField } from "@material-ui/core";

import { makeStyles } from "@material-ui/core/styles";
import { listaPerfiles, nuevoRol } from "../../actions/UsuarioAction.js";
import { Add } from "@material-ui/icons";

const useStyles = makeStyles(styles);

export default function ListRoles(props) {
    const [{ sesionUsuario }, dispatch] = useStateValue();

    const classes = useStyles();

    const [perfiles, setPerfiles] = useState([]);

    const [nvoRole, setRole] = useState({
        nombre: "",
        valido: true
    });

    const [count, setCount] = useState(0);

    useEffect(() => {
        listaPerfiles().then(response => {
            if (response.status === 200) {
                setPerfiles(response.data);
            }
        });

    }, [count]);

    const cambiarValores = e => {
        const { value } = e.target;
        setRole(anterior => ({
            ...anterior,
            nombre: value
        }));
        nuevoRol.name.length > 0 ?
            setRole(anterior => ({
            ...anterior,
            valido: true
            }))
            : setRole(anterior => ({
                ...anterior,
                valido: false
            }))
    }

    const agregarRol = e => {
        nvoRole.nombre.length > 0 ? 
        nuevoRol({ Nombre: nvoRole.nombre }).then(response => {
            if (response.status === 200) {
                dispatch({
                    type: "OPEN_SNACKBAR",
                    openMensaje: {
                        open: true,
                        mensaje: "Se agrego el nuevo rol: " + nvoRole,
                        severity: "success"
                    }
                })
                setRole({ nombre: "", valido: true });
                setCount(perfiles.length);
            }
            else {
                dispatch({
                    type: "OPEN_SNACKBAR",
                    openMensaje: {
                        open: true,
                        mensaje: "No se pudo agregar el Rol " + response.data,
                        severity: "error"
                    }
                })
            }
        })
        : setRole(anterior => ({
            ...anterior,
            valido: false
        }))
    }

    return (
        <div>
            <GridContainer>
                <GridItem xs={12} sm={12} md={6}>
                    <Card>
                        <CardHeader color="info" stats icon>
                            <CardIcon color="info">
                                <Icon>
                                    policy
                                </Icon>
                            </CardIcon>
                            <p className={classes.cardCategory}>Lista de </p>
                            <h4 className={classes.cardTitle}>Roles</h4>
                        </CardHeader>
                        <CardBody>
                            <GridContainer>
                                {perfiles.map((ele, key) =>
                                    <GridItem xs={12} sm={12} md={12} key={key}>
                                        <h4 className={classes.cardTitle}>{ele.name}</h4>
                                    </GridItem>
                                )}
                            </GridContainer>
                        </CardBody>
                        <CardFooter stat>
                            {console.log("nvoRol", nvoRole)}
                            {console.log("lon", nvoRole.nombre.length)}
                        </CardFooter>
                    </Card>
                </GridItem>
                <GridItem xs={12} sm={12} md={6}>
                    <Card>
                        <CardHeader color="info" stats icon>
                            <CardIcon color="info">
                                <Icon>
                                    add_circle_outline
                                </Icon>
                            </CardIcon>
                            <p className={classes.cardCategory}>Roles</p>
                            <h4 className={classes.cardTitle}>Agregar Nuevo Rol</h4>
                        </CardHeader>
                        <CardBody>
                            <GridContainer>
                                <GridItem xs={12} sm={12} md={12}>
                                    {nvoRole.valido ?
                                        <TextField
                                            name="nombre" value={nvoRole.nombre} onChange={cambiarValores} label="Nuevo Rol"
                                            margin="normal" fullWidth
                                        />
                                        :
                                        <TextField error helperText="No puede estar vacio el nombre de un rol"
                                            name="nombre" label="Nuevo Rol"
                                            value={nvoRole.nombre} onChange={cambiarValores}
                                            margin="normal" fullWidth
                                        />
                                    }
                                </GridItem>
                            </GridContainer>
                            <GridContainer justify="flex-end">
                                <GridItem >
                                    <Button type="submit" color="info" onClick={agregarRol} round>
                                        <Add />
                                    </Button>
                                </GridItem>
                            </GridContainer>
                        </CardBody>
                    </Card>
                </GridItem>
            </GridContainer>
        </div>
    );
};