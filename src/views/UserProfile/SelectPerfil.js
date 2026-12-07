import React, { useState, useEffect } from 'react';
import { TextField, Select, MenuItem, InputLabel, FormControl } from "@material-ui/core";
// @material-ui/core
import { makeStyles } from "@material-ui/core/styles";
import styles from "../../assets/jss/material-dashboard-react/layouts/adminStyle.js";
//import styles from "../../assets/jss/material-dashboard-react/views/dashboardStyle.js";
//import styles from "../../assets/jss/material-dashboard-react/components/sidebarStyle.js";
import GridItem from "../../components/Grid/GridItem.js";
import GridContainer from "../../components/Grid/GridContainer.js";
import Button from "../../components/CustomButtons/Button.js";
import Card from "../../components/Card/Card.js";
import CardHeader from "../../components/Card/CardHeader.js";
import CardBody from "../../components/Card/CardBody.js";
import CardFooter from "../../components/Card/CardFooter.js";
import bgImage from "../../assets/img/assessments.png";
import { useStateValue } from '../../contexto/store.js';

import { withRouter } from 'react-router-dom';

const useStyles = makeStyles(styles);

const SelectPerfil = (props) => {
    const mainPanel = React.createRef();

    const classes = useStyles();

    const [{ sesionUsuario }, dispatch] = useStateValue();

    const [usuario, setUsuario] = useState({
        perfil: ''
    });

    const handleChangeTipo = (event) => {
        const { value } = event.target;
        setUsuario((anterior) => ({
            ...anterior,
            perfil: value,
        }));
    };

    const selecionarPerfil = e => {
        e.preventDefault();
        if (usuario.perfil != '') {
            dispatch({
                type: "CAMBIAR_PERFIL",
                sesion: sesionUsuario.usuario,
                autenticado: sesionUsuario.autenticado,
                perfilActivo: usuario.perfil
            })

            try {
                localStorage.setItem('perfil_activo', JSON.stringify(usuario.perfil));
            }
            catch (e) {
                { console.log("e", e) }
            }

            props.history.replace("/");
        } else {
            dispatch({
                type: "OPEN_SNACKBAR",
                openMensaje: {
                    open: true,
                    mensaje: "No has seleccionado el perfil a utilizar",
                    severity: "error"
                }
            })
        }

    };


    return (
        <div className={classes.mainPanel} ref={mainPanel}
            style={{
                backgroundImage: "url(" + bgImage + ")",
                zIndex: "1",
                minHeight: "100vh",
                width: "100%",
                display: "block",
                top: "0",
                left: "0",
                backgroundSize: "cover",
                backgroundPosition: "center center"
            }}>
            <GridContainer
                direction="column"
                justify="center"
                alignItems="center"
                style={{ minHeight: '100vh' }}
            >
                <GridItem xs={12} sm={12} md={6}>
                    <Card >
                        <CardHeader color="info" >
                            <h4 className={classes.cardTitleWhite}>{sesionUsuario.usuario.nombreCompleto}</h4>
                        </CardHeader>
                        <CardBody>
                            <GridContainer 
                                alignItems="center">
                                <GridItem xs={12} sm={12} md={12}>
                                    <FormControl className={classes.formControl} fullWidth>
                                        <InputLabel id="lblPrior" fullWidth>Selecciona el perfil a utilizar:</InputLabel>
                                        <Select id="prior" labelId="lblPrior" value={usuario.perfil} onChange={handleChangeTipo} fullWidth>
                                            {sesionUsuario.usuario.perfiles.map((rep, u) => (
                                                <MenuItem value={rep} key={u}>{rep}</MenuItem>
                                            ))}
                                        </Select>
                                    </FormControl>
                                </GridItem>
                            </GridContainer>
                        </CardBody>
                        <CardFooter>
                            <Button type="submit" color="info" onClick={selecionarPerfil} fullWidth>Seleccionar</Button>
                        </CardFooter>
                    </Card>
                </GridItem>
            </GridContainer>
        </div>
    );
};

export default SelectPerfil;