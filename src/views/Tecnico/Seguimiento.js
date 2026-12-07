import 'date-fn';
import React, { useState, useEffect } from 'react';
import { useStateValue } from '../../contexto/store';

import GridContainer from '../../components/Grid/GridContainer';
import GridItem from '../../components/Grid/GridItem';
import Card from "../../components/Card/Card.js";
import CardHeader from "../../components/Card/CardHeader.js";
import CardBody from "../../components/Card/CardBody.js";
import CardFooter from "../../components/Card/CardFooter.js";
import CardIcon from "../../components/Card/CardIcon.js";
import Icon from "@material-ui/core/Icon";
import { AccessTime, Explore, ExploreOff, PhotoLibrary, PostAdd, PlayArrow, Receipt, TurnedIn, TurnedInNot } from '@material-ui/icons';
import ArrowBackIosIcon from '@material-ui/icons/ArrowBackIos';
import { Dialog, DialogContent, DialogActions, IconButton, List, ListItem, ListItemText, ListItemAvatar, Paper, Toolbar, Tooltip, CircularProgress, Backdrop } from '@material-ui/core';
import Accordion from '@material-ui/core/Accordion';
import AccordionSummary from '@material-ui/core/AccordionSummary';
import AccordionDetails from '@material-ui/core/AccordionDetails';
import Typography from '@material-ui/core/Typography';
import Avatar from '@material-ui/core/Avatar';
import ExpandMoreIcon from '@material-ui/icons/ExpandMore';

import styles from "../../assets/jss/material-dashboard-react/views/dashboardStyle.js";
import { makeStyles } from "@material-ui/core/styles";
import { cancelarReporte, iniciarReporte, llegadaReporte, seguimientReporte, verReporte } from '../../actions/TecnicoAction';

const useStyles = makeStyles(styles);

function Seguimiento(props) {
    const [{ sesionUsuario }, dispatch] = useStateValue();

    const [count, setCount] = useState(0);

    const [open, setOpen] = useState(false);

    const [reporte, setReporte] = useState({
        estatus: "Completado",
        seguimientos: [],
        reportes: []
    });

    const [images, setImage] = useState([]);

    const [loading, setLoading] = React.useState(false);

    const classes = useStyles();

    let Paramvalue = props.match.params.id;

    useEffect(() => {
        verReporte(Paramvalue).then(response => {
            if (response.status === 200) {
                setReporte(response.data);

                setLoading(true);
            }
        }
        ).catch();
    }, [Paramvalue, count]);

    const backProv = e => {
        props.history.replace("/reportes/");
    };

    const iniciarRec = e => {
        let param = {
            ServicioId: reporte.servicioId,
            TecnicoId: sesionUsuario.usuario.uId
        };

        iniciarReporte(param).then(response => {
            if (response.status === 200) {
                setReporte((anterior) => ({
                    ...anterior,
                    activo: reporte.ServicioId
                }));

                dispatch({
                    type: "OPEN_SNACKBAR",
                    openMensaje: {
                        open: true,
                        mensaje: "Se ha iniciado el recorrido",
                        severity: "success"
                    }
                });

                setCount(count + 1);
            } else {
                dispatch({
                    type: "OPEN_SNACKBAR",
                    openMensaje: {
                        open: true,
                        mensaje: "No se pudo iniciar el recorrido",
                        severity: "error"
                    }
                })
            }
        }
        ).catch();
    };

    const cancelarRec = e => {
        let param = {
            ServicioId: reporte.servicioId,
            TecnicoId: sesionUsuario.usuario.uId
        };

        cancelarReporte(param).then(response => {
            if (response.status === 200) {
                setReporte((anterior) => ({
                    ...anterior,
                    activo: reporte.ServicioId
                }));

                dispatch({
                    type: "OPEN_SNACKBAR",
                    openMensaje: {
                        open: true,
                        mensaje: "Se ha cancelado el recorrido",
                        severity: "success"
                    }
                });

                setCount(count + 1);
            } else {
                dispatch({
                    type: "OPEN_SNACKBAR",
                    openMensaje: {
                        open: true,
                        mensaje: "No se pudo cancelar el recorrido",
                        severity: "error"
                    }
                })
            }
        }
        ).catch();
    };

    const LlegadaRec = e => {
        let param = {
            ServicioId: reporte.servicioId,
            TecnicoId: sesionUsuario.usuario.uId
        };

        llegadaReporte(param).then(response => {
            if (response.status === 200) {
                setReporte((anterior) => ({
                    ...anterior,
                    activo: reporte.ServicioId
                }));

                dispatch({
                    type: "OPEN_SNACKBAR",
                    openMensaje: {
                        open: true,
                        mensaje: "Se ha iniciado el reporte",
                        severity: "success"
                    }
                });

                setCount(count + 1);
            } else {
                dispatch({
                    type: "OPEN_SNACKBAR",
                    openMensaje: {
                        open: true,
                        mensaje: "No se pudo inciar el reporte",
                        severity: "error"
                    }
                })
            }
        }
        ).catch();
    };

    const hacerSeg = e => {
        let param = {
            ServicioId: reporte.servicioId,
            TecnicoId: sesionUsuario.usuario.uId
        };

        seguimientReporte(param).then(response => {
            if (response.status === 200) {
                setReporte((anterior) => ({
                    ...anterior,
                    activo: reporte.ServicioId
                }));

                props.history.push(`/tecnico/seguimiento/${reporte.servicioId}`);

            } else {
                dispatch({
                    type: "OPEN_SNACKBAR",
                    openMensaje: {
                        open: true,
                        mensaje: "No se pudo iniciar el seguimiento",
                        severity: "error"
                    }
                })
            }
        }
        ).catch(_error => {
            props.history.replace("/reportes/");
        });
    };

    const handleOpen = (ele) => {

        setImage(ele);
        setOpen(true);
    }

    const handleClose = () => {
        setOpen(false);
    };

    return (

        loading ?
            <div>
                {reporte.estatus === "Completado" ?
                    <Toolbar >
                        {reporte.tipo === 'R' ? 'Remanufactura' : 'Servicio'}
                        <div style={{ flexGrow: 1 }}></div>
                        <Tooltip title="Regresar">
                            <IconButton onClick={backProv}>
                                <ArrowBackIosIcon color="primary" />
                            </IconButton>
                        </Tooltip>
                    </Toolbar> :
                    (
                        reporte.activo === 0 || reporte.activo === reporte.servicioId ?
                            <Toolbar >
                                <div style={{ flexGrow: 1 }}></div>
                                <div>
                                    {reporte.activo !== 0 ?
                                        <span />
                                        :
                                        <Tooltip title="Iniciar Recorrido">
                                            <IconButton onClick={iniciarRec} >
                                                <Explore color="primary" style={{ fontSize: 40 }} />
                                            </IconButton>
                                        </Tooltip>
                                    }
                                </div>
                                <div>
                                    {reporte.activo > 0 ?

                                        reporte.fecha > reporte.llegada ?
                                            <Tooltip title="Empezar reporte"  >
                                                <IconButton onClick={LlegadaRec}>
                                                    <PlayArrow color="primary" style={{ fontSize: 40 }} />
                                                </IconButton>
                                            </Tooltip>
                                            :
                                            null
                                        : null
                                    }
                                </div>

                                {reporte.fecha > reporte.llegada ?
                                    <span />
                                    :
                                    <Tooltip title="Agregar Seguimiento" >
                                        <IconButton onClick={hacerSeg}>
                                            <PostAdd color="primary" style={{ fontSize: 40 }} />
                                        </IconButton>
                                    </Tooltip>
                                }
                                {reporte.activo > 0 ?
                                    <Tooltip title="Finalizar Recorrido">
                                        <IconButton onClick={cancelarRec} disabled={reporte.activo === 0 ? true : false} >
                                            <ExploreOff color={reporte.activo === 0 ? "disabled" : "secondary"} style={{ fontSize: 40 }} />
                                        </IconButton>
                                    </Tooltip> : null
                                }
                                <Tooltip title="Regresar">
                                    <IconButton onClick={backProv} >
                                        <ArrowBackIosIcon color="primary" style={{ fontSize: 40 }} />
                                    </IconButton>
                                </Tooltip>
                            </Toolbar>
                            :
                            <Toolbar >
                                <div style={{ flexGrow: 1 }}></div>
                                <Tooltip title="Regresar">
                                    <IconButton onClick={backProv}>
                                        <ArrowBackIosIcon color="primary" style={{ fontSize: 40 }} />
                                    </IconButton>
                                </Tooltip>
                            </Toolbar>
                    )
                }

                {console.log("reporte", reporte)}
                <GridContainer>
                    <GridItem xs={12} sm={6} md={6}>
                        <Card>
                            <CardHeader color="info" >
                                <CardIcon>
                                    <GridContainer>
                                        <GridItem xs={2} sm={2} md={2}>
                                            {reporte.activo === reporte.servicioId ? <TurnedIn /> : <TurnedInNot />}
                                        </GridItem>
                                        <GridItem xs={4} sm={4} md={4}>
                                            {Paramvalue}
                                        </GridItem>
                                        <GridItem xs={4} sm={4} md={6}>
                                            {reporte.estatus}
                                        </GridItem>
                                    </GridContainer>
                                </CardIcon>
                            </CardHeader>
                            <CardBody>
                                <GridContainer>
                                    <GridItem xs={12} sm={12} md={12}>
                                        <b>Fecha:</b> {new Date(reporte.fecha).toLocaleString()}
                                    </GridItem>
                                    <GridItem xs={12} sm={12} md={12}>
                                        <b>Equipo:</b> {reporte.modelo} - {reporte.serie} - {reporte.equipo}
                                    </GridItem>
                                    {reporte.tipo === 'S' ?
                                        <GridItem xs={12} sm={12} md={12}>
                                            <b>Problema:</b> {reporte.problema}
                                        </GridItem>
                                        : <GridItem xs={12} sm={12} md={12}>
                                            <b>Descripción:</b> {reporte.problema}
                                        </GridItem>
                                    }
                                </GridContainer>
                            </CardBody>
                        </Card>
                    </GridItem>
                    <GridItem xs={12} sm={6} md={6}>
                        <Card>
                            <CardHeader color="info" >
                                <CardIcon>
                                    <GridContainer>
                                        <GridItem xs={2} sm={2} md={2}>
                                            <Icon>
                                                {reporte.tipo === 'S' ? 'place' : 'handyman'}
                                            </Icon>
                                        </GridItem>
                                        <GridItem xs={10} sm={10} md={10}>
                                            {reporte.tipo === 'S' ? 'Ubicación' : 'Remanufactura'}
                                        </GridItem>
                                    </GridContainer>
                                </CardIcon>
                            </CardHeader>
                            <CardBody>
                                <GridContainer>
                                    <GridItem>
                                        <b>Cliente:</b> {reporte.cliente}
                                    </GridItem>
                                    <GridItem xs={12} sm={12} md={12}>
                                        <b>Ubicación:</b> {reporte.ubicacion}
                                    </GridItem>
                                    {reporte.tipo === 'S' ? <>
                                        <GridItem xs={12} sm={12} md={12}>
                                            <b>Calle:</b> {reporte.calleNo}
                                        </GridItem>
                                        {reporte.entrCalles ?
                                            <GridItem xs={12} sm={12} md={12}>
                                                <b>Entre Calles:</b> {reporte.entrCalles}
                                            </GridItem>
                                            : null
                                        }
                                        <GridItem xs={12} sm={12} md={12}>
                                            <b>Colonia:</b> {reporte.colonia}
                                        </GridItem>
                                        <GridItem xs={12} sm={12} md={12}>
                                            <b>Localidad:</b> {reporte.ciudad ? reporte.ciudad + ", " : ""}{reporte.edoMun ? reporte.edoMun : ""}
                                        </GridItem>
                                        <GridItem xs={12} sm={12} md={12}>
                                            <b>Contacto:</b> {reporte.contacto}
                                        </GridItem>
                                        <GridItem xs={12} sm={12} md={12}>
                                            <b>Teléfono:</b> {reporte.telefono}
                                        </GridItem>
                                    </> : <GridItem xs={12} sm={12} md={12}>
                                        <b>Límite:</b> {reporte.ciudad}
                                    </GridItem>
                                    }

                                </GridContainer>
                            </CardBody>
                        </Card>
                    </GridItem>
                    {reporte.seguimientos.map((ele, key) =>
                        <GridItem xs={12} sm={6} md={6} key={key}>
                            <Card>
                                <CardHeader color="primary" >
                                    <CardIcon>
                                        <GridContainer>
                                            <GridItem xs={2} sm={2} md={2}>
                                                <Receipt />
                                            </GridItem>
                                            <GridItem xs={10} sm={10} md={10}>
                                                Actividad Realizada
                                            </GridItem>
                                        </GridContainer>
                                    </CardIcon>
                                </CardHeader>
                                <CardBody>
                                    <GridContainer>
                                        <GridItem xs={12} sm={12} md={12}>
                                            <b>Fecha:</b> {new Date(ele.fecha).toLocaleString()}
                                        </GridItem>
                                        <GridItem xs={12} sm={12} md={12}>
                                            <b>Servicio Realizado:</b> {ele.solucion}
                                        </GridItem>
                                        <GridItem xs={12} sm={12} md={12}>
                                            <b>Técnico:</b> {ele.tecnico}
                                        </GridItem>
                                        {ele.tipo === 'S' ?
                                            <GridItem xs={12} sm={12} md={12}>
                                                <b>Contacto:</b> {ele.referencia}
                                            </GridItem>
                                            : null
                                        }
                                        {ele.instaladas.length > 0 ?
                                            <>
                                                <GridItem xs={12} sm={12} md={12}>
                                                    <b>Refacciones:</b>
                                                </GridItem>
                                                <List dense={true}>
                                                    {ele.instaladas.map(refa =>
                                                        <ListItem key={refa.clave} >
                                                            <ListItemAvatar><Avatar>{refa.cantidad}</Avatar></ListItemAvatar>
                                                            <ListItemText primary={refa.clave} secondary={refa.descripcion} />
                                                        </ListItem>
                                                    )}
                                                </List>
                                            </>
                                            : null}
                                    </GridContainer>
                                </CardBody>
                                <CardFooter chart>
                                    <div className={classes.stats}>
                                        <AccessTime /> {ele.actualizado > ele.fecha ? new Date(ele.actualizado).toLocaleString() : "Sin Actualizar en CTL"}
                                    </div>
                                    {ele.imagenes.length > 0 ?
                                        <IconButton onClick={e => handleOpen(ele.imagenes)}>
                                            <div>
                                                <PhotoLibrary color="primary" />
                                            </div>
                                        </IconButton>
                                        : null}
                                </CardFooter>
                            </Card>
                        </GridItem>
                    )}

                </GridContainer>
                {reporte.reportes.length > 0 ?
                    <Accordion>
                        <AccordionSummary
                            expandIcon={<ExpandMoreIcon />}
                            aria-controls="panel1a-content"
                            id="panel1a-header"
                        >
                            <Typography className={classes.heading}>Reportes Anteriores</Typography>
                        </AccordionSummary>
                        <AccordionDetails component={Paper}>
                            <GridContainer>
                                {reporte.reportes.map((ele, key) =>
                                    <GridItem xs={12} sm={12} md={6} key={key}>
                                        <Card>
                                            <CardHeader color={ele.tipo === 'S' ? "warning" : "danger"} >
                                                <CardIcon>
                                                    <GridContainer>
                                                        <GridItem xs={2} sm={2} md={2}>
                                                            <Icon>
                                                                work_history
                                                            </Icon>
                                                        </GridItem>
                                                        <GridItem xs={5} sm={5} md={5}>
                                                            {ele.tipo === 'S' ? 'Servicio' : 'Remanufactura'}<br /> {ele.servicioId}
                                                        </GridItem>
                                                        <GridItem xs={5} sm={5} md={5}>
                                                            {new Date(ele.fecha).toLocaleDateString()}
                                                        </GridItem>
                                                    </GridContainer>
                                                </CardIcon>
                                            </CardHeader>
                                            <CardBody>
                                                <GridContainer>
                                                    <GridItem xs={12} sm={12} md={12}>
                                                        <b>Problema:</b> {ele.problema}
                                                    </GridItem>
                                                    <GridItem xs={12} sm={12} md={12}>
                                                        <b>Técnico:</b> {ele.tecnico}
                                                    </GridItem>
                                                    <GridItem xs={12} sm={12} md={12}>
                                                        <b>Solución:</b> {ele.solucion}
                                                    </GridItem>
                                                    {ele.refacciones.length > 0 ? <GridItem xs={12} sm={12} md={12}>
                                                        <b>Refacciones:</b>
                                                    </GridItem> : null}
                                                    <List dense={true}>
                                                        {ele.refacciones.map((r) =>
                                                            <ListItem key={r.clave}>
                                                                <ListItemAvatar><Avatar>{r.cantidad}</Avatar></ListItemAvatar>
                                                                <ListItemText primary={r.clave} secondary={r.descripcion} />
                                                            </ListItem>
                                                        )}
                                                    </List>
                                                </GridContainer>
                                            </CardBody>
                                        </Card>
                                    </GridItem>)}

                            </GridContainer>
                        </AccordionDetails>
                    </Accordion>
                    : null}
                <Dialog open={open} >
                    <DialogActions>
                        <IconButton onClick={handleClose}>
                            <Icon>
                                clear
                            </Icon>
                        </IconButton>
                    </DialogActions>
                    <DialogContent >
                        <GridContainer>
                            {images.map((item) => (
                                <GridItem key={item.imagenId} xs={12} sm={12} md={12}>
                                    <Card chart>
                                        <CardBody>
                                            <img src={item.imagen} style={{ display: "block", margin: "2 auto", border: "1px" }} height="450" alt="" />
                                        </CardBody>
                                    </Card>
                                </GridItem>
                            ))}
                        </GridContainer>
                    </DialogContent>
                </Dialog>
            </div >
            : <div>
                <Backdrop open={true} style={{ zIndex: 9999, color: '#fff' }} >
                    <CircularProgress />
                </Backdrop>
            </div>
    );
}

export default Seguimiento;