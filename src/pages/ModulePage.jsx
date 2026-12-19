import { useMemo, useState } from "react";
import {
  Box, Typography, Button, Card, TextField, InputAdornment,
  Table, TableHead, TableBody, TableRow, TableCell, Chip, IconButton,
  Dialog, DialogTitle, DialogContent, DialogActions, MenuItem,
  Pagination,
} from "@mui/material";
import {
  AddOutlined, SearchOutlined, EditOutlined, DeleteOutline,
  FilterListOutlined, DownloadOutlined,
} from "@mui/icons-material";

const configs = {
  categories: { title: "Categories", singular: "Category", columns: ["Name", "Description", "Products", "Status"], rows: [["Electronics", "Electronic devices and accessories", "248", "Active"], ["Furniture", "Office and home furniture", "186", "Active"], ["Stationery", "Office stationery products", "142", "Active"], ["Groceries", "Food and household items", "320", "Active"]] },
  brands: { title: "Brands", singular: "Brand", columns: ["Brand", "Code", "Products", "Status"], rows: [["Samsung", "SAM", "84", "Active"], ["Dell", "DEL", "56", "Active"], ["Apple", "APL", "72", "Active"], ["HP", "HPI", "48", "Active"]] },
  units: { title: "Units", singular: "Unit", columns: ["Name", "Short Name", "Products", "Status"], rows: [["Kilogram", "kg", "42", "Active"], ["Gram", "g", "36", "Active"], ["Liter", "L", "28", "Active"], ["Piece", "pcs", "510", "Active"], ["Bottle", "btl", "64", "Active"]] },
  products: { title: "Products", singular: "Product", columns: ["Product", "SKU", "Category", "Stock", "Price", "Status"], rows: [["Wireless Mouse", "MS-204", "Electronics", "5", "$29.99", "Low Stock"], ["USB-C Cable", "CB-118", "Electronics", "8", "$12.50", "Low Stock"], ["Office Chair", "CH-442", "Furniture", "3", "$189.00", "Low Stock"], ["Notebook A5", "NT-305", "Stationery", "320", "$4.50", "Active"]] },
  suppliers: { title: "Suppliers", singular: "Supplier", columns: ["Supplier", "Contact", "Phone", "Purchases", "Status"], rows: [["TechSource Ltd", "Robert Taylor", "+1 555 0142", "$48,520", "Active"], ["Global Office Co.", "Linda Chen", "+1 555 0188", "$31,240", "Active"], ["Quality Imports", "David Lewis", "+1 555 0125", "$22,800", "Active"]] },
  customers: { title: "Customers", singular: "Customer", columns: ["Customer", "Email", "Phone", "Due", "Status"], rows: [["James Wilson", "james@example.com", "+1 555 0192", "$0", "Active"], ["Sarah Miller", "sarah@example.com", "+1 555 0174", "$240.00", "Due"], ["Michael Brown", "michael@example.com", "+1 555 0161", "$1,120.00", "Due"]] },
  purchases: { title: "Purchases", singular: "Purchase", columns: ["Invoice", "Supplier", "Date", "Amount", "Status"], rows: [["PUR-2024-208", "TechSource Ltd", "12 Dec 2024", "$4,180.00", "Received"], ["PUR-2024-207", "Global Office Co.", "11 Dec 2024", "$2,640.00", "Received"], ["PUR-2024-206", "Quality Imports", "10 Dec 2024", "$1,820.00", "Pending"]] },
  sales: { title: "Sales", singular: "Sale", columns: ["Invoice", "Customer", "Date", "Amount", "Status"], rows: [["INV-2024-1048", "James Wilson", "12 Dec 2024", "$1,240.00", "Paid"], ["INV-2024-1047", "Sarah Miller", "12 Dec 2024", "$856.50", "Paid"], ["INV-2024-1046", "Michael Brown", "11 Dec 2024", "$2,145.00", "Partial"], ["INV-2024-1045", "Emma Davis", "11 Dec 2024", "$620.00", "Due"]] },
  stock: { title: "Stock Management", singular: "Stock Adjustment", columns: ["Product", "Type", "Quantity", "Reference", "Date"], rows: [["Wireless Mouse", "Stock Out", "-12", "INV-1048", "12 Dec 2024"], ["USB-C Cable", "Stock In", "+50", "PUR-208", "12 Dec 2024"], ["Office Chair", "Adjustment", "-2", "ADJ-021", "11 Dec 2024"], ["Notebook A5", "Stock In", "+200", "PUR-207", "11 Dec 2024"]] },
  payments: { title: "Payments", singular: "Payment", columns: ["Reference", "Party", "Type", "Amount", "Status"], rows: [["PAY-8041", "James Wilson", "Customer", "$1,240.00", "Completed"], ["PAY-8040", "TechSource Ltd", "Supplier", "$2,000.00", "Completed"], ["PAY-8039", "Sarah Miller", "Customer", "$240.00", "Partial"]] },
  reports: { title: "Reports", singular: "Report", columns: ["Report", "Period", "Generated", "Format", "Status"], rows: [["Sales Report", "December 2024", "12 Dec 2024", "PDF", "Ready"], ["Purchase Report", "December 2024", "12 Dec 2024", "PDF", "Ready"], ["Stock Report", "December 2024", "12 Dec 2024", "Excel", "Ready"], ["Profit & Loss", "November 2024", "01 Dec 2024", "PDF", "Ready"]] },
  users: { title: "Users", singular: "User", columns: ["Name", "Email", "Role", "Last Login", "Status"], rows: [["Alex Morgan", "alex@stockhub.com", "Administrator", "12 Dec 2024", "Active"], ["Nina Patel", "nina@stockhub.com", "Manager", "12 Dec 2024", "Active"], ["Ryan Walker", "ryan@stockhub.com", "Cashier", "11 Dec 2024", "Active"]] },
  settings: { title: "Settings", singular: "Setting", columns: ["Setting", "Value", "Updated By", "Date", "Status"], rows: [["Company Name", "StockHub Retail", "Alex Morgan", "12 Dec 2024", "Active"], ["Currency", "USD ($)", "Alex Morgan", "12 Dec 2024", "Active"], ["Low Stock Alert", "10 units", "Nina Patel", "10 Dec 2024", "Active"]] },
};

export default function ModulePage({ module }) {
  const config = configs[module] || configs.products;
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);
  const [rows, setRows] = useState(config.rows);
  const filtered = useMemo(() => rows.filter((row) => row.join(" ").toLowerCase().includes(search.toLowerCase())), [rows, search]);

  return (
    <Box>
      <Box className="page-heading">
        <Box>
          <Typography variant="h5">{config.title}</Typography>
          <Typography color="text.secondary" sx={{ mt: 0.5 }}>Manage your {config.title.toLowerCase()} and records.</Typography>
        </Box>
        <Button variant="contained" startIcon={<AddOutlined />} onClick={() => setOpen(true)}>
          Add {config.singular}
        </Button>
      </Box>

      <Card elevation={0} className="panel-card">
        <Box className="table-toolbar">
          <TextField
            size="small"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={`Search ${config.title.toLowerCase()}...`}
            InputProps={{ startAdornment: <InputAdornment position="start"><SearchOutlined /></InputAdornment> }}
            sx={{ width: 320, maxWidth: "100%" }}
          />
          <Box sx={{ display: "flex", gap: 1 }}>
            <Button variant="outlined" startIcon={<FilterListOutlined />}>Filter</Button>
            <Button variant="outlined" startIcon={<DownloadOutlined />}>Export</Button>
          </Box>
        </Box>
        <Table>
          <TableHead>
            <TableRow>
              {config.columns.map((column) => <TableCell key={column}>{column}</TableCell>)}
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filtered.map((row, rowIndex) => (
              <TableRow key={`${row[0]}-${rowIndex}`} hover>
                {row.map((cell, index) => (
                  <TableCell key={`${cell}-${index}`}>
                    {index === row.length - 1 ? (
                      <Chip label={cell} size="small" color={["Active", "Paid", "Received", "Completed", "Ready"].includes(cell) ? "success" : ["Low Stock", "Due", "Partial", "Pending"].includes(cell) ? "warning" : "default"} variant="outlined" />
                    ) : (
                      <Typography sx={{ fontSize: 14, fontWeight: index === 0 ? 700 : 400 }}>{cell}</Typography>
                    )}
                  </TableCell>
                ))}
                <TableCell align="right">
                  <IconButton size="small" title="Edit"><EditOutlined fontSize="small" /></IconButton>
                  <IconButton size="small" title="Delete" onClick={() => setRows((current) => current.filter((_, i) => i !== rowIndex))}><DeleteOutline fontSize="small" /></IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <Box className="table-footer">
          <Typography variant="body2" color="text.secondary">Showing {filtered.length} of {rows.length} records</Typography>
          <Pagination count={1} page={1} size="small" shape="rounded" />
        </Box>
      </Card>

      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle>Add {config.singular}</DialogTitle>
        <DialogContent sx={{ pt: "16px !important" }}>
          <Box sx={{ display: "grid", gap: 2 }}>
            <TextField label={`${config.singular} name`} fullWidth autoFocus />
            <TextField label="Description" fullWidth multiline rows={3} />
            {module === "purchases" || module === "sales" ? (
              <TextField label="Amount" fullWidth />
            ) : (
              <TextField select label="Status" defaultValue="Active" fullWidth>
                <MenuItem value="Active">Active</MenuItem>
                <MenuItem value="Inactive">Inactive</MenuItem>
              </TextField>
            )}
          </Box>
        </DialogContent>
        <DialogActions sx={{ p: 3, pt: 1 }}>
          <Button onClick={() => setOpen(false)} color="inherit">Cancel</Button>
          <Button variant="contained" onClick={() => setOpen(false)}>Save {config.singular}</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
