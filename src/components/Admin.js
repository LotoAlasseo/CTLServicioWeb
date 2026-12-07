import React, { useState, useEffect } from "react";
import { Switch, Route, Redirect } from "react-router-dom";
// @material-ui/core components
import { makeStyles } from "@material-ui/core/styles";
// core components
import Navbar from "./Navbars/Navbar.js";
import Sidebar from "./Sidebar/Sidebar.js";

import routes from "../routes.js";

import styles from "../assets/jss/material-dashboard-react/layouts/adminStyle.js";

import bgAdmin from "../assets/img/edificios.png";
import logo from "../assets/img/hojitas.ico";
import { useStateValue } from "../contexto/store.js";
import { obtenerUsuarioActual } from "../actions/UsuarioAction.js";

import UserProfile from "../views/UserProfile/UserProfile.js";

const switchRoutes = (
    <Switch>
        <Route exact path='/servicio/perfilUsr' component={UserProfile} />
        <Redirect from="/admin" to="/admin" />
    </Switch>
);

const useStyles = makeStyles(styles);

export default function Admin({ ...rest }) {
    const [{ sesionUsuario, distpatch }] = useStateValue();
    const [iniciaApp, setIniciaApp] = useState(false);
    // styles
    const classes = useStyles();
    // ref to help us initialize PerfectScrollbar on windows devices
    const mainPanel = React.createRef();
    // states and functions
    const [image, setImage] = React.useState(bgAdmin);
    const [color, setColor] = React.useState("blue");
    const [mobileOpen, setMobileOpen] = React.useState(false);

    const handleDrawerToggle = () => {
        setMobileOpen(!mobileOpen);
    };
    const getRoute = () => {
        return window.location.pathname !== "/admin";
    };

    useEffect(() => {
        if (!iniciaApp) {
            obtenerUsuarioActual(distpatch).then(response => {
                setIniciaApp(true);

            }).catch(error => {
                setIniciaApp(true);
            });
        }
    }, [iniciaApp, mainPanel]);

    return sesionUsuario ? (
        sesionUsuario.autenticado === true ?
            (
                <div className={classes.wrapper}>
                    <Sidebar
                        routes={routes}
                        logoText={"CTL Admin"}
                        logo={logo}
                        image={image}
                        handleDrawerToggle={handleDrawerToggle}
                        open={mobileOpen}
                        color={color}
                        {...rest}
                    />

                    <div className={classes.mainPanel} ref={mainPanel}>
                        <Navbar
                            routes={routes}
                            handleDrawerToggle={handleDrawerToggle}
                            {...rest}
                        />

                        {getRoute() ? (
                            <div className={classes.content}>
                                <div className={classes.container}>{switchRoutes}</div>
                            </div>
                        ) : (
                                <div className={classes.map}>{switchRoutes}</div>
                            )}
                    </div>
                </div>
            ) : null) : null;
}