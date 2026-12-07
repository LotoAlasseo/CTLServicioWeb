import ReportIcon from '@material-ui/icons/Report';
import CategoryIcon from '@material-ui/icons/Category';
// core components/views for Admin layout
import ListaReportes from "./views/Tecnico/ListaReportes";
import ListaRefacciones from './views/Tecnico/ListaRefacciones';
import Seguimiento from './views/Tecnico/Seguimiento';
import HacerSeguimiento from './views/Tecnico/HacerSeguimiento';
import RefacionInfo from './views/Tecnico/RefaccionInfo';
import AgregarEvidencias from './views/Tecnico/AgregarEvidencias';

const dashboardRoutes = [
    {
        path: "/reportes",
        name: "Reportes",
        rtlName: "لوحة القيادة",
        icon: ReportIcon,
        component: ListaReportes,
        layout: "/tecnico",
        visible: 1
    },
    {
        path: "/reporte",
        name: "Reporte",
        rtlName: "لوحة القيادة",
        icon: ReportIcon,
        component: Seguimiento,
        layout: "/tecnico",
        visible: 0
    },
    {
        path: "/agregar",
        name: "Refacciones Instaladas",
        rtlName: "لوحة القيادة",
        icon: ReportIcon,
        component: HacerSeguimiento,
        layout: "/tecnico",
        visible: 0
    },
    {
        path: "/seguimiento",
        name: "Seguimiento",
        rtlName: "لوحة القيادة",
        icon: ReportIcon,
        component: HacerSeguimiento,
        layout: "/tecnico",
        visible: 0
    },
    {
        path: "/evidencia",
        name: "Adjuntar Evidencia",
        rtlName: "لوحة القيادة",
        icon: ReportIcon,
        component: AgregarEvidencias,
        layout: "/tecnico",
        visible: 0
    },
    {
        path: "/refacciones",
        name: "Refacciones",
        rtlName: "لوحة الق",
        icon: CategoryIcon,
        componet: ListaRefacciones,
        layout: "/tecnico",
        visible: 1
    },
    {
        path: "/refacciones/info/",
        name: "Información Refacciones",
        rtlName: "لوحة الق",
        icon: CategoryIcon,
        componet: RefacionInfo,
        layout: "/tecnico",
        visible: 0
    }
];

export default dashboardRoutes;