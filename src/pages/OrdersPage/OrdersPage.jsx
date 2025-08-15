import React, { useState, useEffect } from "react";
import ItemCard from "../../components/ItemCard";
import { useNavigate } from "react-router-dom";
import { Button } from "@mui/material";
import { useAuth } from "../../context/AuthContext";
import { getOrders, removeItemFromTemp } from "../../api/orders";

const OrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const { user } = useAuth();
  const userId = user?.id ?? user?.userId;
  const navigate = useNavigate();
  const tempOrder = orders.find((order) => order.status === "TEMP") || null;
  const closedOrders = orders.filter((order) => order.status === "CLOSE");
  const hasTempItems = !!tempOrder?.items?.length;

  const handleGoToCart = () => {
    if (!hasTempItems) {
      alert("Your cart is empty.");
      return;
    }
    navigate("/order-process");
  };

  const loadOrders = async () => {
    if (!userId) {
      setOrders([]);
      return;
    }
    try {
      const data = await getOrders(userId);
      setOrders(data);
    } catch (error) {
      console.error("Error loading orders:", error);
      setOrders([]);
    }
  };

  useEffect(() => {
    loadOrders();
  }, [userId]);

  const handleRemoveOrder = async (product) => {
    if (!userId) return;
    try {
      await removeItemFromTemp(userId, product.id);
      await loadOrders();
    } catch (error) {
      alert(error.message || "Failed to remove from order");
    }
  };

  return (
    <div>
      <h2>Orders Page</h2>

      {!userId && <p>Please log in to view your orders.</p>}

      <h3>Current Order</h3>
      {tempOrder && tempOrder.items && tempOrder.items.length > 0 ? (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
          {tempOrder.items.map((product) => (
            <div key={product.id} style={{ marginBottom: "20px" }}>
              <ItemCard
                product={product}
                isOrderPage={true}
                isInOrder={true}
                removeFromOrder={handleRemoveOrder}
              />
            </div>
          ))}
        </div>
      ) : (
        <p>No items in your current order</p>
      )}

      <div style={{ marginTop: "24px", textAlign: "center" }}>
        <Button
          variant="contained"
          color="primary"
          onClick={handleGoToCart}
          sx={{
            bgcolor: hasTempItems ? undefined : "grey.500",
            "&:hover": { bgcolor: hasTempItems ? undefined : "grey.500" },
          }}
        >
          Go to Cart
        </Button>
      </div>

      {closedOrders && closedOrders.length > 0 && (
        <>
          <h3 style={{ marginTop: "40px" }}>Past Orders</h3>
          <ul>
            {closedOrders.map((o) => (
              <li key={o.id}>
                #{o.id} •{" "}
                {o.orderDate ? new Date(o.orderDate).toLocaleString() : "—"} • $
                {o.totalPrice ?? 0}
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
};

export default OrdersPage;
