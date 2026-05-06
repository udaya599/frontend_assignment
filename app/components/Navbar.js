"use client";

import { AppBar, Toolbar, Typography, Button, Switch } from "@mui/material";
import { useRouter } from "next/navigation";
import { useCartStore } from "../../store/cartStore";

export default function Navbar({ darkMode, setDarkMode }) {
  const router = useRouter();
  const cart = useCartStore((s) => s.cart);

  return (
    <AppBar position="static">
      <Toolbar sx={{ px: 3 }}>
        <Typography
          variant="h6"
          sx={{ flexGrow: 1, cursor: "pointer" }}
          onClick={() => router.push("/dashboard")}
        >
          My App
        </Typography>

        <Button onClick={() => router.push("/users")}>Users</Button>
        <Button onClick={() => router.push("/products")}>Products</Button>
        <Button onClick={() => router.push("/cart")}>
          Cart ({cart.length})
        </Button>

        <Switch
          checked={darkMode}
          onChange={() => setDarkMode(!darkMode)}
        />
      </Toolbar>
    </AppBar>
  );
}