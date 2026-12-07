import React from "react";
import classNames from "classnames";
// @material-ui/core components
import { makeStyles } from "@material-ui/core/styles";
import MenuItem from "@material-ui/core/MenuItem";
import MenuList from "@material-ui/core/MenuList";
import Grow from "@material-ui/core/Grow";
import Paper from "@material-ui/core/Paper";
import ClickAwayListener from "@material-ui/core/ClickAwayListener";
import Hidden from "@material-ui/core/Hidden";
import Poppers from "@material-ui/core/Popper";
import Divider from "@material-ui/core/Divider";
// @material-ui/icons
import Person from "@material-ui/icons/Person";
import Notifications from "@material-ui/icons/Notifications";
//import Dashboard from "@material-ui/icons/Dashboard";
import Search from "@material-ui/icons/Search";
// core components
//import CustomInput from "../CustomInput/CustomInput.js";
import Button from "../CustomButtons/Button.js";

import styles from "../../assets/jss/material-dashboard-react/components/headerLinksStyle.js";
import { useStateValue } from "../../contexto/store.js";
import { Redirect, withRouter } from "react-router-dom";
import { TextField } from "@material-ui/core";

import ControlTyping from '../../components/Tool/ControlTyping';
import { ChevronLeft, ChevronRight } from "@material-ui/icons";

const useStyles = makeStyles(styles);

function AdminNavbarLinks(props) {
    const classes = useStyles();
    const [{ sesionUsuario }, dispatch] = useStateValue();

    const [openNotification, setOpenNotification] = React.useState(null);
    const [openProfile, setOpenProfile] = React.useState(null);

    const [busqueda, setBusqueda] = useStateValue({
        cadena: ""
    });

    const typingBuscador = ControlTyping(busqueda.cadena, 900);

    const handleClickNotification = event => {
        if (openNotification && openNotification.contains(event.target)) {
            setOpenNotification(null);
        } else {
            setOpenNotification(event.currentTarget);
        }
    };

    const handleCloseNotification = () => {
        setOpenNotification(null);
    };

    const handleClickProfile = event => {
        if (openProfile && openProfile.contains(event.target)) {
            setOpenProfile(null);
        } else {
            setOpenProfile(event.currentTarget);
        }
    };

    const handleCloseProfile = () => {
        setOpenProfile(null);
    };

    const handleClosePerfil = () => {
        setOpenProfile(null);

        props.history.push('/perfilUsr')
    }

    const handleCloseSession = () => {
        setOpenProfile(null);

        localStorage.removeItem("token_seguridad");
        localStorage.removeItem("perfil_activo");

        dispatch({
            type: "SALIR_SESION",
            nuevoUsuario: null,
            autenticado: false
        })

        props.history.push('/login');
    };

    const handleContactos = () => {
        setOpenProfile(null);
        props.history.push('/contactos');
    }

    const handleCambios = () => {
        setOpenProfile(null);
        props.history.push('/cambios');
    }

    const cambiarCadena = (e) => {
        const { name, value } = e.target;
        setBusqueda((anterior) => ({
            ...anterior,
            [name]: value,
        }))
        props.history.push("/servicio/buscar/" + value);
    }

    const cambiarCadenaLect = (e) => {
        const { name, value } = e.target;
        setBusqueda((anterior) => ({
            ...anterior,
            [name]: value,
        }))
        props.history.push("/lecturas/buscar/" + value);
    }

    const enviarBusqueda = (e) => {
        setOpenProfile(null);
       
        if (typingBuscador) {
            let tituloVariant = typingBuscador;
            props.history.push('/servicio/buscar/' + tituloVariant);
        }

    }

    const enviarBusquedaLect = (e) => {
        setOpenProfile(null);

        if (typingBuscador) {
            let tituloVariant = typingBuscador;
            props.history.push('/lecturas/buscar/' + tituloVariant);
        }

    }

    const handMenuItemClick = (event, key) => {
        setOpenProfile(null);
        { console.log("lll", key) }
        localStorage.setItem('perfil_activo', JSON.stringify(key));

        props.history.replace("/login");

        dispatch({
            type: "OPEN_SNACKBAR",
            openMensaje: {
                open: true,
                mensaje: "Se ha cambiado al perfil " + localStorage.getItem('perfil_activo'),
                severity: "info"
            }
        });

        dispatch({
            type: "CAMBIAR_PERFIL",
            sesion: sesionUsuario.usuario,
            autenticado: sesionUsuario.autenticado,
            perfilActivo: key
        })
    }

    return (
        <div>
            <div className={classes.searchWrapper}>
                {localStorage.getItem("perfil_activo") === JSON.stringify("Servicio") ?
                    <div className={classes.searchWrapper}>
                        <TextField
                            className={classes.margin + " " + classes.search}
                            name="cadena"
                            value={busqueda.cadena} onChange={cambiarCadena}
                            placeholder="Buscar"
                            inputProps={{
                                "aria-label": "Buscar"
                            }}

                        />
                        <Button color="white" aria-label="edit" justIcon round onClick={enviarBusqueda}>
                            <Search />
                        </Button>
                    </div>

                    : null}
                {localStorage.getItem("perfil_activo") === JSON.stringify("Lecturas") ?
                    <div className={classes.searchWrapper}>
                        <TextField
                            className={classes.margin + " " + classes.search}
                            name="cadena"
                            value={busqueda.cadena} onChange={cambiarCadenaLect}
                            placeholder="Buscar"
                            inputProps={{
                                "aria-label": "Buscar"
                            }}

                        />
                        <Button color="white" aria-label="edit" justIcon round onClick={enviarBusquedaLect}>
                            <Search />
                        </Button>
                    </div>

                    : null}
            </div>

            <div className={classes.manager}>
                <Button
                    color={window.innerWidth > 959 ? "transparent" : "white"}
                    justIcon={window.innerWidth > 959}
                    simple={!(window.innerWidth > 959)}
                    aria-owns={openProfile ? "profile-menu-list-grow" : null}
                    aria-haspopup="true"
                    onClick={handleClickProfile}
                    className={classes.buttonLink}
                >
                    <Person className={classes.icons} />
                    <Hidden mdUp implementation="css">
                        <p className={classes.linkText}>Mi Perfil</p>
                    </Hidden>
                </Button>
                <Poppers
                    open={Boolean(openProfile)}
                    anchorEl={openProfile}
                    transition
                    disablePortal
                    className={
                        classNames({ [classes.popperClose]: !openProfile }) +
                        " " +
                        classes.popperNav
                    }
                >
                    {({ TransitionProps, placement }) => (
                        <Grow
                            {...TransitionProps}
                            id="profile-menu-list-grow"
                            style={{
                                transformOrigin:
                                    placement === "bottom" ? "center top" : "center bottom"
                            }}
                        >
                            <Paper>
                                <ClickAwayListener onClickAway={handleCloseProfile}>
                                    <MenuList role="menu">
                                        <MenuItem
                                            onClick={handleClosePerfil}
                                            className={classes.dropdownItem}
                                        >
                                           <p className={classes.linkText}>
                                                {sesionUsuario ? sesionUsuario.usuario.nombreCompleto : "Mi Perfil"}     
                                           </p>
                                        </MenuItem>
                                        <Divider />
                                        {sesionUsuario.usuario.perfiles ? sesionUsuario.usuario.perfiles.map((menu, key) => 
                                            <MenuItem
                                                className={classes.dropdownItem}
                                                key={menu}
                                                onClick={(event) => handMenuItemClick(event, menu)}
                                            >
                                                {JSON.stringify(menu) === localStorage.getItem("perfil_activo") ? <ChevronLeft  /> : null}
                                                {menu}
                                                {JSON.stringify(menu) === localStorage.getItem("perfil_activo") ? <ChevronRight /> : null}
                                            </MenuItem>
                                        ) : null}
                                        <Divider />
                                        <MenuItem
                                            onClick={handleCloseSession}
                                            className={classes.dropdownItem}
                                        >
                                            Cerrar Sesi&oacute;n
                                        </MenuItem>
                                    </MenuList>
                                </ClickAwayListener>
                            </Paper>
                        </Grow>
                    )}
                </Poppers>
            </div>
        </div>
    );
}

export default withRouter(AdminNavbarLinks);