/* eslint-disable react/prop-types */
import { useEffect, useMemo, useState } from "react";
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
  categories: { title: "Categories", singular: "Category", columns: ["Name", "Description", "Products", "Status"], rows: [["Rice & Grains", "Rice, flour and grains", "248", "Active"], ["Cooking Essentials", "Oil, spices and condiments", "186", "Active"], ["Dairy & Bakery", "Milk, bread and dairy items", "142", "Active"], ["Fresh Produce", "Vegetables and fruits", "320", "Active"]] },
  brands: { title: "Brands", singular: "Brand", columns: ["Brand", "Code", "Products", "Status"], rows: [["ACI", "ACI", "84", "Active"], ["Pran", "PRAN", "156", "Active"], ["Fresh", "FRESH", "72", "Active"], ["Danish", "DAN", "48", "Active"]] },
  units: { title: "Units", singular: "Unit", columns: ["Name", "Short Name", "Products", "Status"], rows: [["Kilogram", "kg", "420", "Active"], ["Gram", "g", "360", "Active"], ["Liter", "L", "280", "Active"], ["Piece", "pcs", "510", "Active"], ["Packet", "pkt", "640", "Active"]] },
  products: { title: "Products", singular: "Product", columns: ["Product", "SKU", "Category", "Stock", "Price", "Status"], rows: [["Rice", "MS-204", "Groceries", "5", "$29.99", "Low Stock"], ["Cooking Oil", "CB-118", "Groceries", "8", "$12.50", "Low Stock"], ["Milk", "CH-442", "Dairy", "3", "$189.00", "Low Stock"], ["Bread", "NT-305", "Bakery", "320", "$4.50", "Active"]] },
  suppliers: { title: "Suppliers", singular: "Supplier", columns: ["Supplier", "Contact", "Phone", "Purchases", "Status"], rows: [["Fresh Foods Ltd", "Rahim Uddin", "+880 1711 220142", "$48,520", "Active"], ["Green Harvest", "Salma Akter", "+880 1812 440188", "$31,240", "Active"], ["Daily Dairy Co.", "Karim Hasan", "+880 1913 550125", "$22,800", "Active"]] },
  customers: { title: "Customers", singular: "Customer", columns: ["Customer", "Email", "Phone", "Due", "Status"], rows: [["Rahim Store", "rahim@example.com", "+880 1712 330192", "$0", "Active"], ["Karim Traders", "karim@example.com", "+880 1814 440174", "$240.00", "Due"], ["Green Market", "green@example.com", "+880 1915 550161", "$1,120.00", "Due"]] },
  purchases: { title: "Purchases", singular: "Purchase", columns: ["Invoice", "Supplier", "Date", "Amount", "Status"], rows: [["PUR-2024-208", "Fresh Foods Ltd", "12 Dec 2024", "$4,180.00", "Received"], ["PUR-2024-207", "Green Harvest", "11 Dec 2024", "$2,640.00", "Received"], ["PUR-2024-206", "Daily Dairy Co.", "10 Dec 2024", "$1,820.00", "Pending"]] },
  sales: { title: "Sales", singular: "Sale", columns: ["Invoice", "Customer", "Date", "Amount", "Status"], rows: [["INV-2024-1048", "Rahim Store", "12 Dec 2024", "$1,240.00", "Paid"], ["INV-2024-1047", "Karim Traders", "12 Dec 2024", "$856.50", "Paid"], ["INV-2024-1046", "Green Market", "11 Dec 2024", "$2,145.00", "Partial"], ["INV-2024-1045", "City Grocery", "11 Dec 2024", "$620.00", "Due"]] },
  stock: { title: "Stock Management", singular: "Stock Adjustment", columns: ["Product", "Type", "Quantity", "Reference", "Date"], rows: [["Rice", "Stock Out", "-12", "INV-1048", "12 Dec 2024"], ["Cooking Oil", "Stock In", "+50", "PUR-208", "12 Dec 2024"], ["Milk", "Adjustment", "-2", "ADJ-021", "11 Dec 2024"], ["Bread", "Stock In", "+200", "PUR-207", "11 Dec 2024"]] },
  payments: { title: "Payments", singular: "Payment", columns: ["Reference", "Party", "Type", "Amount", "Status"], rows: [["PAY-8041", "Rahim Store", "Customer", "$1,240.00", "Completed"], ["PAY-8040", "Fresh Foods Ltd", "Supplier", "$2,000.00", "Completed"], ["PAY-8039", "Karim Traders", "Customer", "$240.00", "Partial"]] },
  reports: { title: "Reports", singular: "Report", columns: ["Report", "Period", "Generated", "Format", "Status"], rows: [["Sales Report", "December 2024", "12 Dec 2024", "PDF", "Ready"], ["Purchase Report", "December 2024", "12 Dec 2024", "PDF", "Ready"], ["Stock Report", "December 2024", "12 Dec 2024", "Excel", "Ready"], ["Profit & Loss", "November 2024", "01 Dec 2024", "PDF", "Ready"]] },
  users: { title: "Users", singular: "User", columns: ["Name", "Email", "Role", "Last Login", "Status"], rows: [["Md. Nasir Uddin", "nasir@supershop.com", "Administrator", "12 Dec 2024", "Active"], ["Nina Patel", "nina@supershop.com", "Manager", "12 Dec 2024", "Active"], ["Ryan Walker", "ryan@supershop.com", "Cashier", "11 Dec 2024", "Active"]] },
  settings: { title: "Settings", singular: "Setting", columns: ["Setting", "Value", "Updated By", "Date", "Status"], rows: [["Company Name", "Super Shop Stock Management System", "Md. Nasir Uddin", "12 Dec 2024", "Active"], ["Currency", "BDT (৳)", "Md. Nasir Uddin", "12 Dec 2024", "Active"], ["Low Stock Alert", "10 units", "Nina Patel", "10 Dec 2024", "Active"]] },
};

export default function ModulePage({ module }) {
  const config = configs[module] || configs.products;
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);
  const [rows, setRows] = useState(config.rows);
  const [form, setForm] = useState({
    name: "",
    sku: "",
    category: "Groceries",
    stock: "",
    price: "",
    status: "Active",
    description: "",
  });
  const filtered = useMemo(() => rows.filter((row) => row.join(" ").toLowerCase().includes(search.toLowerCase())), [rows, search]);

  useEffect(() => {
    setRows(config.rows);
    setSearch("");
  }, [module, config.rows]);

  const handleOpen = () => {
    setForm({
      name: "",
      sku: "",
      category: "Groceries",
      stock: "",
      price: "",
      status: "Active",
      description: "",
    });
    setOpen(true);
  };

  const handleSave = () => {
    if (!form.name.trim()) return;

    let newRow;
    if (module === "products") {
      const stock = form.stock.trim() || "0";
      const stockNumber = Number(stock);
      newRow = [
        form.name.trim(),
        form.sku.trim() || `FD-${String(rows.length + 1).padStart(3, "0")}`,
        form.category,
        stock,
        form.price.trim() ? `৳${form.price.trim()}` : "৳0",
        stockNumber > 0 && stockNumber <= 10 ? "Low Stock" : form.status,
      ];
    } else {
      newRow = [...config.rows[0]];
      newRow[0] = form.name.trim();
      if (newRow.length > 1) newRow[1] = form.description.trim() || newRow[1];
      if (newRow.length > 2) newRow[2] = module === "purchases" || module === "sales" ? "৳0" : newRow[2];
      if (newRow.length > 1) newRow[newRow.length - 1] = form.status;
    }

    setRows((current) => [newRow, ...current]);
    setOpen(false);
  };

  return (
    <Box>
      <Box className="page-heading">
        <Box>
          <Typography variant="h5">{config.title}</Typography>
          <Typography color="text.secondary" sx={{ mt: 0.5 }}>Manage your {config.title.toLowerCase()} and records.</Typography>
        </Box>
        <Button variant="contained" startIcon={<AddOutlined />} onClick={handleOpen}>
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
                  <IconButton
                    size="small"
                    title="Delete"
                    onClick={() => setRows((current) => current.filter((currentRow) => currentRow !== row))}
                  >
                    <DeleteOutline fontSize="small" />
                  </IconButton>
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
            <TextField
              label={`${config.singular} name`}
              value={form.name}
              onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
              fullWidth
              required
              autoFocus
            />
            {module === "products" ? (
              <>
                <TextField
                  label="SKU"
                  value={form.sku}
                  onChange={(event) => setForm((current) => ({ ...current, sku: event.target.value }))}
                  fullWidth
                />
                <TextField
                  select
                  label="Category"
                  value={form.category}
                  onChange={(event) => setForm((current) => ({ ...current, category: event.target.value }))}
                  fullWidth
                >
                  <MenuItem value="Groceries">Groceries</MenuItem>
                  <MenuItem value="Rice & Grains">Rice & Grains</MenuItem>
                  <MenuItem value="Cooking Essentials">Cooking Essentials</MenuItem>
                  <MenuItem value="Dairy">Dairy</MenuItem>
                  <MenuItem value="Bakery">Bakery</MenuItem>
                  <MenuItem value="Fresh Produce">Fresh Produce</MenuItem>
                </TextField>
                <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2 }}>
                  <TextField
                    label="Stock"
                    type="number"
                    value={form.stock}
                    onChange={(event) => setForm((current) => ({ ...current, stock: event.target.value }))}
                    fullWidth
                  />
                  <TextField
                    label="Price"
                    value={form.price}
                    onChange={(event) => setForm((current) => ({ ...current, price: event.target.value }))}
                    fullWidth
                  />
                </Box>
              </>
            ) : module === "purchases" || module === "sales" ? (
              <TextField
                label="Amount"
                value={form.description}
                onChange={(event) => setForm((current) => ({ ...current, description: event.target.value }))}
                fullWidth
              />
            ) : (
              <TextField
                label="Description"
                value={form.description}
                onChange={(event) => setForm((current) => ({ ...current, description: event.target.value }))}
                fullWidth
                multiline
                rows={3}
              />
            )}
            {module !== "purchases" && module !== "sales" && (
              <TextField
                select
                label="Status"
                value={form.status}
                onChange={(event) => setForm((current) => ({ ...current, status: event.target.value }))}
                fullWidth
              >
                <MenuItem value="Active">Active</MenuItem>
                <MenuItem value="Inactive">Inactive</MenuItem>
              </TextField>
            )}
          </Box>
        </DialogContent>
        <DialogActions sx={{ p: 3, pt: 1 }}>
          <Button onClick={() => setOpen(false)} color="inherit">Cancel</Button>
          <Button variant="contained" onClick={handleSave} disabled={!form.name.trim()}>Save {config.singular}</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
