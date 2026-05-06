"use client";

import { useState } from "react";
import { TextField, Button, Container } from "@mui/material";
import { useRouter } from "next/navigation";

export default function Login() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    localStorage.setItem("token", "dummy-token");
    router.push("/dashboard");
  };

  return (
    <Container sx={{ mt: 10 }}>
      <h2>Login</h2>

      <TextField
        label="Username"
        fullWidth
        sx={{ mb: 2 }}
        onChange={(e) => setUsername(e.target.value)}
      />

      <TextField
        label="Password"
        type="password"
        fullWidth
        sx={{ mb: 2 }}
        onChange={(e) => setPassword(e.target.value)}
      />

      <Button variant="contained" fullWidth onClick={handleLogin}>
        Login
      </Button>
    </Container>
  );
}