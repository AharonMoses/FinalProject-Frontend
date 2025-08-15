import {
  Container,
  Grid,
  Paper,
  Typography,
  Stack,
  TextField,
  Button,
} from "@mui/material";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signup } from "../../api/users";
import { useAuth } from "../../context/AuthContext";

export default function SignupPage() {
  const [signupData, setSignupData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    country: "",
    city: "",
    password: "",
  });

  const [error, setError] = useState("");

  const navigate = useNavigate();

  const { setUser } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setError("");
      const user = await signup(signupData);
      setUser(user);
      navigate("/");
    } catch (err) {
      setError(err.message || "Signup failed");
    }
  };

  return (
    <Container maxWidth="md" sx={{ mt: 6 }}>
      <Typography variant="h4" sx={{ mb: 3, textAlign: "center" }}>
        Sign Up
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Paper variant="outlined" sx={{ p: 3 }}>
            <Typography variant="h6">Create Account</Typography>
            <Stack spacing={1.5} sx={{ mt: 2 }}>
              <TextField
                label="First name"
                value={signupData.firstName}
                onChange={(e) =>
                  setSignupData((s) => ({ ...s, firstName: e.target.value }))
                }
                required
              />
              <TextField
                label="Last name"
                value={signupData.lastName}
                onChange={(e) =>
                  setSignupData((s) => ({ ...s, lastName: e.target.value }))
                }
                required
              />
              <TextField
                label="Email"
                value={signupData.email}
                onChange={(e) =>
                  setSignupData((s) => ({ ...s, email: e.target.value }))
                }
                required
                type="email"
              />
              <TextField
                label="Phone"
                value={signupData.phone}
                onChange={(e) =>
                  setSignupData((s) => ({ ...s, phone: e.target.value }))
                }
              />
              <TextField
                label="Country"
                value={signupData.country}
                onChange={(e) =>
                  setSignupData((s) => ({ ...s, country: e.target.value }))
                }
              />
              <TextField
                label="City"
                value={signupData.city}
                onChange={(e) =>
                  setSignupData((s) => ({ ...s, city: e.target.value }))
                }
              />
              <TextField
                label="Password"
                value={signupData.password}
                onChange={(e) =>
                  setSignupData((s) => ({ ...s, password: e.target.value }))
                }
                required
                type="password"
              />
              {error && <p style={{ color: "red" }}>{error}</p>}{" "}
              <Button variant="contained" onClick={handleSubmit}>
                Create account
              </Button>
            </Stack>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
}
