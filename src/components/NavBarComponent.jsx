import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  AppBar, Avatar, Badge, Box, Container, IconButton, InputBase,
  Menu, MenuItem, Divider, ListItemIcon, Paper, Typography,
} from "@mui/material";
import {
  AccountCircleOutlined, Inventory2Outlined, Logout, NotificationsOutlined,
  SearchOutlined, Settings,
} from "@mui/icons-material";

export default function NavBarComponent() {
  const navigate = useNavigate();
  const [notificationAnchor, setNotificationAnchor] = useState(null);
  const [profileAnchor, setProfileAnchor] = useState(null);

  return (
    <AppBar className="topbar" position="sticky" elevation={0}>
      <Container maxWidth={false} disableGutters>
        <Box sx={{ height: 72, px: 3, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, minWidth: 220 }}>
            <Box className="brand-mark"><Inventory2Outlined /></Box>
            <Typography sx={{ fontWeight: 800, color: "#172033", fontSize: 20 }}>StockHub</Typography>
          </Box>

          <Paper className="global-search" elevation={0}>
            <SearchOutlined sx={{ color: "#98a2b3", mr: 1 }} />
            <InputBase placeholder="Search products, invoices, customers..." sx={{ flex: 1, fontSize: 14 }} />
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
              <MenuItem>5 products are running low on stock</MenuItem>
              <MenuItem>Purchase #PUR-208 is ready to receive</MenuItem>
              <MenuItem>Sarah Miller has an outstanding payment</MenuItem>
            </Menu>

            <IconButton onClick={(event) => setProfileAnchor(event.currentTarget)} sx={{ mx: 1.5 }}>
              <Avatar sx={{ width: 38, height: 38, bgcolor: "#4f46e5", fontSize: 14 }}>AM</Avatar>
            </IconButton>
            <Box>
              <Typography sx={{ fontSize: 13, fontWeight: 700, color: "#344054", lineHeight: 1.2 }}>Alex Morgan</Typography>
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
              <MenuItem onClick={() => navigate("/login")}>
                <ListItemIcon><Logout fontSize="small" /></ListItemIcon>Logout
              </MenuItem>
            </Menu>
          </Box>
        </Box>
      </Container>
    </AppBar>
  );
}
