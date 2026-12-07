import React, { useState, useEffect } from 'react';
import styles from '../../assets/jss/material-dashboard-react/components/tableStyle.js';
import { useStateValue } from '../../contexto/store';
import { makeStyles } from "@material-ui/core/styles";

import { Icon, IconButton, Table, TableBody, TableCell, TableHead, TableRow } from '@material-ui/core';
import { Save, Cancel } from '@material-ui/icons';
import Button from "../../components/CustomButtons/Button.js";
import Card from '../../components/Card/Card';
import CardHeader from '../../components/Card/CardHeader';
import CardBody from '../../components/Card/CardBody';
import GridContainer from '../../components/Grid/GridContainer';
import GridItem from '../../components/Grid/GridItem';

import { agregarRefacciones, listarRefacciones } from '../../actions/TecnicoAction';

const useStyles = makeStyles(styles);

function AgregarRefacciones(props) {
    const [{ sesionUsuario }, dispatch] = useStateValue();

    const id = props.match.params.id;

    const classes = useStyles();

    const [refacciones, setRefacciones] = useState([]);

    const [refAdd, setAdd] = useState(true);

    useEffect(() => {
        let param = {
            Tecnico: sesionUsuario.usuario.uId,
            Existencia: 1
        }

        listarRefacciones(param).then(response => {
            if (response.status === 200) {
                setRefacciones(response.data);
            }
        }
        ).catch(_error => {
            props.history.replace("/reportes/");
        });
    }, [id]);

    useEffect(() => { }, [refAdd]);

    function suma(clave, sumando, e) {
        let nuevo = [];
        let cant = 0;


        refacciones.map(ref => {
            if (ref.clave === clave) {
                cant = ref.cantidad ? ref.cantidad + sumando : sumando;

                cant = cant > ref.existencia ? ref.existencia : cant;

                cant = cant < 0 ? 0 : cant;

                nuevo.push({
                    cantidad: cant,
                    clave: ref.clave,
                    descripcion: ref.descripcion,
                    existencia: ref.existencia,
                    tecnicoId: ref.tecnicoId
                })
            }
            else {
                nuevo.push(ref)
            }
        })


        setRefacciones(nuevo)

        setAdd(refAdd);
    }

    const guardar = e => {
        let param = [];

        refacciones.map(ref => (
            ref.cantidad > 0 ? param.push(ref) : null
        ))

        let enviar = {
            Seguimiento: props.match.params.id,
            Refacciones: JSON.stringify(param)
        }

        // console.log("param", enviar);

        agregarRefacciones(enviar).then(response => {
            if (response.status === 200) {
                dispatch({
                    type: "OPEN_SNACKBAR",
                    openMensaje: {
                        open: true,
                        mensaje: "Se ha guardardo las refacciones instaladas.",
                        severity: "success"
                    }
                })
                props.history.replace(`/tecnico/reportes`);
            }
            else {
                dispatch({
                    type: "OPEN_SNACKBAR",
                    openMensaje: {
                        open: true,
                        mensaje: "No se pudo guardar la información.",
                        severity: "error"
                    }
                })
            }
        }
        ).catch(_error => {
            dispatch({
                type: "OPEN_SNACKBAR",
                openMensaje: {
                    open: true,
                    mensaje: "No se pudo enviar la información.",
                    severity: "error"
                }
            });
            props.history.replace(`/tecnico/reportes`);
        });
    };

    const cancelar = e => {
        props.history.replace(`/tecnico/reportes`);
    };

    return (
        <div>
            <Card >
                <CardHeader color="info">
                    Agrega las refacciones
                </CardHeader>
                {console.log("refacciones", refacciones)}
                <CardBody>
                    <Table className={classes.table} >
                        <TableHead className={classes["info" + "TableHeader"]}>
                            <TableRow classsName={classes.TableHead}>
                                <TableCell className={classes.info + " " + classes.tableHeadCell} align="center">
                                    Cantidad
                                </TableCell>
                                <TableCell className={classes.info + " " + classes.tableHeadCell} align="center">
                                    Refaccion/Consumible
                                </TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {refacciones.map((row, key) => (
                                <TableRow key={key} align="center" className={classes.tableBodyRow}>
                                    <TableCell className={classes.tableCell} align="center" >
                                        <IconButton onClick={(e) => suma(row.clave, -1, e)}>
                                            <Icon color="error"> remove </Icon>
                                        </IconButton>
                                        <b>{row.cantidad ? row.cantidad : 0}</b>
                                        <IconButton onClick={(e) => suma(row.clave, 1, e)}>
                                            <Icon color="primary"> add </Icon>
                                        </IconButton>
                                    </TableCell>
                                    <TableCell className={classes.tableCell}>
                                        <b>{row.clave}</b> <br /> {row.descripcion} {row.existencia}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardBody>
            </Card>
            <Card>
                <CardBody>
                    <GridContainer justifyContent="flex-end">
                        <GridItem xs={12} sm={12} md={4}>
                            <Button variant="contained" color="success" onClick={guardar} round fullWidth>
                                <Save /> Guardar
                            </Button>
                        </GridItem>
                        <GridItem xs={12} sm={12} md={4}>
                            <Button variant="contained" onClick={cancelar} round fullWidth type="submit">
                                <Cancel /> Cancelar
                            </Button>
                        </GridItem>
                    </GridContainer>
                </CardBody>
            </Card>
        </div>
    );
}

export default AgregarRefacciones;