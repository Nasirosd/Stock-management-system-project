import {
  Box, Card, CardContent, Grid, Typography, Button,
  Table, TableBody, TableCell, TableHead, TableRow, Chip,
} from "@mui/material";
import {
  Inventory2Outlined, ShoppingCartOutlined, PointOfSaleOutlined,
  WarningAmberOutlined, TrendingUpOutlined, PeopleAltOutlined,
  LocalShippingOutlined,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

const metrics = [
  { label: "Food Items", value: "1,284", change: "+12.5%", icon: <Inventory2Outlined />, color: "#16803c", bg: "#ecfdf3" },
  { label: "Today's Sales", value: "৳8,420", change: "+8.2%", icon: <PointOfSaleOutlined />, color: "#059669", bg: "#ecfdf5" },
  { label: "Today's Purchases", value: "৳4,180", change: "+4.6%", icon: <ShoppingCartOutlined />, color: "#2563eb", bg: "#eff6ff" },
  { label: "Low Stock Items", value: "24", change: "-3.1%", icon: <WarningAmberOutlined />, color: "#ea580c", bg: "#fff7ed" },
];

const recentSales = [
  ["INV-2024-1048", "Rahim Store", "12 Dec 2024", "৳1,240", "Paid"],
  ["INV-2024-1047", "Karim Traders", "12 Dec 2024", "৳856", "Paid"],
  ["INV-2024-1046", "Green Market", "11 Dec 2024", "৳2,145", "Partial"],
  ["INV-2024-1045", "City Grocery", "11 Dec 2024", "৳620", "Due"],
];

export default function Dashboard() {
  const navigate = useNavigate();
  const quickActions = [
    { label: "Add Food Item", icon: <Inventory2Outlined />, path: "/products", color: "#16803c", bg: "#ecfdf3" },
    { label: "New Purchase", icon: <LocalShippingOutlined />, path: "/purchases", color: "#2563eb", bg: "#eff6ff" },
    { label: "New Sale", icon: <PointOfSaleOutlined />, path: "/sales", color: "#059669", bg: "#ecfdf5" },
    { label: "Add Customer", icon: <PeopleAltOutlined />, path: "/customers", color: "#9333ea", bg: "#faf5ff" },
  ];

  return (
    <Box>
      <Box className="home-hero">
        <Box>
          <Typography variant="h5" sx={{ color: "#172033" }}>Good morning, Md. Nasir Uddin</Typography>
          <Typography sx={{ mt: 0.75, color: "#667085" }}>
            Here&apos;s what&apos;s happening in your super shop today.
          </Typography>
          <Box sx={{ display: "flex", gap: 1, mt: 2.5 }}>
            <Button variant="contained" startIcon={<PointOfSaleOutlined />} onClick={() => navigate("/sales")}>
              Create Sale
            </Button>
            <Button variant="outlined" startIcon={<Inventory2Outlined />} onClick={() => navigate("/stock")} sx={{ bgcolor: "white" }}>
              Check Stock
            </Button>
          </Box>
        </Box>
        <Box className="hero-summary">
          <Typography variant="body2" sx={{ color: "#667085" }}>Total Inventory Value</Typography>
          <Typography variant="h4" sx={{ mt: 0.5, color: "#172033" }}>৳284,620</Typography>
          <Chip label="+6.8% this month" size="small" sx={{ mt: 1.5, bgcolor: "#ecfdf5", color: "#047857" }} />
        </Box>
      </Box>

      <Box className="quick-actions">
        {quickActions.map((action) => (
          <Card
            elevation={0}
            className="quick-action-card"
            key={action.label}
            onClick={() => navigate(action.path)}
          >
            <CardContent sx={{ p: "16px !important", display: "flex", alignItems: "center", gap: 1.5 }}>
              <Box className="quick-action-icon" sx={{ color: action.color, bgcolor: action.bg }}>
                {action.icon}
              </Box>
              <Typography sx={{ fontSize: 14, fontWeight: 700 }}>{action.label}</Typography>
            </CardContent>
          </Card>
        ))}
      </Box>

      <Grid container spacing={3}>
        {metrics.map((item) => (
          <Grid item xs={12} sm={6} lg={3} key={item.label}>
            <Card className="metric-card" elevation={0}>
              <CardContent sx={{ p: 3 }}>
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <Box className="metric-icon" sx={{ color: item.color, bgcolor: item.bg }}>{item.icon}</Box>
                  <Chip
                    icon={<TrendingUpOutlined />}
                    label={item.change}
                    size="small"
                    sx={{ bgcolor: item.bg, color: item.color, "& .MuiChip-icon": { color: "inherit", fontSize: 16 } }}
                  />
                </Box>
                <Typography variant="h4" sx={{ mt: 2, mb: 0.5 }}>{item.value}</Typography>
                <Typography color="text.secondary" sx={{ fontSize: 14 }}>{item.label}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={3} sx={{ mt: 0.5 }}>
        <Grid item xs={12} lg={8}>
          <Card elevation={0} className="panel-card">
            <CardContent sx={{ p: 3 }}>
              <Box className="panel-heading">
                <Box>
                  <Typography variant="h6">Sales Overview</Typography>
                  <Typography color="text.secondary" variant="body2">Revenue for the last 7 days</Typography>
                </Box>
                <Button size="small" variant="outlined">This week</Button>
              </Box>
              <Box className="bar-chart" aria-label="Weekly sales chart">
                {[42, 68, 54, 82, 64, 92, 78].map((height, index) => (
                  <Box className="bar-column" key={index}>
                    <Box className="bar-track">
                      <Box className="bar-fill" sx={{ height: `${height}%` }} />
                    </Box>
                    <Typography variant="caption" color="text.secondary">
                      {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][index]}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} lg={4}>
          <Card elevation={0} className="panel-card">
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6">Low Stock Alerts</Typography>
              <Typography color="text.secondary" variant="body2" sx={{ mb: 2 }}>Products that need restocking</Typography>
              {[
                ["Rice", "MS-204", 5],
                ["Cooking Oil", "CB-118", 8],
                ["Milk", "CH-442", 3],
              ].map(([name, code, stock]) => (
                <Box className="stock-row" key={code}>
                  <Box className="product-avatar">{name[0]}</Box>
                  <Box sx={{ flex: 1 }}>
                    <Typography sx={{ fontSize: 14, fontWeight: 700 }}>{name}</Typography>
                    <Typography variant="caption" color="text.secondary">{code}</Typography>
                  </Box>
                  <Chip label={`${stock} left`} size="small" color="warning" />
                </Box>
              ))}
              <Button fullWidth variant="outlined" sx={{ mt: 2 }} onClick={() => navigate("/stock")}>
                View Stock
              </Button>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Card elevation={0} className="panel-card" sx={{ mt: 3 }}>
        <CardContent sx={{ p: 0 }}>
          <Box className="panel-heading" sx={{ p: 3, pb: 2 }}>
            <Typography variant="h6">Recent Sales</Typography>
            <Button size="small" onClick={() => navigate("/sales")}>View all</Button>
          </Box>
          <Table>
            <TableHead>
              <TableRow>
                {["Invoice", "Customer", "Date", "Amount", "Status"].map((h) => (
                  <TableCell key={h}>{h}</TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {recentSales.map((row) => (
                <TableRow key={row[0]}>
                  {row.map((cell, index) => (
                    <TableCell key={cell}>
                      {index === 4 ? (
                        <Chip label={cell} size="small" color={cell === "Paid" ? "success" : cell === "Partial" ? "warning" : "error"} variant="outlined" />
                      ) : (
                        <Typography sx={{ fontWeight: index === 0 ? 700 : 400, fontSize: 14 }}>{cell}</Typography>
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </Box>
  );
}
