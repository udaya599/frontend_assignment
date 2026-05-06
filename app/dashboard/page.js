"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@mui/material";

export default function Dashboard() {
  const router = useRouter();

  useEffect(() => {
    if (!localStorage.getItem("token")) {
      router.push("/login");
    }
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Dashboard</h1>

      <Button onClick={() => router.push("/users")} sx={{ mr: 2 }}>
        Users
      </Button>

      <Button onClick={() => router.push("/products")} sx={{ mr: 2 }}>
        Products
      </Button>

      <Button onClick={() => router.push("/cart")} sx={{ mr: 2 }}>
        Cart
      </Button>
    </div>
  );
}