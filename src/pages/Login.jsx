import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box, Button, TextField, Typography, Checkbox, FormControlLabel,
  InputAdornment, IconButton,
} from "@mui/material";
import { Inventory2Outlined, VisibilityOutlined, VisibilityOffOutlined } from "@mui/icons-material";

export default function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  return (
    <Box className="login-page">
      <Box className="login-brand">
        <Box className="login-brand-mark"><Inventory2Outlined /></Box>
        <Box>
          <Typography sx={{ fontWeight: 800, color: "white", fontSize: 22 }}>StockHub</Typography>
          <Typography sx={{ color: "#c7d2fe", fontSize: 13 }}>Inventory Management</Typography>
        </Box>
      </Box>
      <Box className="login-card">
        <Typography variant="h4" sx={{ mb: 1 }}>Welcome back</Typography>
        <Typography color="text.secondary" sx={{ mb: 4 }}>Sign in to manage your inventory</Typography>
        <TextField label="Email address" defaultValue="admin@stockhub.com" fullWidth />
        <TextField
          label="Password"
          type={showPassword ? "text" : "password"}
          defaultValue="password"
          fullWidth
          sx={{ mt: 2.5 }}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton onClick={() => setShowPassword((value) => !value)}>
                  {showPassword ? <VisibilityOffOutlined /> : <VisibilityOutlined />}
                </IconButton>
              </InputAdornment>
            ),
          }}
        />
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mt: 1 }}>
          <FormControlLabel control={<Checkbox defaultChecked />} label="Remember me" />
          <Button color="primary">Forgot password?</Button>
        </Box>
        <Button variant="contained" size="large" fullWidth sx={{ mt: 2, height: 48 }} onClick={() => navigate("/dashboard")}>
          Sign in
        </Button>
      </Box>
    </Box>
  );
}
