import React, { useState, useEffect } from "react";
import ItemCard from "../../components/ItemCard";
import { TextField } from "@mui/material";
import { useAuth } from "../../context/AuthContext";
import { getOrders, addItemToTemp, removeItemFromTemp } from "../../api/orders";

const API = process.env.REACT_APP_API_BASE || "http://localhost:8080/api";

const HomePage = () => {
  const [searchItem, setSearchItem] = useState("");
  const [favorites, setFavorites] = useState([]);
  const [products, setProducts] = useState([]);
  const [tempItemIds, setTempItemIds] = useState(new Set());

  const { user } = useAuth();
  const userId = user?.id ?? user?.userId;
  const favKey = userId ? `favorites:${userId}` : null;


  useEffect(() => {
    if (favKey) {
      const favRaw = localStorage.getItem(favKey);
      setFavorites(favRaw ? JSON.parse(favRaw) : []);
    }else{
      setFavorites([]);
    }
  }, [favKey]);

  const handleAddToFavorites = (product) => {
    const existFavorite = favorites.some((item) => item.name === product.name);
    if (existFavorite) return;
    const updatedFavorites = [...favorites, product];
    setFavorites(updatedFavorites);
    if (favKey) localStorage.setItem(favKey, JSON.stringify(updatedFavorites));
  };

  const handleRemoveFavorite = (productName) => {
    const updatedFavorites = favorites.filter(
      (item) => item.name !== productName
    );
    setFavorites(updatedFavorites);
    if (favKey) localStorage.setItem(favKey, JSON.stringify(updatedFavorites));
  };

  const handleAddToOrders = async (product) => {
    if (!userId) {
      alert("Please log in");
      return;
    }
    try {
      await addItemToTemp(userId, product.id);
      await loadTemp();
    } catch (e) {
      alert(e.message || "Failed to add to order");
    }
  };

  const handleRemoveOrder = async (product) => {
    if (!userId) return;
    try {
      await removeItemFromTemp(userId, product.id);
      await loadTemp();
    } catch (e) {
      alert(e.message || "Failed to remove from order");
    }
  };

  const loadTemp = async () => {
    if (!userId) {
      setTempItemIds(new Set());
      return;
    }
    try {
      const orders = await getOrders(userId);
      const temp = orders.find((order) => order.status === "TEMP");
      const ids = temp?.items?.map((item) => item.id) || [];
      setTempItemIds(new Set(ids));
    } catch (error) {
      console.error("Error loading temp items:", error);
    }
  };

  useEffect(() => {
    loadTemp();
  }, [userId]);

  useEffect(() => {
    const q = searchItem.trim();
    const url = q
      ? `${API}/items/search?q=${encodeURIComponent(q)}`
      : `${API}/items`;

    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch items");
        return res.json();
      })
      .then(setProducts)
      .catch((error) => {
        console.error("Error fetching items:", error);
      });
  }, [searchItem]);

  return (
    <div>
      <TextField
        label="Search Products"
        variant="outlined"
        fullWidth
        onChange={(e) => setSearchItem(e.target.value)}
        value={searchItem}
        sx={{
          display: "block",
          margin: "0 auto",
          width: "50%",
        }}
      />

      <h2>Home Page</h2>
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {products.length > 0 ? (
          products.map((product) => (
            <ItemCard
              key={product.id}
              product={product}
              isFavorite={favorites.some((item) => item.name === product.name)}
              addToFavorites={handleAddToFavorites}
              removeFromFavorites={handleRemoveFavorite}
              addToOrders={handleAddToOrders}
              removeFromOrder={handleRemoveOrder}
              isInOrder={tempItemIds.has(product.id)}
            />
          ))
        ) : (
          <p>No products found</p>
        )}
      </div>
    </div>
  );
};

export default HomePage;
