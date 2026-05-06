"use client";
import { AppBar, Toolbar, Typography, Button } from "@mui/material";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const router = useRouter();

  return (
    <AppBar position="static" elevation={1}>
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Admin Panel
        </Typography>

        <Button color="inherit" onClick={()=>router.push("/users")}>
          Users
        </Button>

        <Button color="inherit" onClick={()=>router.push("/products")}>
          Products
        </Button>
      </Toolbar>
    </AppBar>
  );
}