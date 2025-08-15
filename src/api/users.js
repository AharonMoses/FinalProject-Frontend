const API = process.env.REACT_APP_API_BASE || "http://localhost:8080/api";

export async function signup(user) {
  const response = await fetch(`${API}/users/signup`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(user),
  });
  if(!response.ok) throw new Error("Signup failed");
  return response.json();
}

export async function login(email, password) {
  const response = await fetch(`${API}/users/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });
  if(!response.ok) throw new Error("Login failed");
  return response.json();
}

export async function deleteUser(userId) {
  const response = await fetch(`${API}/users/${userId}`, {
    method: "DELETE",
  });
  if(!response.ok) {
    const msg = await response.text().catch(() => "");
    throw new Error(msg || "Failed to delete user");
  }
  return true
}