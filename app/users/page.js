"use client";

import { useEffect, useState } from "react";
import {
  Table, TableHead, TableRow, TableCell,
  TableBody, TextField, Button, Skeleton, Typography
} from "@mui/material";
import { useUserStore } from "../../store/useUserStore";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export default function UsersPage() {
  const { users, fetchUsers } = useUserStore();
  const [page, setPage] = useState(0);
  const [search, setSearch] = useState("");
  const router = useRouter();

  // 🔐 Route Protection
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) router.push("/login");
  }, []);

  // 📡 Fetch Users
  useEffect(() => {
    fetchUsers(10, page * 10, search);
  }, [page, search]);

  // ⏳ Loading
  if (!users.length) {
    return (
      <>
        <Skeleton height={40} />
        <Skeleton height={40} />
        <Skeleton height={40} />
      </>
    );
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 600 }}>
        Users
      </Typography>

      {/* 🔍 Search */}
      <TextField
        label="Search users"
        fullWidth
        sx={{ mb: 2 }}
        onChange={(e) => {
          setSearch(e.target.value);
          setPage(0);
        }}
      />

      {/* 📋 Table */}
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Name</TableCell>
            <TableCell>Email</TableCell>
            <TableCell>Gender</TableCell>
            <TableCell>Phone</TableCell>
            <TableCell>Company</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {users.map((u) => (
            <TableRow
              key={u.id}
              onClick={() => router.push(`/users/${u.id}`)}
              sx={{
                cursor: "pointer",
                "&:hover": { backgroundColor: "#f5f5f5" },
              }}
            >
              <TableCell>{u.firstName} {u.lastName}</TableCell>
              <TableCell>{u.email}</TableCell>
              <TableCell>{u.gender}</TableCell>
              <TableCell>{u.phone}</TableCell>
              <TableCell>{u.company?.name}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {/* 🔄 Pagination */}
      <div style={{ marginTop: 20 }}>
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