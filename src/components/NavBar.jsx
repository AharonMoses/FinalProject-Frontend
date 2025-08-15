import React from "react";
import { Link } from "react-router-dom";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import { useAuth } from "../context/AuthContext";
import { deleteUser } from "../api/users";

const NavBar = () => {
  const { user, logout } = useAuth();
  const isLoggedIn = !!user;
  const id = user?.id ?? user?.userId;

  return (
    <AppBar position="static">
      <Toolbar>
        <Box sx={{ display: "flex", gap: 1 }}>
          <Button color="inherit" component={Link} to={"/"}>
            Home
          </Button>
          <Button color="inherit" component={Link} to={"/favorites"}>
            Favorites
          </Button>
          <Button color="inherit" component={Link} to={"/orders"}>
            Orders
          </Button>
        </Box>

        <Box sx={{ flexGrow: 1 }} />

        <Box sx={{ display: "flex", gap: 1 }}>
          {!isLoggedIn ? (
            <>
              <Button color="inherit" component={Link} to={"/login"}>
                Login
              </Button>
              <Button color="inherit" component={Link} to={"/signup"}>
                Signup
              </Button>
            </>
          ) : (
            <>
              <Button
                color="inherit"
                onClick={() => {
                  logout();
                  alert("You are logged out");
                }}
              >
                Logout
              </Button>
              <Button
                color="error"
                onClick={async () => {
                  if (!id) return;
                  if (
                    window.confirm(
                      "Are you sure you want to delete your account?"
                    )
                  ) {
                    await deleteUser(id);
                    logout();
                    alert("Account deleted");
                  }
                }}
              >
                Delete
              </Button>
            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default NavBar;
