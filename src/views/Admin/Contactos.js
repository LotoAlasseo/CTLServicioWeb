import React, { useState, useEffect } from 'react';
import styles from "../../assets/jss/material-dashboard-react/views/dashboardStyle.js";

import { AppBar, Chip, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, Icon, IconButton, InputAdornment, Switch, TablePagination, TextField, Toolbar, Tooltip } from "@material-ui/core"

import { makeStyles } from "@material-ui/core/styles";
import { AddCircle, Business, Cancel, DeleteOutline, Done, Edit, MailOutline, Phone, Search, Smartphone, Visibility, VisibilityOff, Work } from '@material-ui/icons';
import GridContainer from '../../components/Grid/GridContainer.js';
import GridItem from '../../components/Grid/GridItem.js';
import Card from '../../components/Card/Card.js';
import ControlTyping from '../../components/Tool/ControlTyping.js';
import { ContactosLista, EditarAgregarContacto, EliminarContacto } from '../../actions/ConfiguracionAction.js';
import CardFooter from '../../components/Card/CardFooter.js';
import CardHeader from '../../components/Card/CardHeader.js';
import CardBody from '../../components/Card/CardBody.js';
import CardIcon from '../../components/Card/CardIcon.js';
import { useStateValue } from '../../contexto/store.js';

const useStyles = makeStyles(styles);

const Contactos = () => {
    const classes = useStyles();

    const [{ sesionUsuario }, dispatch] = useStateValue();

    const [bu, cBu] = useState(false);

    const [open, setOpen] = useState(false);
    const [openD, setOpenD] = useState(false);

    const [a, setA] = useState(false);

    const [textoBusquedaEquipo, setTextoBusEq] = useState("");

    const typingBuscador = ControlTyping(textoBusquedaEquipo, 900);

    const [paginadorResponse, setPaginadorResponse] = useState({
        listaRecords: [],
        totalRecords: 0,
        numeroPaginas: 0
    });

    const [parametros, setParametros] = useState({
        ordenarPor: "Nombre",
        orden: "",
        buscar: "",
        todos: 0,
        numeroPagina: 0,
        cantidadElementos: 12
    });

    const [contacto, setContacto] = useState({
        ContactoId: 0,
        CorreoE: '',
        Departamento: '',
        Extension: '',
        Nombre: '',
        Puesto: '',
        Telefono: '',
        Ubicacion: false,
        Visible: true
    });

    useEffect(() => {
        const obtenerListaContactos = async () => {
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
                buscar: busquedaVariant,
                numeroPagina: paginaVariant,
                cantidadElementos: parametros.cantidadElementos
            }


            console.log("objetoPaginadorRequest", objetoPaginadorRequest);

            const response = await ContactosLista(objetoPaginadorRequest);

            console.log("response.data", response.data);

            setPaginadorResponse(response.data);
        }

        obtenerListaContactos();
    }, [parametros, typingBuscador, bu, a]);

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
        setContacto({
            ContactoId: 0,
            CorreoE: '',
            Departamento: '',
            Extension: '',
            Nombre: '',
            Puesto: '',
            Telefono: '',
            Ubicacion: false,
            Visible: true
        });
        setOpen(true);
    };

    const handleClickOpenD = (ele) => {
        setContacto({
            ContactoId: ele.ContactoId,
            Nombre: ele.Nombre
        });
        setOpenD(true);
    }

    const handleClickOpenEdit = (contac) => {
        setContacto(contac);
        console.log("ee", contacto);
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
    };

    const handleCloseD = () => {
        setOpenD(false);
    };

    const cambiarContacto = (e) => {
        const { name, value } = e.target;
        setContacto((anterior) => ({
            ...anterior,
            [name]: value,
        }));
    }

    const handleChangeUb = (event) => {
        setContacto((anterior) => ({
            ...anterior,
            Ubicacion: event.target.checked,
        }));
        //console.log("ee", contacto);
    };

    const handleChangeVis = (event) => {
        setContacto((anterior) => ({
            ...anterior,
            Visible: event.target.checked,
        }));
        //console.log("ee", contacto);
    };

    const handleCloseOk = () => {
        let param = {
            ContactoId: contacto.ContactoId,
            CorreoE: contacto.CorreoE,
            Departamento: contacto.Departamento,
            Extension: contacto.Extension,
            Nombre: contacto.Nombre,
            Puesto: contacto.Puesto,
            Telefono: contacto.Telefono,
            Ubicacion: contacto.Ubicacion,
            Visible: contacto.Visible,
            UserId: sesionUsuario.usuario.uId
        }
        
        EditarAgregarContacto(param).then(response => {
            if (response.status === 200) {
                dispatch({
                    type: "OPEN_SNACKBAR",
                    openMensaje: {
                        open: true,
                        mensaje: contacto.ContactoId > 0 ? "Contacto Modificado -  " + contacto.Nombre : "Contacto Agregado -  " + contacto.Nombre,
                        severity: "success"
                    }
                });

                setA(!a);
            } else {
                dispatch({
                    type: "OPEN_SNACKBAR",
                    openMensaje: {
                        open: true,
                        mensaje: contacto.ContactoId > 0 ? "No se pudo agregar contacto -  " + contacto.Nombre : "No se pudo modificar contacto -  " + contacto.Nombre,
                        severity: "error"
                    }
                });
            };

        }).catch(error => {
            dispatch({
                type: "OPEN_SNACKBAR",
                openMensaje: {
                    open: true,
                    mensaje: contacto.ContactoId > 0 ? "No se pudo agregar contacto -  " + contacto.Nombre : "No se pudo modificar contacto -  " + contacto.Nombre,
                    severity: "error"
                }
            });
        });

        setOpen(false);
    };

    const handleEliminarD = () => {
        let id = contacto.ContactoId;

        EliminarContacto(id).then(response => {
            console.log("id", contacto.ContactoId);
            if (response.status === 200) {
                dispatch({
                    type: "OPEN_SNACKBAR",
                    openMensaje: {
                        open: true,
                        mensaje: "Información Eliminada - " + contacto.Nombre,
                        severity: "success"
                    }
                });

                setA(!a);
            } else {
                dispatch({
                    type: "OPEN_SNACKBAR",
                    openMensaje: {
                        open: true,
                        mensaje: "No se pudo eliminar información - " + contacto.Nombre,
                        severity: "error"
                    }
                });
            };

        }).catch(error => {
            dispatch({
                type: "OPEN_SNACKBAR",
                openMensaje: {
                    open: true,
                    mensaje: "No se pudo eliminar información --  " + contacto.Nombre,
                    severity: "error"
                }
            });
        });

        setOpenD(false);
    };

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
                    <Tooltip title="Agregar Contacto">
                        <IconButton onClick={handleClickOpen}>
                            <AddCircle />
                        </IconButton>
                    </Tooltip>
                    <TablePagination
                        rowsPerPageOptions={[12, 24, 50]}
                        count={paginadorResponse.totalRecords}
                        rowsPerPage={parametros.cantidadElementos}
                        page={parametros.numeroPagina}
                        labelRowsPerPage='Contactos por Página:'
                        nextIconButtonText='Siguiente página'
                        backIconButtonText='Página anterior'
                        onChangePage={cambiarPagina}
                        onChangeRowsPerPage={cambiarCantidadRecords}
                        component="div"
                    />
                </Toolbar>
            </AppBar>
            {console.log("setPaginadorResponse", paginadorResponse.listaRecords)}
            <GridContainer>
                {paginadorResponse.listaRecords.map((ele, key) =>
                    <GridItem xs={12} sm={4} md={4} key={key}>
                        <Card>
                            <CardHeader stats icon>
                                <CardIcon color={ele.Ubicacion ? "warning" : "success"}>
                                    {ele.Ubicacion ? <Icon >place</Icon> : <Icon >person</Icon>}
                                </CardIcon>
                                <p className={classes.cardCategory}>{ele.Ubicacion ? "Ubicación" : "Contacto"}</p>
                                <h3 className={classes.cardTitle}>
                                    {ele.Nombre}
                                </h3>
                            </CardHeader>
                            <CardBody>
                                <GridContainer>
                                    <GridItem xs={12} sm={4} md={2} align="center">
                                        <Tooltip title="Nombre de Contacto/Ubicación">
                                            {ele.Ubicacion ? <Icon color="action">place</Icon> : <Icon color="action">person</Icon>}
                                        </Tooltip>
                                    </GridItem>
                                    <GridItem xs={12} sm={4} md={10}>
                                        {ele.Nombre}
                                    </GridItem>
                                    {!ele.Ubicacion ?
                                        <GridItem xs={12} sm={4} md={2} align="center">
                                            <Tooltip title="Puesto de Trabajo">
                                                <Work color="action" />
                                            </Tooltip>
                                        </GridItem>
                                        : null
                                    }
                                    {!ele.Ubicacion ?
                                        <GridItem xs={12} sm={4} md={10}>
                                            {ele.Puesto ? ele.Puesto : "ND"}
                                        </GridItem>
                                        : null
                                    }
                                    <GridItem xs={12} sm={4} md={2} align="center">
                                        <Tooltip title="Departamento">
                                            <Business color="action" />
                                        </Tooltip>
                                    </GridItem>
                                    <GridItem xs={12} sm={4} md={10}>
                                        {ele.Departamento}
                                    </GridItem>
                                    <GridItem xs={12} sm={4} md={2} align="center">
                                        <Tooltip title="Número Extensión Teléfonica">
                                            <Phone color="action" />
                                        </Tooltip>
                                    </GridItem>
                                    <GridItem xs={12} sm={4} md={10}>
                                        {ele.Extension ? ele.Extension : "ND"}
                                    </GridItem>
                                    {!ele.Ubicacion ?
                                        <GridItem xs={12} sm={4} md={2} align="center">
                                            <Tooltip title="Correo Electrónico">
                                                <MailOutline color="action" />
                                            </Tooltip>
                                        </GridItem>
                                        : null
                                    }
                                    {!ele.Ubicacion ?
                                        <GridItem xs={12} sm={4} md={10}>
                                            {ele.CorreoE ? ele.CorreoE : "ND"}
                                        </GridItem>
                                        : null
                                    }
                                    {!ele.Ubicacion ?
                                        <GridItem xs={12} sm={4} md={2} align="center">
                                            <Tooltip title="Correo Electrónico">
                                                <Smartphone color="action" />
                                            </Tooltip>
                                        </GridItem>
                                        : null
                                    }
                                    {!ele.Ubicacion ?
                                        <GridItem xs={12} sm={4} md={10}>
                                            {ele.Telefono ? ele.Telefono : "ND"}
                                        </GridItem>
                                        : null
                                    }
                                </GridContainer>
                            </CardBody>
                            <CardFooter>
                                <Tooltip title="Editar Contacto" >
                                    <IconButton onClick={e => handleClickOpenEdit(ele)}>
                                        <Edit color= "primary"/>
                                    </IconButton>
                                </Tooltip>
                                <Tooltip title="Eliminar Contacto" >
                                    <IconButton onClick={e => handleClickOpenD(ele) }>
                                        <DeleteOutline color="secondary" />
                                    </IconButton>
                                </Tooltip>
                                {ele.Visible ?
                                    <Tooltip title="Visible" >
                                        <IconButton >
                                            <Visibility />
                                        </IconButton>
                                    </Tooltip>
                                    :
                                    <Tooltip title="No Visible" >
                                        <IconButton >
                                            <VisibilityOff />
                                        </IconButton>
                                    </Tooltip>
                                }
                                <div style={{ flexGrow: 1 }} />
                                <Chip label={ele.Departamento} variant="outlined" />
                            </CardFooter>
                        </Card>
                    </GridItem>
                )}
            </GridContainer>
            <Dialog open={open} onClose={handleClose}>
                <DialogTitle>{contacto.ContactoId === 0 ? "Agregar Contacto / Ubicación" : "Modificar Contacto / Ubicación"}</DialogTitle>
                <DialogContent>
                    <Switch checked={contacto.Ubicacion} onChange={handleChangeUb}/> Ubicación
                    <TextField margin="normal" fullWidth className={classes.cardCategoryWhite}
                        name="Nombre"
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    {contacto.Ubicacion ? <Icon color="action">place</Icon> : <Icon color="action">person</Icon>}
                                </InputAdornment>
                            ),
                        }}
                        onChange={cambiarContacto}
                        label="Nombre del Contacto"
                        value={contacto.Nombre}
                    />
                    {!contacto.Ubicacion ? 
                    <TextField margin="normal" fullWidth className={classes.cardCategoryWhite} 
                        name="Puesto"
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <Work color="action" />
                                </InputAdornment>
                            ),
                        }}
                        onChange={cambiarContacto}
                        label="Puesto de Trabajo"
                        value={contacto.Puesto}
                        />
                        : null
                    }
                    <TextField margin="normal" fullWidth className={classes.cardCategoryWhite}
                        name="Departamento"
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <Business color="action" />
                                </InputAdornment>
                            ),
                        }}
                        onChange={cambiarContacto}
                        label="Departamento"
                        value={contacto.Departamento}
                    />
                    <TextField margin="normal" fullWidth className={classes.cardCategoryWhite}
                        name="Extension"
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <Phone color="action" />
                                </InputAdornment>
                            ),
                        }}
                        onChange={cambiarContacto}
                        label="Extensión Telefónica"
                        value={contacto.Extension}
                    />
                    {!contacto.Ubicacion ?
                        <TextField margin="normal" fullWidth className={classes.cardCategoryWhite} disabled={contacto.Ubicacion ? true : false}
                            name="CorreoE"
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <MailOutline color="action" />
                                    </InputAdornment>
                                ),
                            }}
                            onChange={cambiarContacto}
                            label="Correo Electrónico"
                            value={contacto.CorreoE}
                        />
                        : null
                    }
                    {!contacto.Ubicacion ?
                        <TextField margin="normal" fullWidth className={classes.cardCategoryWhite} disabled={contacto.Ubicacion ? true : false}
                            name="Telefono"
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <Smartphone color="action" />
                                    </InputAdornment>
                                ),
                            }}
                            onChange={cambiarContacto}
                            label="Teléfono / Celular"
                            value={contacto.Telefono}
                        />
                        : null
                    }
                    <Switch checked={contacto.Visible} onChange={handleChangeVis}/> Visible
                </DialogContent>
                <DialogActions>
                    <IconButton onClick={handleCloseOk}><Done color="primary"/></IconButton>
                    <IconButton onClick={handleClose}><Cancel color="secondary"/></IconButton>
                </DialogActions>
            </Dialog>
            <Dialog open={openD} onClose={handleCloseD}>
                <DialogTitle>Eliminar Contacto</DialogTitle>
                <DialogContent>
                    <DialogContentText>
                        Desea eliminar la información de contacto de - {contacto.Nombre} - ?
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    <IconButton onClick={handleEliminarD} id="okBorrar"><Done color="primary" /></IconButton>
                    <IconButton onClick={handleCloseD}><Cancel color="secondary" /></IconButton>
                </DialogActions>
            </Dialog>
        </div>
    );
}

export default Contactos;
