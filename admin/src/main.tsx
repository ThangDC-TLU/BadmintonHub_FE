import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { ThemeProvider, CssBaseline } from "@mui/material";
import theme from "@styles/theme"; // bạn tạo sẵn theme.ts đơn giản

import AppLayout from "@app/layout";
import DashboardPage from "@app/page";
import CustomersPage from "@app/dashboard/customers/page";
import CompaniesPage from "@app/dashboard/companies/page";
import AccountPage from "@app/dashboard/account/page";
import ProductPage from "@app/dashboard/products/page";

// import SettingsPage from "@app/dashboard/settings/page";
// import LoginPage from "@app/auth/login/page";
// import RegisterPage from "@app/auth/register/page";
import NotFoundPage from "@app/not-found";

const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: "dashboard/customers", element: <CustomersPage /> },
      { path: "dashboard/companies", element: <CompaniesPage /> },
      { path: "dashboard/account", element: <AccountPage /> },
      { path: "dashboard/product", element: <ProductPage /> },
      // { path: "dashboard/settings", element: <SettingsPage /> },
    ],
  },
  // { path: "/auth/login", element: <LoginPage /> },
  // { path: "/auth/register", element: <RegisterPage /> },
  { path: "*", element: <NotFoundPage /> },
]);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <RouterProvider router={router} />
    </ThemeProvider>
  </React.StrictMode>
);
