import {
  Box, Card, CardContent, Grid, Typography, Button,
  Table, TableBody, TableCell, TableHead, TableRow, Chip,
} from "@mui/material";
import {
  Inventory2Outlined, ShoppingCartOutlined, PointOfSaleOutlined,
  WarningAmberOutlined, TrendingUpOutlined, AddOutlined,
} from "@mui/icons-material";

const metrics = [
  { label: "Total Products", value: "1,284", change: "+12.5%", icon: <Inventory2Outlined />, color: "#4f46e5", bg: "#eeefff" },
  { label: "Today's Sales", value: "$8,420", change: "+8.2%", icon: <PointOfSaleOutlined />, color: "#059669", bg: "#ecfdf5" },
  { label: "Today's Purchases", value: "$4,180", change: "+4.6%", icon: <ShoppingCartOutlined />, color: "#2563eb", bg: "#eff6ff" },
  { label: "Low Stock Items", value: "24", change: "-3.1%", icon: <WarningAmberOutlined />, color: "#ea580c", bg: "#fff7ed" },
];

const recentSales = [
  ["INV-2024-1048", "James Wilson", "12 Dec 2024", "$1,240.00", "Paid"],
  ["INV-2024-1047", "Sarah Miller", "12 Dec 2024", "$856.50", "Paid"],
  ["INV-2024-1046", "Michael Brown", "11 Dec 2024", "$2,145.00", "Partial"],
  ["INV-2024-1045", "Emma Davis", "11 Dec 2024", "$620.00", "Due"],
];

export default function Dashboard() {
  return (
    <Box>
      <Box className="page-heading">
        <Box>
          <Typography variant="h5">Dashboard</Typography>
          <Typography color="text.secondary" sx={{ mt: 0.5 }}>
            Welcome back, here's your inventory overview.
          </Typography>
        </Box>
        <Button variant="contained" startIcon={<AddOutlined />} onClick={() => { window.location.href = "/sales"; }}>
          New Sale
        </Button>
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
                ["Wireless Mouse", "MS-204", 5],
                ["USB-C Cable", "CB-118", 8],
                ["Office Chair", "CH-442", 3],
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
              <Button fullWidth variant="outlined" sx={{ mt: 2 }} onClick={() => { window.location.href = "/stock"; }}>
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
            <Button size="small" onClick={() => { window.location.href = "/sales"; }}>View all</Button>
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
