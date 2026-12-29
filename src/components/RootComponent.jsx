/* eslint-disable react/prop-types */
import { useState } from "react";
import NavBarComponent from "./NavBarComponent";
import { Box } from "@mui/material";
import SideBarComponent from "./SideBarComponent";
import { Outlet } from "react-router-dom";

export default function RootComponent() {
  const [mobileNavigationOpen, setMobileNavigationOpen] = useState(false);

  return (
    <Box className="app-shell">
      <NavBarComponent onMenuToggle={() => setMobileNavigationOpen(true)} />
      <Box className="app-body">
        <SideBarComponent
          mobileOpen={mobileNavigationOpen}
          onMobileClose={() => setMobileNavigationOpen(false)}
        />
        <Box component="main" className="app-content">
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
}
