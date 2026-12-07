import Dashboard from "@material-ui/icons/Dashboard";
import Person from "@material-ui/icons/Person";

// core components/views for Admin layout
import UserProfile from "./views/UserProfile/UserProfile.js";
import { People, PersonAdd, Policy } from "@material-ui/icons";
import ListaUsuarios from "./views/Admin/ListaUsuarios";
import VerProfile from "./views/Admin/VerProfile.js";
import ListRoles from "./views/Admin/ListRoles.js";
import AgregarUsuario from "./views/Admin/AgregarUsuario.js";
const dashboardRoutesA = [
    {
        path: "/dashboard",
        name: "Tablero",
        rtlName: "لوحة القيادة",
        icon: Dashboard,
        component: null,
        layout: "/admin",
        visible: 1
    },
    {
        path: "/perfilUsr",
        name: "Usuario",
        rtlName: "لوحة القيادة",
        icon: Person,
        component: UserProfile,
        layout: "/",
        visible: 0
    },
    {
        path: "/usuarios",
        name: "Lista de Usuarios",
        rtlName: "لوحة القيادة",
        icon: People,
        componet: ListaUsuarios,
        layout: "/admin",
        visible: 1
    },
    {
        path: "/profile",
        name: "Perfil de Usuario",
        rtlName: "لوحة القيادة",
        icon: People,
        component: VerProfile,
        layout: "/admin",
        visible: 0
    },
    {
        path: "/UsuarioNuevo",
        name: "Nuevo Usuario",
        rtlName: "لوحة القيادة",
        icon: PersonAdd,
        component: AgregarUsuario,
        layout: "/admin",
        visible: 1
    },
    {
        path: "/roles",
        name: "Lista de Roles",
        rtlName: "لوحة القيادة",
        icon: Policy,
        componet: ListRoles,
        layout: "/admin",
        visible: 1
    }
];

export default dashboardRoutesA;