import React, {useState, useEffect } from "react";
import ItemCard from "../../components/ItemCard";
import { useAuth } from "../../context/AuthContext";
import { getOrders, addItemToTemp, removeItemFromTemp } from "../../api/orders";

const FavoritesPage = () => {
  const [favorites, setFavorites] = useState([]);
  const { user } = useAuth();
  const userId = user?.id ?? user?.userId;
  const favKey = userId ? `favorites:${userId}` : null;
  const [tempItemIds, setTempItemIds] = useState(new Set());

  useEffect(() => {
    if (favKey) {
      const favRaw = localStorage.getItem(favKey);
      setFavorites(favRaw ? JSON.parse(favRaw) : []);
    } else {
      setFavorites([]);
    }
  }, [favKey]);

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
      setTempItemIds(new Set());
    }
  };

  useEffect(() => {
    loadTemp();
  }, [userId]);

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

  return (
    <div>
      <h2>Favorites Page</h2>

      {favorites.length > 0 ? (
        <div style={{ display: "flex", flexWrap: "wrap" }}>
          {favorites.map((product, index) => (
            <ItemCard
              key={product.id}
              product={product}
              isFavorite={true}
              removeFromFavorites={handleRemoveFavorite}
              isInOrder={tempItemIds.has(product.id)}
              addToOrders={handleAddToOrders}
              removeFromOrder={handleRemoveOrder}
            />
          ))}
        </div>
      ) : (
        <p>No favorites yet</p>
      )}
    </div>
  );
};

export default FavoritesPage;
