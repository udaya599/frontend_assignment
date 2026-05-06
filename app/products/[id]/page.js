"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Typography, Skeleton } from "@mui/material";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then((r) => r.json())
      .then(setProduct);
  }, [id]);

  if (!product) return <Skeleton height={300} />;

  return (
    <div>
      <img src={product.thumbnail} style={{ width: 300 }} />
      <Typography variant="h5">{product.title}</Typography>
      <Typography>{product.description}</Typography>
      <Typography>${product.price}</Typography>
    </div>
  );
}