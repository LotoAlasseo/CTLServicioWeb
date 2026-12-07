import Dashboard from "@material-ui/icons/Dashboard";
import ReportIcon from '@material-ui/icons/Report';
import CategoryIcon from '@material-ui/icons/Category';
import SortIcon from '@material-ui/icons/Sort';
import ReportesTecnicos from "./views/Supervisor/ReportesTecnicos";
import RefaccionesTecnicos from "./views/Supervisor/RefaccionesTecnicos";
import Tablero from "./views/Supervisor/Tablero";
import Announcement from "@material-ui/icons/Announcement"
import ActivosStatus from "./views/Supervisor/ActivosStatust";
import Prioridad from "./views/Supervisor/Prioridad";

const dashboardRoutesS = [
    {
        path: "/tablero",
        name: "Tablero",
        rtlName: "",
        icon: Dashboard,
        component: Tablero,
        layout: "/supervisor",
        visible: 1
    },
    {
        path: "/activos",
        name: "Reportes Activos",
        rtlName: "",
        icon: Announcement,
        component: ActivosStatus,
        layout: "/supervisor",
        visible: 1
    },
    {
        path: "/prioridad",
        name: "Orden de Visita (Prioridad)",
        rtlName: "",
        icon: SortIcon,
        component: Prioridad,
        layout: "/supervisor",
        visible: 1
    },
    {
        path: "/reportes",
        name: "Reportes por Técnico",
        rtlName: "",
        icon: ReportIcon,
        component: ReportesTecnicos,
        layout: "/supervisor",
        visible: 1
    },
    {
        path: "/refacciones",
        name: "Refacciones por Técnico",
        rtlName: "",
        icon: CategoryIcon,
        component: RefaccionesTecnicos,
        layout: "/supervisor",
        visible: 1
    }
];

export default dashboardRoutesS;