import React, { useState, useEffect } from "react";
import { Switch, Route, Redirect } from "react-router-dom";
// @material-ui/core components
import { makeStyles } from "@material-ui/core/styles";
// core components
import Navbar from "./Navbars/Navbar.js";
import Sidebar from "./Sidebar/Sidebar.js";

import routes from "../routes.js";
import routesA from "../routesA.js";
import routesS from '../routesS.js';

import styles from "../assets/jss/material-dashboard-react/layouts/adminStyle.js";

import bgImage from "../assets/img/supplies.jpg";
import logo from "../assets/img/hojitas.ico";
import bgImage1 from "../assets/img/81085.png"
import bgImage2 from "../assets/img/black_mobile.jpg"
import { useStateValue } from "../contexto/store.js";
import { obtenerUsuarioActual } from "../actions/UsuarioAction.js";
import UserProfile from "../views/UserProfile/UserProfile.js";
import SelectPerfil from "../views/UserProfile/SelectPerfil.js";
import ListaUsuarios from "../views/Admin/ListaUsuarios.js";
import VerProfile from "../views/Admin/VerProfile.js";
import ListRoles from "../views/Admin/ListRoles.js";
import AgregarUsuario from "../views/Admin/AgregarUsuario.js";
import ListaReportes from "../views/Tecnico/ListaReportes.js";
import ListaRefacciones from "../views/Tecnico/ListaRefacciones.js";
import ReportesTecnicos from "../views/Supervisor/ReportesTecnicos.js";
import RefaccionesTecnicos from "../views/Supervisor/RefaccionesTecnicos.js";
import Seguimiento from "../views/Tecnico/Seguimiento.js";
import HacerSeguimiento from "../views/Tecnico/HacerSeguimiento.js";
import AgregarRefacciones from "../views/Tecnico/AgregarRefacciones.js";
import RefacionInfo from "../views/Tecnico/RefaccionInfo.js";
import Tablero from "../views/Supervisor/Tablero.js";
import ActivosStatus from "../views/Supervisor/ActivosStatust.js";
import AgregarEvidencias from "../views/Tecnico/AgregarEvidencias.js";
import Prioridad from "../views/Supervisor/Prioridad.js";

const switchRoutes = (
    <Switch>
        <Route exact path='/tecnico/reportes' component={ListaReportes} />
        <Route path='/tecnico/reporte/:id' component={Seguimiento} />
        <Route path='/tecnico/seguimiento/:id' component={HacerSeguimiento} />
        <Route path='/tecnico/evidencia/:id' component={AgregarEvidencias} />
        <Route path='/tecnico/agregar/:id' component={AgregarRefacciones} />
        <Route exact path='/tecnico/refacciones' component={ListaRefacciones} />
        <Route path='/tecnico/refacciones/info/:id' component={RefacionInfo} />
        <Route path='/perfil' component={SelectPerfil} />
        <Redirect from="/" to="/tecnico/reportes" />
    </Switch>
);

const switchRoutesA = (
    <Switch>
        <Route exact path='/admin/usuarios' component={ListaUsuarios} />
        <Route exact path='/admin/profile/:id' component={VerProfile} />
        <Route exact path='/perfilUsr' component={UserProfile} />
        <Route exact path='/admin/roles' component={ListRoles} />
        <Route exact path='/admin/UsuarioNuevo' component={AgregarUsuario} />
        <Redirect from="/" to="/admin/usuarios" />
    </Switch>
);

const switchRoutesS = (
    <Switch>
        <Route exact path='/supervisor/tablero' component={Tablero} />
        <Route exact path='/supervisor/activos' component={ActivosStatus} />
        <Route exact path='/supervisor/reportes' component={ReportesTecnicos} />
        <Route exact path='/supervisor/refacciones' component={RefaccionesTecnicos} />
        <Route exact path='/supervisor/prioridad' component={Prioridad} />
        <Redirect from="/" to='/supervisor/tablero' />
    </Switch>
);

const useStyles = makeStyles(styles);

export default function Principal({ ...rest }) {
    const [{ sesionUsuario, distpatch }] = useStateValue();
    const [iniciaApp, setIniciaApp] = useState(false);
    // styles
    const classes = useStyles();
    // ref to help us initialize PerfectScrollbar on windows devices
    const mainPanel = React.createRef();
    // states and functions
    const [image, setImage] = React.useState(bgImage);
    const [color, setColor] = React.useState("blue");
    const [mobileOpen, setMobileOpen] = React.useState(false);

    const handleDrawerToggle = () => {
        setMobileOpen(!mobileOpen);
    };
    const getRoute = () => {
        return window.location.pathname !== "/";
    };

    useEffect(() => {
        if (!iniciaApp) {
            obtenerUsuarioActual(distpatch).then(response => {
                setIniciaApp(true);

            }).catch(error => {
                setIniciaApp(true);
            });

            //{ console.log("sUMain", sesionUsuario) }
        }
    }, [iniciaApp, mainPanel]);

    return sesionUsuario ? (
        sesionUsuario.autenticado === true ?
            (
                localStorage.getItem("perfil_activo") === JSON.stringify("Tecnico") ?
                    <div className={classes.wrapper}>

                        <Sidebar
                            routes={routes}
                            logoText={"Tecnico"}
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
                                    <div className={classes.container}>
                                        {switchRoutes}
                                    </div>
                                </div>
                            ) : (
                                <div className={classes.map}>
                                    {switchRoutes}
                                </div>
                            )}
                        </div>
                    </div>
                    :
                    localStorage.getItem("perfil_activo") === JSON.stringify("Admin") ?
                        <div className={classes.wrapper}>
                            <Sidebar
                                routes={routesA}
                                logoText={"Admin"}
                                logo={logo}
                                image={bgImage2}
                                handleDrawerToggle={handleDrawerToggle}
                                open={mobileOpen}
                                color={color}
                                {...rest}
                            />

                            <div className={classes.mainPanel} ref={mainPanel}>
                                <Navbar
                                    routes={routesA}
                                    handleDrawerToggle={handleDrawerToggle}
                                    {...rest}
                                />

                                {getRoute() ? (
                                    <div className={classes.content}>
                                        <div className={classes.container}>
                                            {switchRoutesA}
                                        </div>
                                    </div>
                                ) : (
                                    <div className={classes.map}>
                                        {switchRoutesA}
                                    </div>
                                )}
                            </div>
                        </div>
                        : localStorage.getItem("perfil_activo") === JSON.stringify("Supervisor") ?
                            <div className={classes.wrapper}>
                                <Sidebar
                                    routes={routesS}
                                    logoText={"Supervisor"}
                                    logo={logo}
                                    image={bgImage1}
                                    handleDrawerToggle={handleDrawerToggle}
                                    open={mobileOpen}
                                    color={color}
                                    {...rest}
                                />

                                <div className={classes.mainPanel} ref={mainPanel}>
                                    <Navbar
                                        routes={routesS}
                                        handleDrawerToggle={handleDrawerToggle}
                                        {...rest}
                                    />

                                    {getRoute() ? (
                                        <div className={classes.content}>
                                            <div className={classes.container}>
                                                {switchRoutesS}
                                            </div>
                                        </div>
                                    ) : (
                                        <div className={classes.map}>
                                            {switchRoutesS}
                                        </div>
                                    )}
                                </div>
                            </div>
                            : null
            )
            :
            null
    )
        :
        null;
}