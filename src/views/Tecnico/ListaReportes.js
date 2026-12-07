import React, { useState, useEffect } from 'react';

import { useStateValue } from '../../contexto/store';

import styles from "../../assets/jss/material-dashboard-react/components/tableStyle.js";
import stylesTab from "../../assets/jss/material-dashboard-react/views/dashboardStyle.js";
import { makeStyles } from "@material-ui/core/styles";

import { IconButton, Paper, Table, TableBody, TableCell, TableContainer, TableHead, Typography, TableRow } from '@material-ui/core';
import ArrowForwardIosIcon from '@material-ui/icons/ArrowForwardIos';
import TurnedInIcon from '@material-ui/icons/TurnedIn';
import TurnedInNotIcon from '@material-ui/icons/TurnedInNot';
import DoneOutlineIcon from '@material-ui/icons/DoneOutline';
import DoneIcon from '@material-ui/icons/Done';
import PriorityHighIcon from '@material-ui/icons/PriorityHigh';

import Hidden from "@material-ui/core/Hidden";
import { listaReportes } from '../../actions/TecnicoAction';
import Card from '../../components/Card/Card';
import CardHeader from '../../components/Card/CardHeader';
import CardIcon from "../../components/Card/CardIcon.js";
import CardBody from '../../components/Card/CardBody';
import CardFooter from '../../components/Card/CardFooter';
import GridContainer from '../../components/Grid/GridContainer';
import GridItem from '../../components/Grid/GridItem';

const useStyles = makeStyles(styles);
const useStylesTab = makeStyles(stylesTab);

function ListaReportes(props) {
    const classes = useStyles();
    const classesTab = useStylesTab();

    const [{ sesionUsuario },] = useStateValue();

    const [reportes, setReportes] = useState([])

    useEffect(() => {

        listaReportes(sesionUsuario.usuario.uId).then(response => {
            if (response.status === 200) {
                setReportes(response.data);
            }
        }
        ).catch(_error => {
            console.error("Error al cargar los reportes:", _error);
        });

    }, []);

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
            {console.log("reportes", reportes)}
            <Hidden only={['xs', 'sm', 'md']} >
                <TableContainer component={Paper} style={{ minHeight: '75vh', maxHeight: '75hv' }}>
                    <Table size='small' stickyHeader>
                        <TableHead className={classes["infoTableHeader"]}>
                            <TableRow classsName={classes.TableHead}>
                                <TableCell className={classes.tableCell + " " + classes.tableHeadCell} align="center">
                                    <PriorityHighIcon />
                                </TableCell>
                                <TableCell className={classes.tableCell + " " + classes.tableHeadCell} align="center">
                                    Reporte
                                </TableCell>
                                <TableCell className={classes.tableCell + " " + classes.tableHeadCell} align="center">
                                    Estatus
                                </TableCell>
                                <TableCell className={classes.tableCell + " " + classes.tableHeadCell} align="center">
                                    Fecha
                                </TableCell>
                                <TableCell className={classes.tableCell + " " + classes.tableHeadCell} align="center">
                                    Equipo
                                </TableCell>
                                <TableCell className={classes.tableCell + " " + classes.tableHeadCell} align="center">
                                    Cliente
                                </TableCell>
                                <TableCell className={classes.tableCell + " " + classes.tableHeadCell} align="center">
                                    Ubicación
                                </TableCell>
                                <TableCell className={classes.tableCell + " " + classes.tableHeadCell} align="center">
                                    Domicilio
                                </TableCell>
                                <TableCell className={classes.tableCell + " " + classes.tableHeadCell} align="center">
                                    Problema
                                </TableCell>
                                <TableCell className={classes.tableCell + " " + classes.tableHeadCell} align="center">
                                    Contacto
                                </TableCell>
                                <TableCell className={classes.tableCell + " " + classes.tableHeadCell} align="center">
                                    Teléfono
                                </TableCell>
                                <TableCell className={classes.tableCell + " " + classes.tableHeadCell} align="center">
                                    Horario
                                </TableCell>
                                <TableCell className={classes.tableCell + " " + classes.tableHeadCell} align="center" />
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {reportes.map((ele, key) =>
                                <TableRow className={classes.tableBodyRow} hover key={key} onClick={e => { props.history.push(`/tecnico/reporte/${ele.servicioId}`); }}>
                                    <TableCell className={classes.tableCell} align="center">
                                        {ele.prioridad < 999 ? ele.prioridad : <DoneIcon />}
                                    </TableCell>
                                    <TableCell className={classes.tableCell} align="center">
                                        {ele.tipo === 'R' ? "Remanufactura " : "Servicio "}
                                        {ele.servicioId}
                                    </TableCell>
                                    <TableCell className={classes.tableCell} align="center">
                                        {ele.estatus}
                                    </TableCell>
                                    <TableCell className={classes.tableCell} align="center">
                                        {new Date(ele.fecha).toLocaleDateString()} {new Date(ele.fecha).toLocaleTimeString()}
                                    </TableCell>
                                    <TableCell className={classes.tableCell} >
                                        {ele.equipoId} - {ele.modelo} - {ele.serie}
                                    </TableCell>
                                    <TableCell className={classes.tableCell} >
                                        {ele.cliente}
                                    </TableCell>
                                    <TableCell className={classes.tableCell} >
                                        {ele.ubicacion}
                                    </TableCell>
                                    <TableCell className={classes.tableCell} >
                                        {ele.tipo === 'S' ? `${ele.calleNo} ${ele.entreCalle ? ", " + ele.entreCalle : ""} ${ele.colonia ? ", Col. " + ele.colonia : ""} ${ele.ciudad ? ", " + ele.ciudad : ""} ${ele.edoMun ? ", " + ele.edoMun : ""}` : ""}
                                    </TableCell>
                                    <TableCell className={classes.tableCell} >
                                        {ele.problema}
                                    </TableCell>
                                    <TableCell className={classes.tableCell} >
                                        {ele.contacto}
                                    </TableCell>
                                    <TableCell className={classes.tableCell} >
                                        {ele.telefono}
                                    </TableCell>
                                    <TableCell className={classes.tableCell} >
                                        {ele.apertura.ticks > 0 ? `${ele.apertura.hours}${ele.apertura.minutes > 0 ? ':' + ele.apertura.minutes : ''} a ${ele.cierre.hours}${ele.cierre.minutes > 0 ? ':' + ele.cierre.minutes : ''} Hs.` : null}
                                        {ele.tipo === 'R' ? `Limite ${ele.ciudad}` : null}
                                    </TableCell>
                                    <TableCell className={classes.tableCell} >
                                        {ele.prioridad < 999 ? (ele.activo === ele.servicioId ? <TurnedInIcon /> : <TurnedInNotIcon />) : null}
                                    </TableCell>
                                </TableRow>)}
                        </TableBody>
                    </Table>
                </TableContainer>
            </Hidden>
            <Hidden only={['lg', 'xl']}>
                <GridContainer>
                    {reportes.map((ele, key) =>
                        <GridItem key={key}>
                            <Card>
                                <CardHeader stats icon>
                                    <CardIcon color={ele.estatus === 'Completado' ? "success" : ele.activo === ele.servicioId ? "warning" : "info"}>
                                        {ele.prioridad < 999 ?
                                            <Typography variant="h3">{ele.prioridad} </Typography>
                                            : <DoneOutlineIcon />
                                        }
                                    </CardIcon>
                                    <p className={classesTab.cardCategory}>{ele.tipo === 'S' ? 'Servicio ' : 'Remanufactura '} - {ele.estatus}</p>
                                    <h3 className={classesTab.cardTitle}> {ele.servicioId} </h3>
                                </CardHeader>
                                <CardBody>
                                    <GridContainer>
                                        <GridItem>
                                            <b>Equipo:</b> {ele.modelo} - {ele.serie} - {ele.equipo}
                                        </GridItem>
                                        {ele.tipo === 'S' ?
                                            <>
                                                <GridItem xs={12} sm={12} md={12}>
                                                    <b>Problema:</b> {ele.problema}
                                                </GridItem>
                                                <GridItem xs={12} sm={12} md={12}>
                                                    <b>Cliente:</b> {ele.cliente}
                                                </GridItem>
                                                <GridItem xs={12} sm={12} md={12}>
                                                    <b>Ubicación:</b> {ele.ubicacion}
                                                </GridItem>
                                                <GridItem xs={12} sm={12} md={12}>
                                                    <b>Domicilio:</b> {ele.calleNo} {ele.entreCalle ? ", " + ele.entreCalle : ""} {ele.colonia ? ", Col. " + ele.colonia : ""} {ele.ciudad ? ", " + ele.ciudad : ""} {ele.edoMun ? ", " + ele.edoMun : ""}
                                                </GridItem>
                                                <GridItem xs={12} sm={12} md={12}>
                                                    <b>Contacto:</b> {ele.contacto} - {ele.telefono}
                                                </GridItem>
                                                {ele.apertura.ticks > 0 ?
                                                    <GridItem xs={12} sm={12} md={12}>
                                                        <b>Horario:</b>{ele.apertura.ticks > 0 ? ` ${ele.apertura.hours}${ele.apertura.minutes > 0 ? ':' + ele.apertura.minutes : ''} a ${ele.cierre.hours}${ele.cierre.minutes > 0 ? ':' + ele.cierre.minutes : ''} Hs.` : null}
                                                    </GridItem>
                                                    : null
                                                }
                                            </>
                                            : <>
                                                <GridItem xs={12} sm={12} md={12}>
                                                    <b>Descripción:</b> {ele.problema}
                                                </GridItem>
                                                <GridItem xs={6} sm={6} md={6}>
                                                    <b>Cliente:</b> {ele.cliente}
                                                </GridItem>
                                                <GridItem xs={6} sm={6} md={6}>
                                                    <b>Ubicación:</b> {ele.ubicacion}
                                                </GridItem>
                                                <GridItem xs={12} sm={12} md={12}>
                                                    <b>Límite:</b> {ele.ciudad}
                                                </GridItem>
                                            </>
                                        }
                                    </GridContainer>
                                </CardBody>
                                <CardFooter>
                                    {new Date(ele.fecha).toLocaleDateString()} {new Date(ele.fecha).toLocaleTimeString()}
                                    <IconButton onClick={e => { props.history.push(`/tecnico/reporte/${ele.servicioId}`); }} >
                                        <ArrowForwardIosIcon color="primary" />
                                    </IconButton>
                                </CardFooter>
                            </Card>
                        </GridItem>

                    )}
                </GridContainer>
            </Hidden>
        </div>
    );
}

export default ListaReportes;