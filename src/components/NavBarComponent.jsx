import { useState } from "react";
/* eslint-disable react/prop-types */
import { useNavigate } from "react-router-dom";
import {
  AppBar, Avatar, Badge, Box, Container, IconButton, InputBase,
  Menu, MenuItem, Divider, ListItemIcon, Paper, Typography,
} from "@mui/material";
import {
  AccountCircleOutlined, Inventory2Outlined, Logout, NotificationsOutlined,
  SearchOutlined, Settings, MenuOutlined,
} from "@mui/icons-material";

export default function NavBarComponent({ onMenuToggle }) {
  const navigate = useNavigate();
  const [notificationAnchor, setNotificationAnchor] = useState(null);
  const [profileAnchor, setProfileAnchor] = useState(null);

  return (
    <AppBar className="topbar" position="sticky" elevation={0}>
      <Container maxWidth={false} disableGutters>
        <Box sx={{ height: 72, px: 3, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, minWidth: 220 }}>
            <IconButton className="mobile-menu-button" onClick={onMenuToggle} aria-label="Open navigation">
              <MenuOutlined />
            </IconButton>
            <Box className="brand-mark"><Inventory2Outlined /></Box>
            <Typography sx={{ fontWeight: 800, color: "#172033", fontSize: 17 }}>Super Shop Stock Management</Typography>
          </Box>

          <Paper className="global-search" elevation={0}>
            <SearchOutlined sx={{ color: "#98a2b3", mr: 1 }} />
            <InputBase placeholder="Search food items, invoices, suppliers..." sx={{ flex: 1, fontSize: 14 }} />
            <Box className="search-shortcut">Ctrl K</Box>
          </Paper>

          <Box sx={{ display: "flex", alignItems: "center", minWidth: 220, justifyContent: "flex-end" }}>
            <IconButton onClick={(event) => setNotificationAnchor(event.currentTarget)}>
              <Badge variant="dot" color="error">
                <NotificationsOutlined sx={{ color: "#667085" }} />
              </Badge>
            </IconButton>
            <Menu
              open={Boolean(notificationAnchor)}
              anchorEl={notificationAnchor}
              onClose={() => setNotificationAnchor(null)}
              PaperProps={{ sx: { width: 320, mt: 1 } }}
            >
              <Typography sx={{ px: 2, py: 1.25, fontWeight: 700 }}>Notifications</Typography>
              <Divider />
              <MenuItem>Rice, milk and cooking oil are low in stock</MenuItem>
              <MenuItem>Purchase #PUR-208 is ready to receive</MenuItem>
              <MenuItem>Fresh Foods Ltd payment is due</MenuItem>
            </Menu>

            <IconButton onClick={(event) => setProfileAnchor(event.currentTarget)} sx={{ mx: 1.5 }}>
              <Avatar sx={{ width: 38, height: 38, bgcolor: "#16803c", fontSize: 12 }}>NU</Avatar>
            </IconButton>
            <Box>
              <Typography sx={{ fontSize: 13, fontWeight: 700, color: "#344054", lineHeight: 1.2 }}>Md. Nasir Uddin</Typography>
              <Typography sx={{ fontSize: 11, color: "#98a2b3", mt: 0.25 }}>Administrator</Typography>
            </Box>
            <Menu open={Boolean(profileAnchor)} anchorEl={profileAnchor} onClose={() => setProfileAnchor(null)}>
              <MenuItem onClick={() => setProfileAnchor(null)}>
                <ListItemIcon><AccountCircleOutlined fontSize="small" /></ListItemIcon>Profile
              </MenuItem>
              <MenuItem onClick={() => navigate("/settings")}>
                <ListItemIcon><Settings fontSize="small" /></ListItemIcon>Settings
              </MenuItem>
              <Divider />
              <MenuItem onClick={() => {
                sessionStorage.removeItem("stock-auth");
                sessionStorage.removeItem("stock-user");
                navigate("/login", { replace: true });
              }}>
                <ListItemIcon><Logout fontSize="small" /></ListItemIcon>Logout
              </MenuItem>
            </Menu>
          </Box>
        </Box>
      </Container>
    </AppBar>
  );
}
