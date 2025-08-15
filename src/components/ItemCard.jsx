import React from "react";
import {
  Card,
  CardContent,
  Typography,
  CardMedia,
  Button,
} from "@mui/material";
import { useAuth } from "../context/AuthContext";

const ItemCard = ({
  product,
  addToFavorites,
  isFavorite,
  removeFromFavorites,
  addToOrders,
  isOrderPage,
  removeFromOrder,
  isInOrder,
}) => {
  const { user } = useAuth();
  const isLoggedIn = !!user;

  const requireAuth = () => {
    if (!isLoggedIn) {
      alert("Please log in or sign up to use that feature.");
    }
  };

  const handleFavoriteClick = () => {
    if (isLoggedIn) {
      isFavorite ? removeFromFavorites(product.name) : addToFavorites(product);
    } else {
      requireAuth();
    }
  };

  const handleOrderClick = () => {
    if (!isLoggedIn) {
      requireAuth();
      return;
    }
    const isAdding = !isOrderPage && !isInOrder;
    if (isAdding && product.stock === 0) {
      alert("This product is out of stock");
      return;
    }
    isOrderPage || isInOrder
      ? removeFromOrder(product)
      : addToOrders(product);
  };

  const disabledButton = !isLoggedIn
    ? { opacity: 0.6, cursor: "not-allowed", pointerEvents: "auto" }
    : {};

  const favoriteButton = !isOrderPage && (
    <Button
      variant="contained"
      color={isLoggedIn ? (isFavorite ? "error" : "primary") : "inherit"}
      onClick={handleFavoriteClick}
      sx={disabledButton}
    >
      {isFavorite ? "Remove from Favorites" : "Add to Favorites"}
    </Button>
  );

  const orderButton = (
    <Button
      variant="contained"
      color={
        isLoggedIn
          ? isOrderPage || isInOrder
            ? "error"
            : "success"
          : "inherit"
      }
      onClick={handleOrderClick}
      sx={disabledButton}
      disabled={!isOrderPage && !isInOrder && product.stock === 0}
    >
      {isOrderPage || isInOrder ? "Remove from Order" : "Add to Order"}
    </Button>
  );

  return (
    <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        component={"img"}
        height={140}
        image={product.image}
        alt={product.name}
      ></CardMedia>

      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {product.name}
        </Typography>

        <Typography variant="body2" color="text.secondary">
          ${product.price}
        </Typography>

        <Typography>
          {favoriteButton}
          {orderButton}
        </Typography>
        <Typography
          variant="body2"
          color={product.stock === 0 ? "error" : "text.secondary"}
          sx={{ mb: 1 }}
        >
          {product.stock === 0
            ? "Out of stock"
            : `${product.stock} items left in stock`}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default ItemCard;
