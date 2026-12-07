import React, { useEffect, useState } from "react";
import styles from "../../assets/jss/material-dashboard-react/views/dashboardStyle.js";

import { makeStyles } from "@material-ui/core/styles";
import { Icon, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from "@material-ui/core";

import GridContainer from "../../components/Grid/GridContainer.js";
import GridItem from "../../components/Grid/GridItem.js";
import Card from "../../components/Card/Card.js";
import CardHeader from "../../components/Card/CardHeader.js";
import CardIcon from "../../components/Card/CardIcon.js";
import CardBody from "../../components/Card/CardBody.js";
import CardFooter from "../../components/Card/CardFooter.js";

import AccessTime from "@material-ui/icons/AccessTime";
import { dashboardSuper } from "../../actions/SupervisorAction.js";

const useStyles = makeStyles(styles);

function Tablero() {
    const classes = useStyles();

    const [dd, setDd] = useState(0);

    const [h, setH] = useState(true);

    const [tablero, setTablero] = useState({
        tecnicos: [],
        clientes: []
    })

    useEffect(() => {

        const id = setInterval(() => {
            setDd(c => c + 1);
            if (dd < 5) {
                setDd(0);
                setH(!h);
            }
        }, 60000);


            dashboardSuper().then(response => {
                if (response.status === 200) {
                    setTablero(response.data);
                }
            }).catch(() => {
                setTablero({
                    tecnicos: [],
                    clientes: []
                });
            });

        return () => clearInterval(id);

    }, [dd, h]);

    useEffect(() => {
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.getRegistrations().then(registrations => {
                registrations.forEach(registration => {
                    registration.unregister();
                });
            });
        }
    }, []);

    return (
        <div>
            {console.log("dash", tablero)}
            <GridContainer>
                <GridItem xs={12} sm={6} md={4}>
                    <Card >
                        <CardHeader color="info" stats icon>
                            <CardIcon color="info">
                                <Icon>assignment</Icon>
                            </CardIcon>
                            <p className={classes.cardCategory}>Asignados</p>
                            <h3 className={classes.cardTitle}>
                                {tablero.asignados}
                            </h3>
                        </CardHeader>
                        <CardFooter stats>
                            <div className={classes.stats}>
                                <AccessTime /> Recién actualizado
                            </div>
                        </CardFooter>
                    </Card>
                </GridItem>
                <GridItem xs={12} sm={6} md={4}>
                    <Card >
                        <CardHeader color="warning" stats icon>
                            <CardIcon color="danger">
                                <Icon>assignment_turned_in</Icon>
                            </CardIcon>
                            <p className={classes.cardCategory}>En Seguimiento</p>
                            <h3 className={classes.cardTitle}>
                                {tablero.seguimientos}
                            </h3>
                        </CardHeader>
                        <CardFooter stats>
                            <div className={classes.stats}>
                                <AccessTime /> Mes actual.
                            </div>
                        </CardFooter>
                    </Card>
                </GridItem>
                <GridItem xs={12} sm={6} md={4}>
                    <Card >
                        <CardHeader color="primary" stats icon>
                            <CardIcon color="primary">
                                <Icon>
                                    task
                                </Icon>
                            </CardIcon>
                            <p className={classes.cardCategory}>Completos</p>
                            <h3 className={classes.cardTitle}>
                                {tablero.completados}
                            </h3>
                        </CardHeader>
                        <CardFooter stats>
                            <div className={classes.stats}>
                                <AccessTime />  Mes actual.
                            </div>
                        </CardFooter>
                    </Card>
                </GridItem>
                <GridItem xs={12} sm={12} md={6}>
                    <Card>
                        <CardHeader color="warning">
                            <h4 className={classes.cardTitleWhite}>Clientes</h4>
                        </CardHeader>
                        <CardBody>
                            <TableContainer>
                                <Table size="small">
                                    <TableHead>
                                        <TableRow>
                                            <TableCell align="center">
                                                Cliente
                                            </TableCell>
                                            <TableCell align="center">
                                                Reportes
                                            </TableCell>
                                            <TableCell align="center">
                                                Pendientes
                                            </TableCell>
                                            <TableCell align="center">
                                                Completados
                                            </TableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {tablero.clientes.map((row, key) => (
                                            <TableRow key={key} hover>
                                                <TableCell component="th" scope="row" >
                                                    {row.nombre}
                                                </TableCell>
                                                <TableCell align="center">{row.reportes}</TableCell>
                                                <TableCell align="center">{row.pendientes}</TableCell>
                                                <TableCell align="center">{row.completos}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </TableContainer>
                        </CardBody>
                    </Card>
                </GridItem>
                <GridItem xs={12} sm={12} md={6}>
                    <Card>
                        <CardHeader color="info">
                            <h4 className={classes.cardTitleWhite}>Tecnicos</h4>
                        </CardHeader>
                        <CardBody>
                            <TableContainer>
                                <Table size="small">
                                    <TableHead>
                                        <TableRow>
                                            <TableCell align="center">
                                                Tecnico
                                            </TableCell>
                                            <TableCell align="center">
                                                Asignados
                                            </TableCell>
                                            <TableCell align="center">
                                                Pendientes
                                            </TableCell>
                                            <TableCell align="center">
                                                Completos
                                            </TableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {tablero.tecnicos.map((row, key) => (
                                            <TableRow key={key} hover>
                                                <TableCell component="th" scope="row" >
                                                    {row.tecnico}
                                                </TableCell>
                                                <TableCell align="center">{row.asignados}</TableCell>
                                                <TableCell align="center">{row.pendientes}</TableCell>
                                                <TableCell align="center">{row.completados}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </TableContainer>
                        </CardBody>
                    </Card>
                </GridItem>
                <GridItem xs={12} sm={12} md={12}>
                    <Card>
                        <CardBody>
                            <GridContainer>
                                <GridItem xs={12} sm={6} md={3}>
                                    Actualización CTL
                                </GridItem>
                                <GridItem xs={12} sm={6} md={3}>
                                    {new Date(tablero.deCTL).toLocaleDateString()} {new Date(tablero.deCTL).toLocaleTimeString()}
                                </GridItem>
                                <GridItem xs={12} sm={6} md={3}>
                                    Actualización Azure
                                </GridItem>
                                <GridItem xs={12} sm={6} md={3}>
                                    {new Date(tablero.actl).toLocaleDateString()} {new Date(tablero.actl).toLocaleTimeString()}
                                </GridItem>
                                <GridItem xs={12} sm={6} md={3}>
                                    Hora Servidor
                                </GridItem>
                                <GridItem xs={12} sm={6} md={3}>
                                    {new Date(tablero.horaServidor).toLocaleDateString()} {new Date(tablero.horaServidor).toLocaleTimeString()}
                                </GridItem>
                                <GridItem xs={12} sm={6} md={3}>
                                    Hora Local
                                </GridItem>
                                <GridItem xs={12} sm={6} md={3}>
                                    {new Date(tablero.horaLocal).toLocaleDateString()} {new Date(tablero.horaLocal).toLocaleTimeString()}
                                </GridItem>
                            </GridContainer>
                        </CardBody>
                    </Card>
                </GridItem>
            </GridContainer>
        </div>
    );
}

export default Tablero;