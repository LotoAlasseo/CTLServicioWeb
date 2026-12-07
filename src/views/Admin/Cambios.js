import React, { useState, useEffect } from 'react';
import styles from "../../assets/jss/material-dashboard-react/views/dashboardStyle.js";

import { makeStyles } from "@material-ui/core/styles";
import { AppBar, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, Icon, IconButton, InputAdornment, TablePagination, TextField, Toolbar, Tooltip } from '@material-ui/core';
import Search from '@material-ui/icons/Search';
import { AccountCircleTwoTone, AccountTreeTwoTone, AddCircle, Cancel, CodeRounded, DeleteForeverTwoTone, DescriptionTwoTone, Done, Edit, EditTwoTone, EventNoteTwoTone, Person } from '@material-ui/icons';

import GridContainer from '../../components/Grid/GridContainer.js';
import GridItem from '../../components/Grid/GridItem.js';
import Card from '../../components/Card/Card.js';
import ControlTyping from '../../components/Tool/ControlTyping.js';
import CardFooter from '../../components/Card/CardFooter.js';
import CardHeader from '../../components/Card/CardHeader.js';
import CardBody from '../../components/Card/CardBody.js';
import CardIcon from '../../components/Card/CardIcon.js';
import { useStateValue } from '../../contexto/store.js';
import { AddHistorial, DeleteHistorial, Historial, UpdateHistorial } from '../../actions/ConfiguracionAction.js';

const useStyles = makeStyles(styles);

const Cambios = () => {
    const classes = useStyles();

    const [textoBusquedaEquipo, setTextoBusEq] = useState("");

    const [{ sesionUsuario }, dispatch] = useStateValue();

    const [bu, cBu] = useState(false);

    const [a, setA] = useState(false);

    const [open, setOpen] = useState(false);
    const [openD, setOpenD] = useState(false);

    const typingBuscador = ControlTyping(textoBusquedaEquipo, 900);

    const [paginadorResponse, setPaginadorResponse] = useState({
        listaRecords: [],
        totalRecords: 0,
        numeroPaginas: 0
    });

    const [parametros, setParametros] = useState({
        ordenarPor: "HistorialId",
        orden: "DESC",
        perfil: "",
        solicitante: "",
        buscar: "",
        todos: 0,
        numeroPagina: 0,
        cantidadElementos: 12
    });

    const [cambio, setCambio] = useState({
        HistorialId: 0,
        Fecha: new Date().toLocaleDateString(),
        Descripcion: "",
        Solicitante: "",
        Perfil: "",
        OtrosPerfiles: "",
        Programado: new Date().toLocaleDateString(),
        UsuarioId: 0
    });

    useEffect(() => {
        const obtenerLista = async () => {
            //console.log("d", bu);
            let busquedaVariant = "";
            let paginaVariant = parametros.numeroPagina + 1;

            //console.log("0", paginaVariant);

            if (typingBuscador) {
                busquedaVariant = typingBuscador;
                if (bu === false) {
                    paginaVariant = 1;
                    cBu(true);
                }
            } else {
                if (bu) {
                    setParametros((anterior) => ({
                        ...anterior,
                        numeroPagina: 0
                    }));
                }
                cBu(false);
            }

            //console.log("1", paginaVariant);

            const objetoPaginadorRequest = {
                ordenamiento: parametros.ordenarPor,
                orden: parametros.orden,
                perfil: parametros.perfil,
                solicitante: parametros.solicitante,
                buscar: busquedaVariant,
                numeroPagina: paginaVariant,
                cantidadElementos: parametros.cantidadElementos
            }

            console.log("objetoPaginadorRequest", objetoPaginadorRequest);

            const response = await Historial(objetoPaginadorRequest);

            console.log("response.data", response.data);

            setPaginadorResponse(response.data);
        }

        obtenerLista();
    }, [parametros, typingBuscador, bu, a]);

    const handleClose = () => {
        setOpen(false);
    };

    const handleCloseD = () => {
        setOpenD(false);
    };

    const cambiarPagina = (event, nuevaPagina) => {
        setParametros((anterior) => ({
            ...anterior,
            numeroPagina: parseInt(nuevaPagina)
        }));
    };

    const cambiarCantidadRecords = (event) => {
        setParametros((anterior) => ({
            ...anterior,
            cantidadElementos: parseInt(event.target.value),
            numeroPagina: 0
        }));
    };

    const handleChangeAsc = (event) => {
        parametros.orden === "" ?
            setParametros({
                ...parametros,
                orden: "DESC"
            }) : setParametros({
                ...parametros,
                orden: ""
            });
        //console.log('jj', parametros);
    }

    const handleClickOpen = () => {
        setCambio({
            HistorialId: 0,
            Fecha: new Date().toJSON(),
            Descripcion: "",
            Solicitante: "",
            Perfil: "",
            OtrosPerfiles: "",
            Programado: new Date().toJSON(),
            UsuarioId: 0
        });
        setOpen(true);
    };

    const cambiar = (e) => {
        const { name, value } = e.target;
        setCambio((anterior) => ({
            ...anterior,
            [name]: value,
        }));
    }

    const handleCloseOk = () => {
        console.log("cambio", cambio);

        let param = {
            HistorialId: cambio.HistorialId,
            Fecha: cambio.Fecha,
            Descripcion: cambio.Descripcion,
            Solicitante: cambio.Solicitante,
            Perfil: cambio.Perfil,
            OtrosPerfiles: cambio.OtrosPerfiles,
            Programado: cambio.Programado,
            UsuarioId: sesionUsuario.usuario.uId
        }

        if (cambio.HistorialId === 0) {
            AddHistorial(param).then(response => {
                if (response.status === 200) {
                    dispatch({
                        type: "OPEN_SNACKBAR",
                        openMensaje: {
                            open: true,
                            mensaje: "Registro Agregado",
                            severity: "success"
                        }
                    });

                    setA(!a);
                } else {
                    dispatch({
                        type: "OPEN_SNACKBAR",
                        openMensaje: {
                            open: true,
                            mensaje: "No se pudo agregar registro",
                            severity: "error"
                        }
                    });
                };
            }).catch(error => {
                dispatch({
                    type: "OPEN_SNACKBAR",
                    openMensaje: {
                        open: true,
                        mensaje: "No se pudo agregar registro",
                        severity: "error"
                    }
                });
            });

            setOpen(false);
        }
        else
        {
            UpdateHistorial(param).then(response => {
                if (response.status === 200) {
                    dispatch({
                        type: "OPEN_SNACKBAR",
                        openMensaje: {
                            open: true,
                            mensaje: "Registro Modificado",
                            severity: "success"
                        }
                    });

                    setA(!a);
                } else {
                    dispatch({
                        type: "OPEN_SNACKBAR",
                        openMensaje: {
                            open: true,
                            mensaje: "No se pudo modificar registro",
                            severity: "error"
                        }
                    });
                };
            }).catch(error => {
                dispatch({
                    type: "OPEN_SNACKBAR",
                    openMensaje: {
                        open: true,
                        mensaje: "No se pudo modificar registro",
                        severity: "error"
                    }
                });
            });

            setOpen(false);
        }
    }

    const handleEliminarD = () => {
        let id = cambio.HistorialId;

        DeleteHistorial(id).then(response => {
            if (response.status === 200) {
                dispatch({
                    type: "OPEN_SNACKBAR",
                    openMensaje: {
                        open: true,
                        mensaje: "Registro Eliminado",
                        severity: "success"
                    }
                });

                setA(!a);
            } else {
                dispatch({
                    type: "OPEN_SNACKBAR",
                    openMensaje: {
                        open: true,
                        mensaje: "No se pudo eliminar el registro",
                        severity: "error"
                    }
                });
            };
        }).catch(error => {
            dispatch({
                type: "OPEN_SNACKBAR",
                openMensaje: {
                    open: true,
                    mensaje: "No se pudo eliminar el registro",
                    severity: "error"
                }
            });
        });

        setOpenD(false);
    }

    const handleClickOpenEdit = (contac) => {
        setCambio(contac);
        setOpen(true);
    };

    const handleClickOpenD = (ele) => {
        setCambio({
            HistorialId: ele.HistorialId
        });

        setOpenD(true);
    }

    return (
        <div>
            <AppBar position="static" color="transparent">
                <Toolbar>
                    <div style={{ flexGrow: 1 }}>
                        <TextField margin="normal" fullWidth className={classes.cardCategoryWhite}
                            name="textoBusquedaEquipo"
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <Search />
                                    </InputAdornment>
                                ),
                            }}
                            onChange={e => setTextoBusEq(e.target.value)}
                            label="Escribe aqui para buscar"
                        />
                    </div>
                    <Tooltip title="Ordenamiento" >
                        <IconButton onClick={handleChangeAsc}>
                            {parametros.orden === "" ? <Icon>arrow_downward</Icon> : <Icon>arrow_upward</Icon>}
                        </IconButton>
                    </Tooltip>
                    <Tooltip title="Agregar Cambio">
                        <IconButton onClick={handleClickOpen}>
                            <AddCircle />
                        </IconButton>
                    </Tooltip>
                    <TablePagination
                        rowsPerPageOptions={[12, 24, 50]}
                        count={paginadorResponse.totalRecords}
                        rowsPerPage={parametros.cantidadElementos}
                        page={parametros.numeroPagina}
                        labelRowsPerPage='Por Página:'
                        nextIconButtonText='Siguiente página'
                        backIconButtonText='Página anterior'
                        onChangePage={cambiarPagina}
                        onChangeRowsPerPage={cambiarCantidadRecords}
                        component="div"
                    />
                </Toolbar>
            </AppBar>
            <GridContainer>
                {paginadorResponse.listaRecords.map((ele, key) =>
                    <GridItem xs={12} sm={6} md={6} key={key} >
                        <Card>
                            <CardHeader stats icon>
                                <CardIcon color="primary">
                                    <EventNoteTwoTone />
                                </CardIcon>
                                <p className={classes.cardCategory}>{ele.HistorialId}</p>
                                <h3 className={classes.cardTitle}>
                                    {new Date(ele.Fecha).toLocaleDateString()}
                                </h3>
                            </CardHeader>
                            <CardBody>
                                <h5 className={classes.cardTitle}>
                                    <GridContainer>
                                        <GridItem xs={2} sm={2} md={2} align="center">
                                            <DescriptionTwoTone />
                                        </GridItem>
                                        <GridItem xs={10} sm={10} md={10}>
                                            {ele.Descripcion}
                                        </GridItem>
                                    </GridContainer>
                                </h5>
                                <h5 className={classes.cardTitle}>
                                    <GridContainer>
                                        <GridItem xs={2} sm={2} md={2} align="center">
                                            <Person />
                                        </GridItem>
                                        <GridItem xs={10} sm={10} md={10}>
                                            {ele.Solicitante}
                                        </GridItem>
                                    </GridContainer>
                                </h5>
                                <h5 className={classes.cardTitle}>
                                    <GridContainer>
                                        <GridItem xs={2} sm={2} md={2} align="center">
                                            <AccountCircleTwoTone />
                                        </GridItem>
                                        <GridItem xs={10} sm={10} md={10}>
                                            {ele.Perfil}
                                        </GridItem>
                                    </GridContainer>
                                </h5>
                                <h5 className={classes.cardTitle}>
                                    <GridContainer>
                                        <GridItem xs={2} sm={2} md={2} align="center">
                                            <AccountTreeTwoTone />
                                        </GridItem>
                                        <GridItem xs={10} sm={10} md={10}>
                                            {ele.OtrosPerfiles}
                                        </GridItem>
                                    </GridContainer>
                                </h5>
                                <h5 className={classes.cardTitle}>
                                    <GridContainer>
                                        <GridItem xs={2} sm={2} md={2} align="center">
                                            <CodeRounded />
                                        </GridItem>
                                        <GridItem xs={10} sm={10} md={10}>
                                            {new Date(ele.Programado).toLocaleDateString()}
                                        </GridItem>
                                    </GridContainer>
                                </h5>
                            </CardBody>
                            <CardFooter>
                                {new Date(ele.Ultima).toLocaleString()}
                                <div style={{ flexGrow: 1 }} />
                                {ele.UsuarioNombre}
                                <div style={{ flexGrow: 1 }} />
                                <Tooltip title="Editar Registro" >
                                    <IconButton onClick={e => handleClickOpenEdit(ele)}>
                                        <EditTwoTone color="primary" />
                                    </IconButton>
                                </Tooltip>
                                <Tooltip title="Borrar Registro" >
                                    <IconButton onClick={e => handleClickOpenD(ele)}>
                                        <DeleteForeverTwoTone color="secondary" />
                                    </IconButton>
                                </Tooltip>
                            </CardFooter>
                        </Card>
                    </GridItem>
                )}
            </GridContainer>
            <Dialog open={open} onClose={handleClose}>
                <DialogTitle>{cambio.HistorialId === 0 ? "Agregar Cambio" : "Modificar Cambiar"}</DialogTitle>
                <DialogContent>
                    <TextField margin="normal" fullWidth className={classes.cardCategoryWhite}
                        name="Fecha"
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <EventNoteTwoTone color="action" />
                                </InputAdornment>
                            ),
                        }}
                        onChange={cambiar}
                        label="Fecha"
                        value={cambio.Fecha}
                    />

                    <TextField margin="normal" fullWidth className={classes.cardCategoryWhite}
                        name="Descripcion"
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <DescriptionTwoTone color="action" />
                                </InputAdornment>
                            ),
                        }}
                        onChange={cambiar}
                        label="Descripción"
                        value={cambio.Descripcion}
                    />
                    <TextField margin="normal" fullWidth className={classes.cardCategoryWhite}
                        name="Solicitante"
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <Person color="action" />
                                </InputAdornment>
                            ),
                        }}
                        onChange={cambiar}
                        label="Solicitante"
                        value={cambio.Solicitante}
                    />
                    <TextField margin="normal" fullWidth className={classes.cardCategoryWhite}
                        name="Perfil"
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <AccountCircleTwoTone color="action" />
                                </InputAdornment>
                            ),
                        }}
                        onChange={cambiar}
                        label="Perfil"
                        value={cambio.Perfil}
                    />
                    <TextField margin="normal" fullWidth className={classes.cardCategoryWhite}
                        name="OtrosPerfiles"
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <AccountTreeTwoTone color="action" />
                                </InputAdornment>
                            ),
                        }}
                        onChange={cambiar}
                        label="Otros Perfiles"
                        value={cambio.OtrosPerfiles}
                    />
                    <TextField margin="normal" fullWidth className={classes.cardCategoryWhite}
                        name="Programado"
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <CodeRounded color="action" />
                                </InputAdornment>
                            ),
                        }}
                        onChange={cambiar}
                        label="Programado"
                        value={cambio.Programado}
                    />
                </DialogContent>
                <DialogActions>
                    <IconButton onClick={handleCloseOk}><Done color="primary" /></IconButton>
                    <IconButton onClick={handleClose}><Cancel color="secondary" /></IconButton>
                </DialogActions>
            </Dialog>
            <Dialog open={openD} onClose={handleCloseD}>
                {console.log("cambio", cambio)}
                <DialogTitle>Eliminar Contacto</DialogTitle>
                <DialogContent>
                    <DialogContentText>
                        Desea eliminar la información del registro {cambio.HistorialId} ?
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    <IconButton onClick={handleEliminarD} id="okBorrar"><Done color="primary" /></IconButton>
                    <IconButton onClick={handleCloseD}><Cancel color="secondary" /></IconButton>
                </DialogActions>
            </Dialog>
        </div>
    );
};

export default Cambios;