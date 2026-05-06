"use client";

import { useCartStore } from "../../store/cartStore";
import { Button, Typography } from "@mui/material";

export default function CartPage() {
  const { cart, removeFromCart } = useCartStore();

  if (!cart.length) {
    return <Typography>Your cart is empty 🛒</Typography>;
  }

  return (
    <div>
      <Typography variant="h4" sx={{ mb: 2 }}>
        Cart
      </Typography>

      {cart.map((item) => (
        <div key={item.id}>
          {item.title} - ${item.price}
          <Button onClick={() => removeFromCart(item.id)}>Remove</Button>
        </div>
      ))}
    </div>
  );
}