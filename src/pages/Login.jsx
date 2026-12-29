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
  const [email, setEmail] = useState("admin@supershop.com");
  const [password, setPassword] = useState("password");
  const [error, setError] = useState("");

  const handleLogin = (event) => {
    event.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError("Please enter your email address and password.");
      return;
    }

    sessionStorage.setItem("stock-auth", "true");
    sessionStorage.setItem("stock-user", email.trim());
    navigate("/dashboard", { replace: true });
  };

  return (
    <Box className="login-page">
      <Box className="login-brand">
        <Box className="login-brand-mark"><Inventory2Outlined /></Box>
        <Box>
          <Typography sx={{ fontWeight: 800, color: "white", fontSize: 22 }}>Super Shop</Typography>
          <Typography sx={{ color: "#dcfce7", fontSize: 13 }}>Food Stock Management</Typography>
        </Box>
      </Box>
      <Box component="form" className="login-card" onSubmit={handleLogin}>
        <Typography variant="h4" sx={{ mb: 1 }}>Welcome back</Typography>
        <Typography color="text.secondary" sx={{ mb: 4 }}>Sign in to manage your inventory</Typography>
        <TextField
          label="Email address"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          fullWidth
          required
        />
        <TextField
          label="Password"
          type={showPassword ? "text" : "password"}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          fullWidth
          required
          error={Boolean(error)}
          helperText={error}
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
        <Button type="submit" variant="contained" size="large" fullWidth sx={{ mt: 2, height: 48 }}>
          Sign in
        </Button>
      </Box>
    </Box>
  );
}
