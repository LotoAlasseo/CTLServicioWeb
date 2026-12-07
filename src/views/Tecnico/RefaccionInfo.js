import React, { useState, useEffect } from 'react';
import { useStateValue } from '../../contexto/store';

import styles from "../../assets/jss/material-dashboard-react/components/tableStyle.js";
import dashboardStyle from "../../assets/jss/material-dashboard-react/views/dashboardStyle.js";
import { makeStyles } from "@material-ui/core/styles";

import { Avatar, Dialog, DialogContent, DialogActions, Icon, IconButton, List, ListItem, ListItemText, ListItemAvatar, Paper, Toolbar, Tooltip } from '@material-ui/core';
import { AccessTime, Explore, ExploreOff, PhotoLibrary, PostAdd, PlayArrow, Receipt, TurnedIn, TurnedInNot } from '@material-ui/icons';
import ArrowBackIosIcon from '@material-ui/icons/ArrowBackIos';
import { infoRefaccion } from '../../actions/TecnicoAction';
import GridContainer from '../../components/Grid/GridContainer';
import GridItem from '../../components/Grid/GridItem';
import Card from '../../components/Card/Card';
import CardHeader from '../../components/Card/CardHeader';
import CardIcon from "../../components/Card/CardIcon.js";
import CardBody from "../../components/Card/CardBody.js";
import CardFooter from "../../components/Card/CardFooter.js";

const useStyles = makeStyles(styles);
const useStylesCard = makeStyles(dashboardStyle);

function RefacionInfo(props) {
    const classes = useStyles();
    const classesCard = useStylesCard();

    const [{ sesionUsuario }, dispatch] = useStateValue();

    let Paramvalue = props.match.params.id;

    const [refaccion, setRefaccion] = useState({
        movimientos: []
    });

    const backProv = e => {
        props.history.replace("/tecnico/refacciones/");
    };

    useEffect(() => {
        let param = {
            Tecnico: sesionUsuario.usuario.uId,
            Refaccion: Paramvalue
        }

        infoRefaccion(param).then(response => {
            if (response.status === 200) {
                setRefaccion(response.data);
            }
        }
        ).catch();

    }, []);

    return (
        <div>
            {console.log("ref", refaccion)}
            <Toolbar >
                <div style={{ flexGrow: 1 }}></div>
                <Tooltip title="Regresar">
                    <IconButton onClick={backProv}>
                        <ArrowBackIosIcon color="primary" />
                    </IconButton>
                </Tooltip>
            </Toolbar>
            <GridContainer>
                <GridItem xs={12} sm={6} md={6}>
                    <Card>
                        <CardHeader color="info" icon stats>
                            <CardIcon color="info">
                                <Icon>
                                    category
                                </Icon>
                            </CardIcon>
                            <p />
                            <h3 className={classesCard.cardTitle}>
                                {refaccion.clave}
                            </h3>
                        </CardHeader>
                        <CardBody>
                            <GridContainer>
                                <GridItem xs={3} sm={3} md={3}>Descripción </GridItem>
                                <GridItem xs={9} sm={9} md={9}>{refaccion.descripcion}</GridItem>
                                <GridItem xs={3} sm={3} md={3}>Asignados</GridItem>
                                <GridItem xs={9} sm={9} md={9}>{refaccion.existencia}</GridItem>
                            </GridContainer>
                        </CardBody>
                        <CardFooter chart>
                            <Icon>update</Icon>{new Date(refaccion.actualizacion).toLocaleDateString()} {new Date(refaccion.actualizacion).toLocaleTimeString()}
                        </CardFooter>
                    </Card>
                </GridItem>
                <GridItem xs={12} sm={12} md={12}>
                    <Card>
                        <CardHeader color="info">
                            Movimientos
                        </CardHeader>
                        <CardBody>
                            <List dense={true}>
                                {
                                    refaccion.movimientos.map((ele, key) =>

                                        <ListItem key={key}>
                                            <ListItemAvatar><Avatar>{ele.cantidad * ele.signo}</Avatar></ListItemAvatar>
                                            <ListItemText primary={`${ele.referencia} - ${ele.concepto}`} secondary={`${new Date(ele.fecha).toLocaleDateString()} ${new Date(ele.fecha).toLocaleTimeString()}`} />
                                        </ListItem>

                                    )}
                            </List>
                        </CardBody>
                    </Card>
                </GridItem>
            </GridContainer>
        </div>
    );
}

export default RefacionInfo;