const API = process.env.REACT_APP_API_BASE || "http://localhost:8080/api";

export async function getOrders(userId) {
    const response = await fetch(`${API}/users/${userId}/orders`) 
        if (!response.ok) throw new Error("Failed to get orders");
        return response.json();
    }

    export async function addItemToTemp(userId, itemId){
        const response = await fetch(`${API}/users/${userId}/orders/temp/items/${itemId}`, {
            method: "POST"
        });
        if (!response.ok) throw new Error("Failed to add item to temp");
        return response.json();
    }

    export async function removeItemFromTemp(userId, itemId){
        const response = await fetch(`${API}/users/${userId}/orders/temp/items/${itemId}`, {
            method: "DELETE"
        });
        if (!response.ok) throw new Error("Failed to remove item from temp");
        return true;
    }

    export async function closeTemp(userId, data){
        const response = await fetch(`${API}/users/${userId}/orders/temp/close`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(data || {}),
        });
        if (!response.ok) throw new Error("Failed to close temp");
        return response.json();
    }