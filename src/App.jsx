import Inter from "../public/static/fonts/Inter.ttf";
import { ThemeProvider, CssBaseline, createTheme } from "@mui/material";
import RootComponent from "./components/RootComponent";
import {
  Route,
  createBrowserRouter,
  createRoutesFromElements,
  RouterProvider,
  Navigate,
} from "react-router-dom";
import "../app.css";
import Dashboard from "./pages/Dashboard";
import ModulePage from "./pages/ModulePage";
import Login from "./pages/Login";

function App() {
  const theme = createTheme({
    spacing: 4,
    palette: {
      mode: "light",
      primary: { main: "#16803c" },
      background: { default: "#f6f7fb", paper: "#ffffff" },
      text: { primary: "#172033", secondary: "#697386" },
    },
    typography: {
      fontFamily: "Inter",
      h4: { fontWeight: 700 },
      h5: { fontWeight: 700 },
      h6: { fontWeight: 700 },
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: `
          @font-face {
            font-family: 'Inter';
            font-style: normal;
            font-display: swap;
            font-weight: 400;
            src: local('Raleway'), local('Raleway-Regular'), url(${Inter}) format('woff2');
            unicodeRange: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2074, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF;
          }
        `,
      },
      MuiButton: {
        styleOverrides: {
          root: { textTransform: "none", borderRadius: 8, fontWeight: 600 },
        },
      },
      MuiPaper: {
        styleOverrides: { root: { backgroundImage: "none" } },
      },
    },
  });
  const router = createBrowserRouter(
    createRoutesFromElements(
      <>
        <Route path="/login" element={<Login />} />
        <Route
          path="/"
          element={
            sessionStorage.getItem("stock-auth") === "true"
              ? <RootComponent />
              : <Navigate to="/login" replace />
          }
        >
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/categories" element={<ModulePage module="categories" />} />
          <Route path="/brands" element={<ModulePage module="brands" />} />
          <Route path="/units" element={<ModulePage module="units" />} />
          <Route path="/products" element={<ModulePage module="products" />} />
          <Route path="/suppliers" element={<ModulePage module="suppliers" />} />
          <Route path="/customers" element={<ModulePage module="customers" />} />
          <Route path="/purchases" element={<ModulePage module="purchases" />} />
          <Route path="/sales" element={<ModulePage module="sales" />} />
          <Route path="/stock" element={<ModulePage module="stock" />} />
          <Route path="/payments" element={<ModulePage module="payments" />} />
          <Route path="/reports" element={<ModulePage module="reports" />} />
          <Route path="/users" element={<ModulePage module="users" />} />
          <Route path="/settings" element={<ModulePage module="settings" />} />
        </Route>
      </>
    )
  );

  return (
    <ThemeProvider theme={theme}>
      <RouterProvider router={router} />
      <CssBaseline />
    </ThemeProvider>
  );
}

export default App;
