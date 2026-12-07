import React, { useEffect, useState } from "react";

import { Table, TableCell, TableContainer, TableHead, TableRow, Paper, TableBody } from '@material-ui/core';

import { makeStyles } from "@material-ui/core/styles";

import styles from "../../assets/jss/material-dashboard-react/components/tableStyle.js";
import { activos } from "../../actions/SupervisorAction.js";

const useStyles = makeStyles(styles);

function ActivosStatus(props) {
    const classes = useStyles();

    const [lista, setLista] = useState({
        activos: [],
        completos: []
    });

    useEffect(() => {

        const cargarDatos = () => {
            activos()
                .then(response => {
                    if (response.status === 200) {
                        setLista({
                            activos: Array.isArray(response.data?.activos)
                                ? response.data.activos
                                : [],
                            completos: Array.isArray(response.data?.completos)
                                ? response.data.completos
                                : []
                        });
                    }
                })
                .catch(() => {
                    console.log("Error al obtener los datos de activos y completos");
                });
        };

        // Primera carga al montar el componente
        cargarDatos();

        // Actualizar cada 2 minutos
        const interval = setInterval(() => {
            cargarDatos();
        }, 2 * 60 * 1000); // 300000 ms

        return () => clearInterval(interval);

    }, []);

return (
    <div >
        {console.log("lista", lista)}

        {/* Primera tabla: Reportes Activos */}
        <Paper
            elevation={2}
            style={{
                backgroundColor: "#ffffff",
                padding: "14px 16px",
                maxWidth: "100%",
                borderRadius: "6px",
                boxSizing: "border-box",
                marginBottom: "38px"
            }}
        >
            <Paper
                elevation={4}
                style={{
                    backgroundColor: "#17c1d8",
                    color: "#ffffff",
                    padding: "12px 20px",
                    margin: "-40px -2px 16px -2px",
                    position: "relative",
                    zIndex: 2,
                    borderRadius: "4px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between"
                }}
            >
                <span style={{ fontWeight: 600, fontSize: '0.98rem' }}>
                    Reportes Activos
                </span>
            </Paper>

            <TableContainer style={{ maxHeight: '38vh', boxShadow: 'none' }}>
                <Table size='small' stickyHeader>
                    <TableHead>
                        <TableRow>
                            {[
                                'Técnico',
                                'Reporte Activo',
                                'Serie',
                                'Cliente',
                                'Inicio Recorrido',
                                'Llegada',
                                'Seguimiento',
                                'Última Actualización',
                            ].map((label, idx) => (
                                <TableCell
                                    key={idx}
                                    align="center"
                                    style={{
                                        backgroundColor: '#ffffff',
                                        color: '#1ec2d4',
                                        fontWeight: 500,
                                        fontSize: '0.88rem',
                                        padding: '15px 12px',
                                        borderBottom: '1px solid #eceff1'
                                    }}
                                >
                                    {label}
                                </TableCell>
                            ))}
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {(Array.isArray(lista?.activos) ? lista.activos : []).map((ele, key) => ele.servicio > 0 ?
                            <TableRow key={key} className={classes.tableBodyRow} hover>
                                <TableCell className={classes.tableCell} style={{ padding: '14px 12px', color: '#4a5568', borderBottom: '1px solid #eceff1' }}>
                                    {ele.tecnico}
                                </TableCell>
                                <TableCell
                                    className={classes.tableCell}
                                    align="center"
                                    style={{ padding: '14px 12px', color: '#4a5568', borderBottom: '1px solid #eceff1', cursor: 'pointer' }}
                                >
                                    {ele.servicio > 0 ? ele.servicio : ""}
                                </TableCell>
                                <TableCell className={classes.tableCell} align="center" style={{ padding: '14px 12px', color: '#4a5568', borderBottom: '1px solid #eceff1' }}>
                                    {ele.servicio > 0 ? ele.serie : ""}
                                </TableCell>
                                <TableCell className={classes.tableCell} style={{ padding: '14px 12px', color: '#4a5568', borderBottom: '1px solid #eceff1' }}>
                                    {ele.servicio > 0 ? `${ele.cliente} - ${ele.ubicacion}` : ""}
                                </TableCell>
                                <TableCell className={classes.tableCell} align="center" style={{ padding: '14px 12px', color: '#4a5568', borderBottom: '1px solid #eceff1' }}>
                                    {ele.servicio > 0 && ele.inicio !== "0001-01-01T00:00:00" ? `${new Date(ele.inicio).toLocaleDateString()} ${new Date(ele.inicio).toLocaleTimeString()}` : ""}
                                </TableCell>
                                <TableCell className={classes.tableCell} align="center" style={{ padding: '14px 12px', color: '#4a5568', borderBottom: '1px solid #eceff1' }}>
                                    {ele.servicio > 0 && ele.llegada !== "0001-01-01T00:00:00" ? `${new Date(ele.llegada).toLocaleDateString()} ${new Date(ele.llegada).toLocaleTimeString()}` : ""}
                                </TableCell>
                                <TableCell className={classes.tableCell} align="center" style={{ padding: '14px 12px', color: '#4a5568', borderBottom: '1px solid #eceff1' }}>
                                    {ele.servicio > 0 && ele.seguimiento !== "0001-01-01T00:00:00" ? `${new Date(ele.seguimiento).toLocaleDateString()} ${new Date(ele.seguimiento).toLocaleTimeString()}` : ""}
                                </TableCell>
                                <TableCell className={classes.tableCell} align="center" style={{ padding: '14px 12px', color: '#4a5568', borderBottom: '1px solid #eceff1' }}>
                                    {ele.actualizado !== "0001-01-01T00:00:00" ? `${new Date(ele.actualizado).toLocaleDateString()} ${new Date(ele.actualizado).toLocaleTimeString()}` : ""}
                                </TableCell>
                            </TableRow>
                            : null
                        )}
                    </TableBody>
                </Table>
            </TableContainer>
        </Paper>

        {/* Segunda tabla: Reportes Completos */}
        <Paper
            elevation={2}
            style={{
                backgroundColor: "#ffffff",
                padding: "14px 16px",
                maxWidth: "100%",
                borderRadius: "6px",
                boxSizing: "border-box"
            }}
        >
            <Paper
                elevation={4}
                style={{
                    backgroundColor: "#17c1d8",
                    color: "#ffffff",
                    padding: "12px 20px",
                    margin: "-40px -2px 16px -2px",
                    position: "relative",
                    zIndex: 2,
                    borderRadius: "4px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between"
                }}
            >
                <span style={{ fontWeight: 600, fontSize: '0.98rem' }}>
                    Reportes Completos
                </span>
            </Paper>

            <TableContainer style={{ maxHeight: '38vh', boxShadow: 'none' }}>
                <Table size='small' stickyHeader>
                    <TableHead>
                        <TableRow>
                            {[
                                'Técnico',
                                'Reporte Completo',
                                'Serie',
                                'Cliente',
                                'Inicio Recorrido',
                                'Llegada',
                                'Seguimiento',
                                'Completo',
                            ].map((label, idx) => (
                                <TableCell
                                    key={idx}
                                    align="center"
                                    style={{
                                        backgroundColor: '#ffffff',
                                        color: '#1ec2d4',
                                        fontWeight: 500,
                                        fontSize: '0.88rem',
                                        padding: '15px 12px',
                                        borderBottom: '1px solid #eceff1'
                                    }}
                                >
                                    {label}
                                </TableCell>
                            ))}
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {(Array.isArray(lista?.completos) ? lista.completos : []).map((ele, key) => ele.servicio > 0 ?
                            <TableRow key={key} className={classes.tableBodyRow} hover>
                                <TableCell className={classes.tableCell} style={{ padding: '14px 12px', color: '#4a5568', borderBottom: '1px solid #eceff1' }}>
                                    {ele.tecnico}
                                </TableCell>
                                <TableCell
                                    className={classes.tableCell}
                                    align="center"
                                    style={{ padding: '14px 12px', color: '#4a5568', borderBottom: '1px solid #eceff1', cursor: 'pointer' }}
                                >
                                    {ele.servicio > 0 ? ele.servicio : ""}
                                </TableCell>
                                <TableCell className={classes.tableCell} align="center" style={{ padding: '14px 12px', color: '#4a5568', borderBottom: '1px solid #eceff1' }}>
                                    {ele.servicio > 0 ? ele.serie : ""}
                                </TableCell>
                                <TableCell className={classes.tableCell} style={{ padding: '14px 12px', color: '#4a5568', borderBottom: '1px solid #eceff1' }}>
                                    {ele.servicio > 0 ? `${ele.cliente} - ${ele.ubicacion}` : ""}
                                </TableCell>
                                <TableCell className={classes.tableCell} align="center" style={{ padding: '14px 12px', color: '#4a5568', borderBottom: '1px solid #eceff1' }}>
                                    {ele.servicio > 0 && ele.inicio !== "0001-01-01T00:00:00" ? `${new Date(ele.inicio).toLocaleDateString()} ${new Date(ele.inicio).toLocaleTimeString()}` : ""}
                                </TableCell>
                                <TableCell className={classes.tableCell} align="center" style={{ padding: '14px 12px', color: '#4a5568', borderBottom: '1px solid #eceff1' }}>
                                    {ele.servicio > 0 && ele.llegada !== "0001-01-01T00:00:00" ? `${new Date(ele.llegada).toLocaleDateString()} ${new Date(ele.llegada).toLocaleTimeString()}` : ""}
                                </TableCell>
                                <TableCell className={classes.tableCell} align="center" style={{ padding: '14px 12px', color: '#4a5568', borderBottom: '1px solid #eceff1' }}>
                                    {ele.servicio > 0 && ele.seguimiento !== "0001-01-01T00:00:00" ? `${new Date(ele.seguimiento).toLocaleDateString()} ${new Date(ele.seguimiento).toLocaleTimeString()}` : ""}
                                </TableCell>
                                <TableCell className={classes.tableCell} align="center" style={{ padding: '14px 12px', color: '#4a5568', borderBottom: '1px solid #eceff1' }}>
                                    {ele.actualizado !== "0001-01-01T00:00:00" ? `${new Date(ele.completo).toLocaleDateString()} ${new Date(ele.completo).toLocaleTimeString()}` : ""}
                                </TableCell>
                            </TableRow>
                            : null
                        )}
                    </TableBody>
                </Table>
            </TableContainer>
        </Paper>
    </div>
);
}

export default ActivosStatus;