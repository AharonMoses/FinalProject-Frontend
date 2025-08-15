import React, { useState, useEffect } from "react";
import ItemCard from "../../components/ItemCard";
import { Button, TextField } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { getOrders, removeItemFromTemp, closeTemp } from "../../api/orders";

const OrderProcessPage = () => {
  const { user } = useAuth();
  const userId = user?.id ?? user?.userId;
  const navigate = useNavigate();
  const [tempOrder, setTempOrder] = useState(null);
  const [shippingCountry, setShippingCountry] = useState("");
  const [shippingCity, setShippingCity] = useState("");
  const [qtyById, setQtyById] = useState({});

  let total = 0;
  if (tempOrder && Array.isArray(tempOrder.items)) {
    for (let i = 0; i < tempOrder.items.length; i++) {
      const it = tempOrder.items[i];
      const qty = parseInt(qtyById[it.id], 10) || 1;
      const price = it.price || 0;
      total += price * qty;
    }
  }

  const loadTemp = async () => {
    if (!userId) {
      setTempOrder(null);
      setQtyById({});
      return;
    }
    try {
      const orders = await getOrders(userId);
      const temp = orders.find((order) => order.status === "TEMP") || null;
      setTempOrder(temp);

      const initial = {};
      if (temp && Array.isArray(temp.items)) {
        for (const it of temp.items) initial[it.id] = "";
      }
      setQtyById(initial);
    } catch (error) {
      console.error("Error loading temp items", error);
      setTempOrder(null);
    }
  };

  useEffect(() => {
    loadTemp();
  }, [userId]);

  const handleRemoveFromTemp = async (product) => {
    if (!userId) return;
    try {
      await removeItemFromTemp(userId, product.id);
      await loadTemp();
    } catch (error) {
      alert("Failed to remove from order");
    }
  };

  const handlePayment = async () => {
    if (!userId) return;
    if (!tempOrder?.items?.length || !shippingCountry || !shippingCity) return;
    for (const it of tempOrder.items) {
      const qty = parseInt(qtyById[it.id], 10) || 1;
      if (qty > it.stock) {
        alert(`Quantity for "${it.name}" exceeds stock`);
        return;
      }
    }

    try {
      const quantities = tempOrder.items.map((it) => ({
        itemId: it.id,
        qty: parseInt(qtyById[it.id], 10) || 1,
      }));
      await closeTemp(userId, { shippingCountry, shippingCity, quantities });
      alert("Payment successful");
      navigate("/orders");
    } catch (e) {
      alert(e.message || "Payment failed");
      await loadTemp();
    }
  };

  return (
    <div>
      <h2>Order Process Page</h2>

      {!userId && <p>Please log in to continue.</p>}

      {tempOrder?.items?.length ? (
        <>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 20 }}>
            {tempOrder.items.map((item) => (
              <div key={item.id} style={{ marginBottom: 12 }}>
                <ItemCard
                  product={item}
                  isOrderPage
                  isInOrder
                  removeFromOrder={handleRemoveFromTemp}
                />
                <div style={{ marginTop: 8 }}>
                  <TextField
                    type="number"
                    label="Quantity"
                    value={qtyById[item.id] ?? ""}
                    onChange={(e) => {
                      const raw = e.target.value;

                      if (raw === "") {
                        // [CHANGED] מאפשר שדה ריק
                        setQtyById((s) => ({ ...s, [item.id]: "" }));
                        return;
                      }

                      const n = parseInt(raw, 10);
                      if (Number.isNaN(n) || n <= 0) {
                        setQtyById((s) => ({ ...s, [item.id]: "" }));
                        return;
                      }

                      const capped = n > item.stock ? item.stock : n;
                      setQtyById((s) => ({ ...s, [item.id]: String(capped) }));
                    }}
                    sx={{ width: 120 }}
                  />
                  <div style={{ fontSize: 12, color: "#666" }}>
                    {item.stock} in stock
                  </div>
                </div>
              </div>
            ))}
          </div>

          <p style={{ marginTop: 16 }}>Total: ${total.toFixed(2)}</p>

          <div style={{ display: "flex", gap: 12, margin: "16px 0" }}>
            <TextField
              label="Shipping Country"
              value={shippingCountry}
              onChange={(e) => setShippingCountry(e.target.value)}
            />
            <TextField
              label="Shipping City"
              value={shippingCity}
              onChange={(e) => setShippingCity(e.target.value)}
            />
          </div>

          <Button
            variant="contained"
            onClick={handlePayment}
            disabled={
              !shippingCountry || !shippingCity || !tempOrder.items.length
            }
          >
            Payment
          </Button>
        </>
      ) : (
        <p>No items in your order</p>
      )}
    </div>
  );
};

export default OrderProcessPage;
