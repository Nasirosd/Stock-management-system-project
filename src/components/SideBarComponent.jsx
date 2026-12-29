/* eslint-disable react/prop-types, react/jsx-key */
import "../../public/styles/links.css";
import {
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  ListItemButton,
  Box,
  Drawer,
  useMediaQuery,
} from "@mui/material";
import {
  DashboardOutlined, CategoryOutlined, BrandingWatermarkOutlined,
  StraightenOutlined, Inventory2Outlined, LocalShippingOutlined,
  PeopleAltOutlined, ShoppingCartOutlined, PointOfSaleOutlined,
  WarehouseOutlined, PaymentsOutlined, AssessmentOutlined,
  ManageAccountsOutlined, SettingsOutlined,
} from "@mui/icons-material";
import { useLocation, useNavigate } from "react-router-dom";

export default function SideBarComponent({ mobileOpen, onMobileClose }) {
  const navigate = useNavigate();
  const isMobile = useMediaQuery("(max-width:900px)");
  const navigateTo = (to) => {
    navigate(to);
    if (isMobile) onMobileClose();
  };
  const location = useLocation();
  const currentPage = location.pathname;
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
  const navigation = (
    <List sx={{ px: 1.5, py: 1 }}>
      {sideBarComponent.map(([title, path, icon]) => (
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
  );

  return isMobile ? (
    <Drawer
      open={mobileOpen}
      onClose={onMobileClose}
      ModalProps={{ keepMounted: true }}
      PaperProps={{ sx: { width: 232, pt: 1 } }}
    >
      {navigation}
    </Drawer>
  ) : (
    <Box component="aside" className="sidebar">
      {navigation}
    </Box>
  );
}
