import React, { useState, useEffect } from 'react';
import { useStateValue } from '../../contexto/store';
import { IconButton, Tooltip, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Toolbar, Select, MenuItem, Typography } from '@material-ui/core';
import { makeStyles } from "@material-ui/core/styles";
import styles from "../../assets/jss/material-dashboard-react/components/tableStyle.js";
import { PriorityHigh, Refresh, KeyboardArrowUp, KeyboardArrowDown, ReportProblemTwoTone } from '@material-ui/icons';
import { cambiarPrior, listatec, tecnicosReportes } from '../../actions/SupervisorAction.js';

const useStyles = makeStyles(styles);

function Prioridad() {
    const classes = useStyles();

    const [, dispatch] = useStateValue();

    const [tecnicos, setTecnicos] = useState([]);

    const [a, setA] = useState(false);

    const [tec, setTec] = useState(0);

    const [reportes, setReportes] = useState({
        tecnicoId: 0,
        reportes: []
    });

    useEffect(() => {
        listatec(0).then(response => {
            if (response.status === 200) {
                setTecnicos(response.data);
            }
        })
    }, []);

    useEffect(() => {
        if (tec > 0) {
            tecnicosReportes(tec).then(response => {
                if (response.status === 200) {
                    // console.log("data r", response.data);
                    setReportes(response.data[0]);
                }
            })
        }
    }, [tec, a])

    const handleAssign = (e) => {
        // console.log("e", e.target.value )
        setTec(e.target.value);
    }

    const cambiar = (cja, srv) => {
        let param = {
            Cambiar: cja,
            ServicioId: srv,
            TecnicoId: reportes.tecnicoId
        }

        // console.log("pa", param)

        cambiarPrior(param).then(response => {
            if (response.status === 200) {
                dispatch({
                    type: "OPEN_SNACKBAR",
                    openMensaje: {
                        open: true,
                        mensaje: `Se ha cambiado el Orden (Prioridad) del reporte ${srv}`,
                        severity: "success"
                    }
                });
            }
            else {
                dispatch({
                    type: "OPEN_SNACKBAR",
                    openMensaje: {
                        open: true,
                        mensaje: `Error al cambiar el Orden (Prioridad) del reporte ${srv}`,
                        severity: "error"
                    }
                })
            }

            setA(!a);
        }).catch()
    }

    return (
        <div>
            <Toolbar>
                <Select id="tecnicoId" value={tec} onChange={handleAssign} fullWidth >
                    <MenuItem value={0}>Selecciona un técnico...</MenuItem>
                    {tecnicos.map((tecI, key) => tecI.asignados > 0 ?
                        <MenuItem value={tecI.tecnicoId} key={key}>{tecI.tecnico}</MenuItem>
                        : null
                    )}
                </Select>
                <div style={{ flexGrow: 1 }} />
                <Tooltip title="Actualizar">
                    <IconButton onClick={e => setA(!a)} >
                        <Refresh />
                    </IconButton>
                </Tooltip>
            </Toolbar>

            <TableContainer component={Paper} style={{ minHeight: '75vh', maxHeight: '75vh' }}>
                <Table size='small' stickyHeader>
                    <TableHead className={classes["info" + "TableHeader"]} >
                        <TableRow className={classes.tableHeadRow} >
                            <TableCell className={classes.tableCell + " " + classes.tableHeadCell} align="center"><PriorityHigh /></TableCell>
                            <TableCell className={classes.tableCell + " " + classes.tableHeadCell} align="center" />
                            <TableCell className={classes.tableCell + " " + classes.tableHeadCell} align="center">Reporte</TableCell>
                            <TableCell className={classes.tableCell + " " + classes.tableHeadCell} align="center">Equipo</TableCell>
                            <TableCell className={classes.tableCell + " " + classes.tableHeadCell} align="center">Cliente</TableCell>
                            <TableCell className={classes.tableCell + " " + classes.tableHeadCell} align="center">Fecha</TableCell>
                            <TableCell className={classes.tableCell + " " + classes.tableHeadCell} align="center">Problema</TableCell>
                            <TableCell className={classes.tableCell + " " + classes.tableHeadCell} align="center">Lugar</TableCell>
                            <TableCell className={classes.tableCell + " " + classes.tableHeadCell} align="center" />
                            <TableCell className={classes.tableCell + " " + classes.tableHeadCell} align="center" />
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {tec > 0 ? reportes.reportes.map((ele, key) => ele.prioridad < 999 ?
                            <TableRow key={key} className={classes.tableBodyRow} hover>
                                <TableCell align="center">
                                    <Typography>{ele.prioridad}</Typography>
                                </TableCell>
                                <TableCell align="center">
                                    {ele.servicioId === ele.activo ? <ReportProblemTwoTone color="secondary" /> : ''}
                                </TableCell>
                                <TableCell className={classes.tableCell} align="center">
                                    {ele.servicioId}
                                </TableCell>
                                <TableCell className={classes.tableCell}>
                                    {`${ele.modelo} · ${ele.serie}`}
                                </TableCell>
                                <TableCell className={classes.tableCell}>
                                    {`${ele.cliente} · ${ele.ubicacion}`}
                                </TableCell>
                                <TableCell className={classes.tableCell} align="center">
                                    {new Date(ele.fecha).toLocaleDateString()} · {new Date(ele.fecha).toLocaleTimeString()}
                                </TableCell>
                                <TableCell className={classes.tableCell}>
                                    {ele.problema}
                                </TableCell>
                                <TableCell className={classes.tableCell}>
                                    {`${ele.colonia} · ${ele.edoMun}`}
                                </TableCell>
                                <TableCell align="center" >
                                    <IconButton onClick={e => cambiar(-1, ele.servicioId)}>
                                        <KeyboardArrowUp color="primary" />
                                    </IconButton>
                                </TableCell>
                                <TableCell align="center" >
                                    <IconButton onClick={e => cambiar(1, ele.servicioId)}>
                                        <KeyboardArrowDown color="secondary" />
                                    </IconButton>
                                </TableCell>
                            </TableRow>
                            : null
                        ) : null}
                    </TableBody>
                </Table>
            </TableContainer>

        </div>
    );
}

export default Prioridad;