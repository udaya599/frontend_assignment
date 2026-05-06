"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Button, Typography, Skeleton } from "@mui/material";

export default function UserDetails() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const router = useRouter();

  useEffect(() => {
    fetch(`https://dummyjson.com/users/${id}`)
      .then((res) => res.json())
      .then(setUser);
  }, []);

  if (!user) return <Skeleton height={200} />;

  return (
    <div>
      <Typography variant="h5">{user.firstName} {user.lastName}</Typography>
      <Typography>Email: {user.email}</Typography>
      <Typography>Phone: {user.phone}</Typography>
      <Typography>Company: {user.company?.name}</Typography>

      <Button sx={{ mt: 2 }} onClick={() => router.push("/users")}>
        Back to Users
      </Button>
    </div>
  );
}