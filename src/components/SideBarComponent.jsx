import React, { useState } from "react";
import "../../public/styles/links.css";
import {
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  ListItemButton,
  IconButton,
  Box,
  Snackbar,
  Alert,
  Button,
} from "@mui/material";
import {
  DashboardOutlined, CategoryOutlined, BrandingWatermarkOutlined,
  StraightenOutlined, Inventory2Outlined, LocalShippingOutlined,
  PeopleAltOutlined, ShoppingCartOutlined, PointOfSaleOutlined,
  WarehouseOutlined, PaymentsOutlined, AssessmentOutlined,
  ManageAccountsOutlined, SettingsOutlined,
} from "@mui/icons-material";
import { useLocation, useNavigate } from "react-router-dom";

export default function SideBarComponent() {
  const navigate = useNavigate();
  const navigateTo = (to) => {
    navigate(to);
  };
  const location = useLocation();
  const currentPage = location.pathname;
  console.log(currentPage);
  // const styles = theme => ({
  //     listItemText:{
  //         fontSize:'0.7em',//Insert your required size
  //     }
  //     });
  const sideBarComponent = [
    ["Dashboard", "/dashboard", <DashboardOutlined />],
    ["Categories", "/categories", <CategoryOutlined />],
    ["Brands", "/brands", <BrandingWatermarkOutlined />],
    ["Units", "/units", <StraightenOutlined />],
    ["Products", "/products", <Inventory2Outlined />],
    ["Suppliers", "/suppliers", <LocalShippingOutlined />],
    ["Customers", "/customers", <PeopleAltOutlined />],
    ["Purchases", "/purchases", <ShoppingCartOutlined />],
    ["Sales", "/sales", <PointOfSaleOutlined />],
    ["Stock", "/stock", <WarehouseOutlined />],
    ["Payments", "/payments", <PaymentsOutlined />],
    ["Reports", "/reports", <AssessmentOutlined />],
    ["Users", "/users", <ManageAccountsOutlined />],
    ["Settings", "/settings", <SettingsOutlined />],
  ];
  const [selected, setSelected] = useState(0);
  const handlSelectedComponent = (event, index) => {
    setSelected(index);
  };
  return (
    <>
      <Box component="aside" className="sidebar">
        <List sx={{ px: 1.5, py: 1 }}>
          {sideBarComponent.map(([title, path, icon], index) => (
            <ListItem disablePadding key={path} sx={{ mb: 0.25 }}>
              <ListItemButton
                onClick={() => navigateTo(path)}
                selected={currentPage === path}
                className="sidebar-link"
              >
                <ListItemIcon sx={{ minWidth: 42, color: "inherit" }}>{icon}</ListItemIcon>
                <ListItemText
                  primary={title}
                  primaryTypographyProps={{ fontSize: 14, fontWeight: 600 }}
                />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Box>
      {/* <Snackbar open={open} autoHideDuration={6000} onClose={handleClose}>
        <Alert onClose={handleClose} severity="success" sx={{ width: '100%' }}>
          This is a success message!
        </Alert>
      </Snackbar> */}
    </>
  );
  //   const [open, setOpen] = React.useState(false);

  //   const handleClick = () => {
  //     setOpen(true);
  //   };

  //   const handleClose = (event, reason) => {
  //     if (reason === 'clickaway') {
  //       return;
  //     }

  //     setOpen(false);
  //   };
}
