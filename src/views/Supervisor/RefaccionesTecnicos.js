import React, { useState, useEffect } from 'react';

import styles from "../../assets/jss/material-dashboard-react/components/tableStyle.js";
import { makeStyles } from "@material-ui/core/styles";

import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@material-ui/core';
import Card from '../../components/Card/Card';
import CardHeader from '../../components/Card/CardHeader';
import CardBody from '../../components/Card/CardBody';
import GridContainer from '../../components/Grid/GridContainer';
import GridItem from '../../components/Grid/GridItem';
import { tecnicosRefacciones } from '../../actions/SupervisorAction';

const useStyles = makeStyles(styles);

const RefaccionesTecnicos = () => {
    const classes = useStyles();

    const [refacciones, setRefacciones] = useState([{ refacciones: [] }]);

    useEffect(() => {
        tecnicosRefacciones("0").then(response => {
            if (response.status === 200) {
                setRefacciones(response.data);
            }
        });
    }, []);

    return (
        <div>
            {console.log("refacciones", refacciones)}
            <GridContainer>
                {refacciones.map((ele, key) => ele.refacciones.length > 0 ?
                    <GridItem key={key}>
                        <Card>
                            <CardHeader color="info">
                                {ele.tecnico} - {ele.email}
                            </CardHeader>
                            <CardBody>
                                <TableContainer  >
                                    <Table size='small' stickyHeader>
                                        <TableHead className={classes["primaryTableHeader"]}>
                                            <TableRow classsName={classes.TableHead}>
                                                <TableCell className={classes.tableCell + " " + classes.tableHeadCell} align="center">
                                                    Clave
                                                </TableCell>
                                                <TableCell className={classes.tableCell + " " + classes.tableHeadCell} align="center">
                                                    Descripción
                                                </TableCell>
                                                <TableCell className={classes.tableCell + " " + classes.tableHeadCell} align="center">
                                                    Existencia
                                                </TableCell>
                                                <TableCell className={classes.tableCell + " " + classes.tableHeadCell} align="center">
                                                    Actualización
                                                </TableCell>
                                            </TableRow>
                                        </TableHead>
                                        <TableBody>
                                            {ele.refacciones.map((rep, key) => rep.existencia > 0 ?
                                                <TableRow className={classes.tableBodyRow} hover key={key}>
                                                    <TableCell className={classes.tableCell} >
                                                        {rep.clave}
                                                    </TableCell>
                                                    <TableCell className={classes.tableCell} >
                                                        {rep.descripcion}
                                                    </TableCell>
                                                    <TableCell className={classes.tableCell} align="center">
                                                        {rep.existencia}
                                                    </TableCell>
                                                    <TableCell className={classes.tableCell} >
                                                        {new Date(rep.actualizacion).toLocaleDateString()} {new Date(rep.actualizacion).toLocaleTimeString()}
                                                    </TableCell>
                                                </TableRow>
                                                : null)}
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

export default RefaccionesTecnicos;