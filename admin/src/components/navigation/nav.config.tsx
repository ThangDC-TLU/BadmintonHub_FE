import DashboardIcon from "@mui/icons-material/BarChart";
import PeopleIcon from "@mui/icons-material/People";
import BusinessIcon from "@mui/icons-material/Business";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import SettingsIcon from "@mui/icons-material/Settings";
import LoginIcon from "@mui/icons-material/Login";
import AppRegistrationIcon from "@mui/icons-material/AppRegistration";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import { Inventory} from "@mui/icons-material";

export type NavItem = { label: string; to: string; icon: React.ReactNode };
export type NavSection = { subheader?: string; items: NavItem[] };

const navConfig: NavSection[] = [
  {
    items: [
      { label: "Overview",  to: "/",                       icon: <DashboardIcon /> },
      { label: "Products", to: "/dashboard/products",      icon: <Inventory/> },
      { label: "Customers", to: "/dashboard/customers",    icon: <PeopleIcon /> },
      { label: "Companies", to: "/dashboard/companies",    icon: <BusinessIcon /> },
      { label: "Account",   to: "/dashboard/account",      icon: <AccountCircleIcon /> },
      { label: "Settings",  to: "/dashboard/settings",     icon: <SettingsIcon /> },
      { label: "Login",     to: "/auth/login",             icon: <LoginIcon /> },
      { label: "Register",  to: "/auth/register",          icon: <AppRegistrationIcon /> },
      { label: "Error",     to: "/not-exist",              icon: <ErrorOutlineIcon /> },
    ],
  },
];

export default navConfig;
