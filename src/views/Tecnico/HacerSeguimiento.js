import React, { useState, useEffect, useRef } from 'react';

import { useStateValue } from '../../contexto/store';
import validator from 'validator';
// import styles from "../../assets/jss/material-dashboard-react/views/dashboardStyle.js";
import { CircularProgress, Dialog, DialogContent, DialogActions, Icon, IconButton, Switch, TextField, Toolbar, Tooltip } from '@material-ui/core';
import { Save, Cancel, Gesture, Backspace } from '@material-ui/icons';
import ArrowBackIosIcon from '@material-ui/icons/ArrowBackIos';

import GridContainer from '../../components/Grid/GridContainer';
import GridItem from '../../components/Grid/GridItem';
import Card from "../../components/Card/Card.js";
import CardHeader from "../../components/Card/CardHeader.js";
import CardBody from "../../components/Card/CardBody.js";
import CardFooter from "../../components/Card/CardFooter.js";
import CardIcon from "../../components/Card/CardIcon.js";
import Button from "../../components/CustomButtons/Button.js";
import SignatureCanvas from 'react-signature-canvas'

// import { makeStyles } from "@material-ui/core/styles";
import { guardarSeguimiento, verReporte } from '../../actions/TecnicoAction';

// const useStyles = makeStyles(styles);

function HacerSeguimiento(props) {
    const [{ sesionUsuario }, dispatch] = useStateValue();

    // const classes = useStyles();

    const [reporte, setReporte] = useState({ reportes: [] });

    const [open, setOpen] = useState(false);

    const [opcRep, setOpc] = useState({
        tecnicoId: 0,
        fecha: new Date(),
        folio: '',
        tipoFolio: 0,
        salida: new Date(),
        llegada: new Date(),
        completado: new Date(),
        solucion: '',
        referencia: '',
        email: '',
        firma: '',
        incompleto: '',
        cierra: false,
        valFol: 1,
        valRef: 1,
        valSol: 1,
        usuario: 0,
        negro: 0,
        valNegro: 1,
        color: 0,
        valColor: 1,
        valEmail: 1,
        valFirma: 1,
        valPhoto: 1,
        valIncompleto: 1
    });

    const [segId, setSeg] = useState("");

    const [loading, setLoading] = React.useState(false);

    const [datos, setDatos] = useState(false);

    const [consumibles, setConsumibles] = useState({
        tonerK: 0,
        tonerC: 0,
        tonerM: 0,
        tonerY: 0,
        fusor: 0,
        tambor: 0
    });

    const firma = useRef();

    let Paramvalue = props.match.params.id;

    useEffect(() => {
        verReporte(Paramvalue).then(response => {
            if (response.status === 200) {
                setReporte(response.data);
                setOpc(anterior => ({
                    ...anterior,
                    negro: response.data.negro,
                    color: response.data.color,
                }))
            }
            else {
                props.history.replace(`/tecnico/reportes/`);
            }
        }
        ).catch(_error => {
            props.history.replace(`/tecnico/reportes/`);
        });
    }, [Paramvalue, props.history]);

    const backProv = e => {
        props.history.replace(`/tecnico/reporte/${Paramvalue}`);
    };

    const ingresarValores = e => {
        const { name, value } = e.target;

        setOpc(anterior => ({
            ...anterior,
            [name]: value,
        }));

    };

    const suma = (e) => {
        const { name, value } = e.target;

        setOpc(anterior => ({
            ...anterior,
            [name]: value,
        }));
    };

    const cancelar = e => {
        setLoading(!loading);
    };

    const validar = e => {
        if (!loading) {
            setLoading(true);
            let valida = true;

            if (opcRep.solucion.length === 0) {
                setOpc((anterior) => ({
                    ...anterior,
                    valSol: 0
                }));
                valida = false;
            } else {
                setOpc((anterior) => ({
                    ...anterior,
                    valSol: 1
                }));
            }

            if (reporte.tipo === 'S') {

                if (opcRep.referencia.length === 0) {
                    setOpc((anterior) => ({
                        ...anterior,
                        valRef: 0
                    }));
                    valida = false;
                } else {
                    setOpc((anterior) => ({
                        ...anterior,
                        valRef: 1
                    }));
                }

                if (opcRep.email.length > 0) {
                    if (validator.isEmail(opcRep.email)) {
                        setOpc((anterior) => ({
                            ...anterior,
                            valEmail: 1
                        }));
                    } else {
                        setOpc((anterior) => ({
                            ...anterior,
                            valEmail: 0
                        }));
                        valida = false;
                    }
                } else {
                    setOpc((anterior) => ({
                        ...anterior,
                        valEmail: 1
                    }));
                }

                if (opcRep.firma.length > 0) {
                    setOpc((anterior) => ({
                        ...anterior,
                        valFirma: 1
                    }));
                } else {
                    setOpc((anterior) => ({
                        ...anterior,
                        valFirma: 0
                    }));
                    valida = false;
                }
            }
            else {
                if (!opcRep.cierra) {
                    if (opcRep.incompleto.length > 0) {
                        setOpc((anterior) => ({
                            ...anterior,
                            valIncompleto: 1
                        }));
                    } else {
                        setOpc((anterior) => ({
                            ...anterior,
                            valIncompleto: 0
                        }));
                        valida = false;
                    }
                }
            }


            if (parseInt(opcRep.negro) < reporte.negro) {
                setOpc((anterior) => ({
                    ...anterior,
                    valNegro: 0
                }));
                valida = false;
            } else {
                setOpc((anterior) => ({
                    ...anterior,
                    valNegro: 1
                }));
            }

            if (parseInt(opcRep.color) < reporte.color) {
                setOpc((anterior) => ({
                    ...anterior,
                    valColor: 0
                }));
                valida = false;
            } else {
                setOpc((anterior) => ({
                    ...anterior,
                    valColor: 1
                }));
            }

            if (!valida) {
                dispatch({
                    type: "OPEN_SNACKBAR",
                    openMensaje: {
                        open: true,
                        mensaje: "Falta información o es inválida, revise",
                        severity: "error"
                    }
                })
                setLoading(false);
            } else {

                let param = {
                    Tecnico: parseInt(sesionUsuario.usuario.uId),
                    Servicio: reporte.servicioId,
                    Solucion: opcRep.solucion,
                    Cierra: opcRep.cierra,
                    NegroId: reporte.negroId,
                    Negro: parseInt(opcRep.negro),
                    ColorId: reporte.colorId,
                    Color: parseInt(opcRep.color),
                    Referencia: opcRep.referencia,
                    Email: opcRep.email,
                    Firma: opcRep.firma,
                    Imagenes: {},
                    Incompleto: opcRep.incompleto,
                    TonerK: consumibles.tonerK,
                    TonerC: consumibles.tonerC,
                    TonerM: consumibles.tonerM,
                    TonerY: consumibles.tonerY,
                    Fuser: consumibles.fusor,
                    Drum: consumibles.tambor
                };

                console.log("param", param);

                guardarSeguimiento(param).then(response => {
                    if (response.status === 200) {
                        setSeg(response.data);
                        // console.log("seg", response.data);
                        dispatch({
                            type: "OPEN_SNACKBAR",
                            openMensaje: {
                                open: true,
                                mensaje: "Se ha guardardo el seguimiento.",
                                severity: "success"
                            }
                        })

                        setDatos(true);

                        props.history.replace(`/tecnico/evidencia/${response.data}`);
                    }
                    else {
                        dispatch({
                            type: "OPEN_SNACKBAR",
                            openMensaje: {
                                open: true,
                                mensaje: "No se pudo guardar el seguimiento. @ " + response,
                                severity: "error"
                            }
                        })
                    }
                }
                ).catch(error => {
                    dispatch({
                        type: "OPEN_SNACKBAR",
                        openMensaje: {
                            open: true,
                            mensaje: "No se pudo enviar la información. N" + error,
                            severity: "error"
                        }
                    })
                });

                
            }
        }
    }

    const handleOpen = () => {
        setOpen(true);
    }

    const handleClose = () => {
        setOpen(false);
    };

    const limpiar = () => {
        firma.current.clear();
    }

    const guardarFirma = () => {
        setOpc((anterior) => ({
            ...anterior,
            firma: firma.current.getTrimmedCanvas().toDataURL("image/png")
        }))
        setOpen(false);
    }

    const ingresarRec = e => {
        setOpc((anterior) => ({
            ...anterior,
            cierra: e.target.checked ? true : false
        }))
    }

    const handleConsumibles = (e) => {
        const { name, value } = e.target;

        console.log('ddd', name);

        setConsumibles((anterior) => ({
            ...anterior,
            [name]: isNaN(value) ? 0 : parseInt(value) >= 0 && parseInt(value) <= 100 ? parseInt(value) : 0
        }))
    }

    return (
        <div>
            {console.log("opcRep", opcRep)}
            {loading ?
                <>
                    <Card>
                        <CardBody>
                            <GridContainer justifyContent="flex-end">
                                <GridItem xs={12} sm={12} md={4}>
                                    Subiendo Información
                                </GridItem>
                                <GridItem xs={12} sm={12} md={2}>
                                    {datos ?
                                        <Icon>
                                            check
                                        </Icon>
                                        :
                                        <CircularProgress color="secondary" />
                                    }
                                </GridItem>
                            </GridContainer>
                        </CardBody>
                        <CardFooter>{segId}</CardFooter>
                    </Card>
                </>
                :
                <>
                    <Toolbar >
                        {reporte.tipo === 'R' ? 'Remanufactura' : 'Servicio'}
                        <div style={{ flexGrow: 1 }}></div>
                        <Tooltip title="Regresar">
                            <IconButton onClick={backProv}>
                                <ArrowBackIosIcon color="primary" style={{ fontSize: 40 }} />
                            </IconButton>
                        </Tooltip>
                    </Toolbar>
                    <GridContainer>
                        <GridItem xs={12} sm={6} md={6}>
                            <Card>
                                <CardHeader color="info" >
                                    <CardIcon>
                                        <GridContainer>
                                            <GridItem xs={2} sm={2} md={2}>
                                                <Icon>
                                                    check
                                                </Icon>
                                            </GridItem>
                                            <GridItem xs={4} sm={4} md={10}>
                                                Solución
                                            </GridItem>
                                        </GridContainer>
                                    </CardIcon>
                                </CardHeader>
                                <CardBody>
                                    <GridContainer>
                                        <GridItem xs={12} sm={12} md={12}>
                                            {opcRep.valSol === 1 ?
                                                <TextField
                                                    name="solucion" label="Escribe la solución o servicio realizado"
                                                    value={opcRep.solucion} onChange={ingresarValores}
                                                    margin="normal" fullWidth multiline
                                                />
                                                :
                                                <TextField error helperText="* No puede estar vacio"
                                                    name="solucion" label="Escribe la solución o servicio realizado"
                                                    value={opcRep.solucion} onChange={ingresarValores}
                                                    margin="normal" fullWidth multiline
                                                />
                                            }
                                        </GridItem>
                                    </GridContainer>
                                </CardBody>
                                <CardFooter>
                                    <div style={{ flexGrow: 1 }} />
                                    <div>Incompleto</div>
                                    <div>
                                        <Switch name="cierra" checked={opcRep.cierra} onChange={ingresarRec} />
                                    </div>
                                    <div>Completo</div>
                                </CardFooter>
                            </Card>
                        </GridItem>
                        {!opcRep.cierra && reporte.tipo === 'R' ?
                            <GridItem xs={12} sm={6} md={6}>
                                <Card>
                                    <CardHeader color="info" >
                                        <CardIcon>
                                            <GridContainer>
                                                <GridItem xs={2} sm={2} md={2}>
                                                    <Icon>
                                                        warning
                                                    </Icon>
                                                </GridItem>
                                                <GridItem xs={10} sm={10} md={10}>
                                                    Motivo de Incompletitud
                                                </GridItem>
                                            </GridContainer>
                                        </CardIcon>
                                    </CardHeader>
                                    <CardBody>
                                        <GridContainer>
                                            <GridItem xs={12} sm={12} md={12}>
                                                {opcRep.valIncompleto === 1 ?
                                                    <TextField
                                                        name="incompleto" label="Escribe el motivo de incompletitud"
                                                        value={opcRep.incompleto} onChange={ingresarValores}
                                                        margin="normal" fullWidth multiline
                                                    />
                                                    :
                                                    <TextField error helperText="* No puede estar vacio"
                                                        name="incompleto" label="Escribe el motivo de incompletitud"
                                                        value={opcRep.incompleto} onChange={ingresarValores}
                                                        margin="normal" fullWidth multiline
                                                    />
                                                }
                                            </GridItem>
                                        </GridContainer>
                                    </CardBody>
                                </Card>
                            </GridItem>
                            : null
                        }
                        <GridItem xs={12} sm={6} md={6}>
                            <Card>
                                <CardHeader color="info" >
                                    <CardIcon>
                                        <GridContainer>
                                            <GridItem xs={2} sm={2} md={2}>
                                                <Icon>
                                                    pin
                                                </Icon>
                                            </GridItem>
                                            <GridItem xs={4} sm={4} md={10}>
                                                Contadores
                                            </GridItem>
                                        </GridContainer>
                                    </CardIcon>
                                </CardHeader>
                                <CardBody>
                                    <GridContainer>
                                        {reporte.negroId !== 0 ?
                                            <GridItem xs={12} sm={12} md={12}>
                                                {opcRep.valNegro === 1 ?
                                                    <TextField
                                                        name="negro" label="Contador Negro"
                                                        value={opcRep.negro} onChange={suma} type="number"
                                                        margin="normal" fullWidth
                                                    />
                                                    :
                                                    <TextField error helperText="* Ingrese un valor válido"
                                                        name="negro" label="Contador Negro"
                                                        value={opcRep.negro} onChange={suma} type="number"
                                                        margin="normal" fullWidth
                                                    />
                                                }
                                            </GridItem>
                                            :
                                            null
                                        }
                                        {reporte.colorId !== 0 ?
                                            <GridItem xs={12} sm={12} md={12}>
                                                {opcRep.valColor === 1 ?
                                                    <TextField
                                                        name="color" label="Contador Color"
                                                        value={opcRep.color} onChange={suma} type="number"
                                                        margin="normal" fullWidth
                                                    />
                                                    :
                                                    <TextField error helperText="* Ingrese un valor válido"
                                                        name="color" label="Contador Color"
                                                        value={opcRep.color} onChange={suma} type="number"
                                                        margin="normal" fullWidth
                                                    />
                                                }
                                            </GridItem>
                                            :
                                            null
                                        }
                                    </GridContainer>
                                </CardBody>
                            </Card>
                        </GridItem>
                        <GridItem xs={12} sm={12} md={6}>
                            <Card>
                                <CardHeader color='info'>
                                    <CardIcon>
                                        <GridContainer>
                                            <GridItem xs={2} sm={2} md={2}>
                                                <Icon> bookmarks </Icon>
                                            </GridItem>
                                            <GridItem xs={10} sm={10} md={10}>
                                                Consumibles
                                            </GridItem>
                                        </GridContainer>
                                    </CardIcon>
                                </CardHeader>
                                <CardBody>
                                    <GridContainer>
                                        <GridItem xs={4} sm={4} md={4}>
                                            <TextField
                                                name="tonerK" label="% Toner K"
                                                value={consumibles.tonerK} onChange={handleConsumibles}
                                                margin="normal" fullWidth
                                                autoComplete="off"
                                            />
                                        </GridItem>
                                        {reporte.colorId !== 0 ?
                                            <>
                                                <GridItem xs={4} sm={4} md={4}>
                                                    <TextField
                                                        name="tonerC" label="% Toner C"
                                                        value={consumibles.tonerC} onChange={handleConsumibles}
                                                        margin="normal" fullWidth
                                                        autoComplete="off"
                                                    />
                                                </GridItem>
                                                <GridItem xs={4} sm={4} md={4}>
                                                    <TextField
                                                        name="tonerM" label="% Toner M"
                                                        value={consumibles.tonerM} onChange={handleConsumibles}
                                                        margin="normal" fullWidth
                                                        autoComplete="off"
                                                    />
                                                </GridItem>
                                                <GridItem xs={4} sm={4} md={4}>
                                                    <TextField
                                                        name="tonerY" label="% Toner Y"
                                                        value={consumibles.tonerY} onChange={handleConsumibles}
                                                        margin="normal" fullWidth
                                                        autoComplete="off"
                                                    />
                                                </GridItem>
                                            </>
                                            : null
                                        }
                                        <GridItem xs={4} sm={4} md={4}>
                                            <TextField
                                                name="fusor" label="% Fusor"
                                                value={consumibles.fusor} onChange={handleConsumibles}
                                                margin="normal" fullWidth
                                                autoComplete="off"
                                            />
                                        </GridItem>
                                        <GridItem xs={4} sm={4} md={4}>
                                            <TextField
                                                name="tambor" label="% Tambor"
                                                value={consumibles.tambor} onChange={handleConsumibles}
                                                margin="normal" fullWidth
                                                autoComplete="off"
                                            />
                                        </GridItem>
                                    </GridContainer>
                                </CardBody>
                            </Card>

                        </GridItem>
                        {reporte.tipo === 'S' ?
                            <GridItem xs={12} sm={12} md={6}>
                                <Card>
                                    <CardHeader color={opcRep.valFirma === 1 ? "info" : "danger"}>
                                        <GridContainer>
                                            <GridItem xs={2} sm={2} md={2}>
                                                <Icon>
                                                    face
                                                </Icon>
                                            </GridItem>
                                            <GridItem xs={10} sm={10} md={10}>
                                                Contacto / Responsable
                                            </GridItem>
                                        </GridContainer>
                                    </CardHeader>
                                    <CardBody>
                                        <GridContainer>
                                            <GridItem xs={12} sm={12} md={12} >
                                                {opcRep.valRef === 1 ?
                                                    <TextField
                                                        name="referencia" label="Referencia"
                                                        value={opcRep.referencia} onChange={ingresarValores}
                                                        margin="normal" fullWidth
                                                    />
                                                    :
                                                    <TextField error helperText="* No puede estar vacio"
                                                        name="referencia" label="Referencia"
                                                        value={opcRep.referencia} onChange={ingresarValores}
                                                        margin="normal" fullWidth
                                                    />
                                                }
                                            </GridItem>
                                            <GridItem xs={12} sm={12} md={12}>
                                                {opcRep.valEmail === 1 ?
                                                    <TextField
                                                        name="email" label="Correo Electrónico"
                                                        value={opcRep.email} onChange={ingresarValores}
                                                        margin="normal" fullWidth
                                                    />
                                                    :
                                                    <TextField error helperText="* Ingrese una dirección válida de correo electrónico"
                                                        name="email" label="Correo Electrónico"
                                                        value={opcRep.email} onChange={ingresarValores}
                                                        margin="normal" fullWidth
                                                    />
                                                }
                                            </GridItem>
                                            <GridItem xs={12} sm={12} md={12} >
                                                <img src={opcRep.firma} style={{ display: "block", margin: "0 auto", border: "1px" }} alt="" />
                                            </GridItem>
                                        </GridContainer>
                                    </CardBody>
                                    <CardFooter >
                                        <div style={{ flexGrow: 1 }} />
                                        <Button variant="contained" color={opcRep.valFirma === 1 ? "info" : "danger"} onClick={handleOpen} round fullWidth>
                                            <Gesture /> Firma
                                        </Button>
                                    </CardFooter>
                                </Card>
                            </GridItem>
                            : null}

                        <GridItem xs={12} sm={12} md={12}>
                            <Card>
                                <CardBody>
                                    <GridContainer justifyContent="flex-end">
                                        <GridItem xs={12} sm={12} md={6}>
                                            <Button variant="contained" color="success" onClick={validar} disabled={loading} round fullWidth>
                                                <Save /> Guardar
                                            </Button>
                                        </GridItem>
                                        <GridItem xs={12} sm={12} md={6}>
                                            <Button variant="contained" onClick={cancelar} round fullWidth type="submit">
                                                <Cancel /> Cancelar
                                            </Button>
                                        </GridItem>
                                    </GridContainer>
                                </CardBody>
                            </Card>
                        </GridItem>
                        <GridItem xs={12} sm={12} md={12}>

                        </GridItem>
                    </GridContainer>
                </>}
            <Dialog open={open} keepMounted>
                <DialogContent >
                    <Card chart>
                        <CardHeader color="info" >
                            <SignatureCanvas ref={firma}
                                canvasProps={{ width: 350, height: 200, className: 'sigCanvas', background: "#fff", border: 1 }}
                            />
                        </CardHeader>
                    </Card>
                </DialogContent>
                <DialogActions>
                    <Button variant="contained" color="danger" onClick={limpiar} round>
                        <Backspace /> Borrar
                    </Button>
                    <Button variant="contained" color="success" onClick={guardarFirma} round>
                        <Save /> Guardar
                    </Button>
                    <Button variant="contained" onClick={handleClose} round>
                        <Cancel /> Cancelar
                    </Button>
                </DialogActions>
            </Dialog>
        </div>
    );
}

export default HacerSeguimiento