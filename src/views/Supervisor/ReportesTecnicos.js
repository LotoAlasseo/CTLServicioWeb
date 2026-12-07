import React, { useState, useEffect } from 'react';

import { useStateValue } from '../../contexto/store';

import styles from "../../assets/jss/material-dashboard-react/components/tableStyle.js";
import { makeStyles } from "@material-ui/core/styles";

import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TablePagination, TableRow } from '@material-ui/core';
import Card from '../../components/Card/Card';
import CardHeader from '../../components/Card/CardHeader';
import CardBody from '../../components/Card/CardBody';
import CardFooter from '../../components/Card/CardFooter';
import GridContainer from '../../components/Grid/GridContainer';
import GridItem from '../../components/Grid/GridItem';
import Hidden from "@material-ui/core/Hidden";
import { tecnicosReportes } from '../../actions/SupervisorAction';

const useStyles = makeStyles(styles);

function ReportesTecnicos(props) {
    const classes = useStyles();

    const [{ sesionUsuario }, dispatch] = useStateValue();

    const [reportes, setReportes] = useState([{ reportes: [] }]);

    useEffect(() => {
        tecnicosReportes("0").then(response => {
            if (response.status === 200) {
                setReportes(response.data);
            }
        });
    }, []);

    return (
        <div>
            {console.log("reportes", reportes)}
            <GridContainer>
                {reportes.map((ele, key) => ele.reportes.length > 0 ?
                    <GridItem key={key}>
                        <Card>
                            <CardHeader color="info">
                                {ele.tecnico} - {ele.email}
                            </CardHeader>
                            <CardBody>
                                <TableContainer component={Paper} >
                                    <Table size='small' stickyHeader>
                                        <TableHead className={classes["primary" + "TableHeader"]}>
                                            <TableRow classsName={classes.TableHead}>
                                                <TableCell className={classes.tableCell + " " + classes.tableHeadCell} align="center">
                                                    Servicio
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
                                            </TableRow>
                                        </TableHead>
                                        <TableBody>
                                            {ele.reportes.map((rep, key) =>
                                                <TableRow className={classes.tableBodyRow} hover key={key}>
                                                    <TableCell className={classes.tableCell} align="center">
                                                        {rep.servicioId}
                                                    </TableCell>
                                                    <TableCell className={classes.tableCell} align="center">
                                                        {rep.estatus}
                                                    </TableCell>
                                                    <TableCell className={classes.tableCell} align="center">
                                                        {new Date(rep.fecha).toLocaleDateString()} {new Date(rep.fecha).toLocaleTimeString()}
                                                    </TableCell>
                                                    <TableCell className={classes.tableCell} >
                                                        {rep.modelo} - {rep.serie} - {rep.equipo}
                                                    </TableCell>
                                                    <TableCell className={classes.tableCell} >
                                                        {rep.cliente}
                                                    </TableCell>
                                                    <TableCell className={classes.tableCell} >
                                                        {rep.ubicacion}
                                                    </TableCell>
                                                    <TableCell className={classes.tableCell} >
                                                        {rep.calleNo}{ele.entreCalle ? ", " + rep.entreCalle : ""}{rep.colonia ? ", Col. " + rep.colonia : ""}{rep.ciudad ? ", " + rep.ciudad : ""}{rep.edoMun ? ", " + rep.edoMun : ""}
                                                    </TableCell>
                                                    <TableCell className={classes.tableCell} >
                                                        {rep.problema}
                                                    </TableCell>
                                                    <TableCell className={classes.tableCell} >
                                                        {rep.contacto}
                                                    </TableCell>
                                                    <TableCell className={classes.tableCell} >
                                                        {rep.telefono}
                                                    </TableCell>
                                                </TableRow>)}
                                        </TableBody>
                                    </Table>
                                </TableContainer>
                            </CardBody>
                        </Card>
                    </GridItem> : null
                )}
            </GridContainer>
        </div>
    );
}

export default ReportesTecnicos;