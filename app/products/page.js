"use client";

import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  Typography,
  Button,
  TextField,
  Select,
  MenuItem,
  Skeleton,
} from "@mui/material";
import { useProductStore } from "../../store/useProductStore";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export default function ProductsPage() {
  const router = useRouter();

  // Zustand
  const { products, fetchProducts } = useProductStore();

  // Local state
  const [page, setPage] = useState(0);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  // 🔐 Route Protection
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
    }
  }, []);

  // 📡 Fetch Products
  useEffect(() => {
    fetchProducts(10, page * 10, search, category);
  }, [page, search, category]);

  // ⏳ Loading Skeleton
  if (!products.length) {
    return (
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4,1fr)",
          gap: "20px",
        }}
      >
        {[...Array(8)].map((_, i) => (
          <div key={i}>
            <Skeleton variant="rectangular" height={180} />
            <Skeleton />
            <Skeleton width="60%" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 600 }}>
        Products
      </Typography>

      {/* 🔍 Search */}
      <TextField
        label="Search products"
        fullWidth
        sx={{ mb: 2 }}
        onChange={(e) => {
          setSearch(e.target.value);
          setPage(0);
        }}
      />

      {/* 📂 Category Filter */}
      <Select
        value={category}
        fullWidth
        onChange={(e) => {
          setCategory(e.target.value);
          setPage(0);
        }}
        sx={{ mb: 3 }}
      >
        <MenuItem value="">All Categories</MenuItem>
        <MenuItem value="smartphones">Smartphones</MenuItem>
        <MenuItem value="laptops">Laptops</MenuItem>
        <MenuItem value="fragrances">Fragrances</MenuItem>
        <MenuItem value="skincare">Skincare</MenuItem>
        <MenuItem value="groceries">Groceries</MenuItem>
      </Select>

      {/* 🛍️ Product Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill,minmax(250px,1fr))",
          gap: "24px",
        }}
      >
        {products.map((p) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card
              onClick={() => router.push(`/products/${p.id}`)}
              sx={{
                borderRadius: 3,
                cursor: "pointer",
                transition: "0.3s",
                "&:hover": {
                  transform: "translateY(-6px)",
                  boxShadow: 6,
                },
              }}
            >
              <img
                src={p.thumbnail}
                alt={p.title}
                style={{
                  width: "100%",
                  height: "180px",
                  objectFit: "cover",
                }}
              />

              <CardContent>
                <Typography fontWeight={600}>
                  {p.title}
                </Typography>

                <Typography color="text.secondary">
                  ${p.price}
                </Typography>

                <Typography variant="body2">
                  ⭐ {p.rating} | {p.category}
                </Typography>

                <Button
                  fullWidth
                  sx={{
                    mt: 1,
                    textTransform: "none",
                    "&:hover": { transform: "scale(1.03)" },
                  }}
                  variant="contained"
                >
                  View Details
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* 🔄 Pagination */}
      <div style={{ marginTop: "20px" }}>
        <Button
          variant="outlined"
          onClick={() => setPage(page - 1)}
          disabled={page === 0}
          sx={{ mr: 1 }}
        >
          Prev
        </Button>

        <Button
          variant="contained"
          onClick={() => setPage(page + 1)}
        >
          Next
        </Button>
      </div>
    </motion.div>
  );
}