import React from "react";
import NavBarComponent from "./NavBarComponent";
import { Box, Grid } from "@mui/material";
import SideBarComponent from "./SideBarComponent";
import { Outlet } from "react-router-dom";

export default function RootComponent() {
  return (
    <Box className="app-shell">
      <NavBarComponent />
      <Box className="app-body">
        <SideBarComponent />
        <Box component="main" className="app-content">
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
}
