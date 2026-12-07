import React, { useState, useEffect } from 'react';
import styles from "../../assets/jss/material-dashboard-react/views/dashboardStyle.js";
import { makeStyles } from "@material-ui/core/styles";
import Icon from "@material-ui/core/Icon";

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

import { Chip, TextField } from "@material-ui/core";
import { useStateValue } from "../../contexto/store";
import { listadoUsuarios } from '../../actions/UsuarioAction.js';
import { GroupWork, Policy } from '@material-ui/icons';

const useStyles = makeStyles(styles);

function ListaUsuarios(props) {
    const classes = useStyles();

    const [listaUsr, setListaUsr] = useState([]);

    useEffect(() => {
        listadoUsuarios().then(response => {
            setListaUsr(response.data);
        });
    }, []
    );

    const verPerfil = (e, k) => {
        e.preventDefault();
        props.history.push("/admin/profile/" + k);
    }

    return (
        <div>
            <GridContainer>
                {listaUsr.map((usr, key) =>
                    <GridItem xs={12} sm={12} md={6} key={key}>
                        <Card>
                            <CardHeader color="info" stats icon>
                                <CardIcon color="info">
                                    <Icon>
                                        person
                                </Icon>
                                </CardIcon>
                                <p className={classes.cardCategory}>Perfil de Usuario</p>
                                <h4 className={classes.cardTitle}>{usr.userName}</h4>
                            </CardHeader>
                            {console.log("listaUsr", listaUsr)}
                            <CardBody>
                                <h4 className={classes.cardTitle}>
                                    <GridContainer>
                                        <GridItem xs={3} sm={3} md={3}>
                                            Usuario:
                                        </GridItem>
                                        <GridItem xs={9} sm={9} md={9}>
                                            {usr.userName}
                                        </GridItem>
                                    </GridContainer>
                                </h4>
                                <h4 className={classes.cardTitle}>
                                    <GridContainer>
                                        <GridItem xs={3} sm={3} md={3}>
                                            Nombre:
                                        </GridItem>
                                        <GridItem xs={9} sm={9} md={9}>
                                            {usr.nombreCompleto}
                                        </GridItem>
                                    </GridContainer>
                                </h4>
                                <h4 className={classes.cardTitle}>
                                    <GridContainer>
                                        <GridItem xs={3} sm={3} md={3}>
                                            Correo:
                                        </GridItem>
                                        <GridItem xs={9} sm={9} md={9}>
                                            {usr.email}
                                        </GridItem>
                                    </GridContainer>
                                </h4>
                                <h4 className={classes.cardTitle}>
                                    <GridContainer>
                                        <GridItem xs={3} sm={3} md={3}>
                                            GUID:
                                        </GridItem>
                                        <GridItem xs={9} sm={9} md={9}>
                                            {usr.id}
                                        </GridItem>
                                    </GridContainer>
                                </h4>
                                <h4 className={classes.cardTitle}>
                                    <GridContainer>
                                        <GridItem xs={3} sm={3} md={3}>
                                            Usuario ID:
                                        </GridItem>
                                        <GridItem xs={9} sm={9} md={9}>
                                            {usr.uId}
                                        </GridItem>
                                    </GridContainer>
                                    
                                </h4>
                                <GridContainer justify="center" >
                                    {usr.perfiles.map((ele, k) =>
                                        <GridItem xs key={k} >
                                            <Chip icon={<Policy />} label={ele} color="primary" size="small" variant="outlined" />
                                        </GridItem>
                                    )}
                                </GridContainer>
                            </CardBody>
                            <CardFooter stats>
                                <Button type="submit" color="primary" onClick={(event) => verPerfil(event, usr.id)} round>Actualizar</Button>
                            </CardFooter>
                        </Card>
                    </GridItem>
                )}
            </GridContainer>
        </div>
    );
};

export default ListaUsuarios;