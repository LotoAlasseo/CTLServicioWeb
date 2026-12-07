import React, { useState, useEffect } from 'react';

import { useStateValue } from '../../contexto/store';

import styles from "../../assets/jss/material-dashboard-react/components/tableStyle.js";
import { makeStyles } from "@material-ui/core/styles";

import { Avatar, List, ListItem, ListItemText, ListItemAvatar, Paper, Switch, Table, TableBody, TableCell, TableContainer, TableHead, TablePagination, TableRow, Toolbar } from '@material-ui/core';
import Card from '../../components/Card/Card';
import CardHeader from '../../components/Card/CardHeader';
import CardBody from '../../components/Card/CardBody';
import CardFooter from '../../components/Card/CardFooter';
import GridContainer from '../../components/Grid/GridContainer';
import GridItem from '../../components/Grid/GridItem';
import Hidden from "@material-ui/core/Hidden";
import { listarRefacciones } from '../../actions/TecnicoAction';

const useStyles = makeStyles(styles);

function ListaRefacciones(props) {
    const classes = useStyles();

    const [{ sesionUsuario }, dispatch] = useStateValue();

    const [refacciones, setRefacciones] = useState([]);

    const [exis, setExis] = useState(false)

    useEffect(() => {
        let param = {
            Tecnico: sesionUsuario.usuario.uId,
            Existencia: exis ? 0 : 1
        }

        listarRefacciones(param).then(response => {
            if (response.status === 200) {
                setRefacciones(response.data);
            }
        }
        ).catch();
    }, [exis]);

    const ingresarRec = e => {
        setExis(!exis);
    }

    return (
        <div>
            {console.log("refacciones", refacciones)}
            <Hidden only={['xs', 'sm', 'md']} >
                <Toolbar >
                    <div style={{ flexGrow: 1 }}></div>
                    <div>Solo con Existencias</div>
                    <Switch name="existencia" checked={exis} onChange={ingresarRec} />
                    <div>Todos</div>
                </Toolbar>
                <TableContainer component={Paper} style={{ minHeight: '75vh', maxHeight: '75hv' }}>
                    <Table size='small' stickyHeader>
                        <TableHead className={classes["info" + "TableHeader"]}>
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
                            {refacciones.map((ele, key) =>
                                <TableRow className={classes.tableBodyRow} hover key={key} onClick={e => { props.history.push(`/tecnico/refacciones/info/${ele.clave}`); }}>
                                    <TableCell className={classes.tableCell}>
                                        {ele.clave}
                                    </TableCell>
                                    <TableCell className={classes.tableCell}>
                                        {ele.descripcion}
                                    </TableCell>
                                    <TableCell className={classes.tableCell} align="center">
                                        {ele.existencia}
                                    </TableCell>
                                    <TableCell className={classes.tableCell} align="center">
                                        {new Date(ele.actualizacion).toLocaleDateString()} {new Date(ele.actualizacion).toLocaleTimeString()}
                                    </TableCell>
                                </TableRow>)}
                        </TableBody>
                    </Table>
                </TableContainer>
            </Hidden>
            <Hidden only={['lg', 'xl']}>
                <GridContainer>
                    <GridItem >
                        <Card >
                            <CardHeader color="info">
                                Solo con Existencia <Switch name="existencia" checked={exis} onChange={ingresarRec} /> Todos
                            </CardHeader>
                            <CardBody>
                                <List dense={true}>
                                    {refacciones.map((r) =>
                                        <ListItem key={r.clave} onClick={e => { props.history.push(`/tecnico/refacciones/info/${r.clave}`); }}>
                                            <ListItemAvatar><Avatar className={classes.primaryTableHeader}>{r.existencia}</Avatar></ListItemAvatar>
                                            <ListItemText primary={r.clave} secondary={r.descripcion} />
                                        </ListItem>
                                    )}
                                </List>
                            </CardBody>
                        </Card>
                    </GridItem>
                </GridContainer>
            </Hidden>
        </div>
    );
}

export default ListaRefacciones;