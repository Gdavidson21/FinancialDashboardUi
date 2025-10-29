// src/App.js
import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Button,
  AppBar,
  Toolbar,
  Grid,
  Paper,
  TextField,
  IconButton,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import StockWidget from "./components/StockWidget";

// 🔥 Firebase imports
import { initializeApp } from "firebase/app";
import {
  getAuth,
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";

// 🔥 Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyCIIWQpI-l3UqaNsrjwH_WUcEnNenBZx7c",
  authDomain: "user-registration-21847.firebaseapp.com",
  projectId: "user-registration-21847",
  storageBucket: "user-registration-21847.firebasestorage.app",
  messagingSenderId: "564993077991",
  appId: "1:564993077991:web:482ace668f7e63d0936842",
  measurementId: "G-BDNVM2GF00",
};

// 🔥 Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

function App() {
  // 🔐 Authentication state
  const [user, setUser] = useState(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isRegistering, setIsRegistering] = useState(false);

  // 🧠 Watchlist state
  const [watchlist, setWatchlist] = useState([
    "AAPL",
    "TSLA",
    "MSFT",
    "GOOGL",
    "AMZN",
    "NVDA",
    "META",
  ]);
  const [search, setSearch] = useState("");
  const [selectedSymbol, setSelectedSymbol] = useState(null);
  const [newSymbol, setNewSymbol] = useState("");

  // 👀 Track Firebase login state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return unsubscribe;
  }, []);

  // 🔐 Register new user
  const handleRegister = async () => {
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      setEmail("");
      setPassword("");
    } catch (error) {
      alert(error.message);
    }
  };

  // 🔐 Sign in existing user
  const handleSignIn = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      setEmail("");
      setPassword("");
    } catch (error) {
      alert(error.message);
    }
  };

  // 🔐 Log out user
  const handleLogout = async () => {
    await signOut(auth);
  };

  // ➕ Add stock to watchlist
  const addToWatchlist = (symbol) => {
    const upperSymbol = symbol.trim().toUpperCase();
    if (!watchlist.includes(upperSymbol) && upperSymbol !== "") {
      setWatchlist([...watchlist, upperSymbol]);
    }
    setSelectedSymbol(upperSymbol);
    setNewSymbol("");
  };

  // 🗑️ Remove stock
  const removeFromWatchlist = (symbol) => {
    setWatchlist(watchlist.filter((item) => item !== symbol));
    if (selectedSymbol === symbol) {
      setSelectedSymbol(null);
    }
  };

  // 🔍 Search filter
  const filteredSymbols = watchlist.filter((sym) =>
    sym.toLowerCase().includes(search.toLowerCase())
  );

  // ==============================
  // 🔐 AUTH SCREEN (before login)
  // ==============================
  if (!user) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          bgcolor: "#f4f6f8",
        }}
      >
        <Paper sx={{ p: 4, width: 350, textAlign: "center" }}>
          <Typography variant="h6" mb={2}>
            {isRegistering ? "Create Account" : "Sign In"}
          </Typography>

          <TextField
            label="Email"
            variant="outlined"
            fullWidth
            sx={{ mb: 2 }}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <TextField
            label="Password"
            type="password"
            variant="outlined"
            fullWidth
            sx={{ mb: 3 }}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {isRegistering ? (
            <>
              <Button
                variant="contained"
                fullWidth
                onClick={handleRegister}
                sx={{ mb: 2 }}
              >
                Register
              </Button>
              <Button onClick={() => setIsRegistering(false)}>
                Already have an account? Sign in
              </Button>
            </>
          ) : (
            <>
              <Button
                variant="contained"
                fullWidth
                onClick={handleSignIn}
                sx={{ mb: 2 }}
              >
                Sign In
              </Button>
              <Button onClick={() => setIsRegistering(true)}>
                Create new account
              </Button>
            </>
          )}
        </Paper>
      </Box>
    );
  }

  // ==============================
  // 📈 MAIN DASHBOARD (after login)
  // ==============================
  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f4f6f8" }}>
      {/* Top Bar */}
      <AppBar
        position="static"
        color="default"
        sx={{ boxShadow: "none", borderBottom: "1px solid #ddd" }}
      >
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          <Typography variant="h6">Company Logo</Typography>
          <Box display="flex" alignItems="center" gap={2}>
            <Typography variant="body2">Welcome, {user?.email}</Typography>
            <Button variant="text" onClick={handleLogout}>
              Logout
            </Button>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Main Dashboard */}
      <Box p={4}>
        <Typography variant="h5" fontWeight="bold" mb={3}>
          Your Dashboard
        </Typography>

        <Grid container spacing={3}>
          {/* Left Side - Watchlist */}
          <Grid item xs={12} md={3}>
            <Paper sx={{ p: 3 }}>
              <Typography variant="h6" mb={2}>
                Watchlist
              </Typography>

              {/* Search bar */}
              <TextField
                label="Search watchlist"
                variant="outlined"
                fullWidth
                size="small"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                sx={{ mb: 2 }}
              />

              {/* Add new stock */}
              <Box display="flex" gap={1} mb={2}>
                <TextField
                  label="Add symbol"
                  variant="outlined"
                  size="small"
                  value={newSymbol}
                  onChange={(e) => setNewSymbol(e.target.value)}
                  sx={{ flexGrow: 1 }}
                />
                <Button
                  variant="contained"
                  onClick={() => addToWatchlist(newSymbol)}
                  disabled={!newSymbol.trim()}
                >
                  Add
                </Button>
              </Box>

              {/* Watchlist display */}
              {filteredSymbols.length > 0 ? (
                filteredSymbols.map((sym) => (
                  <Box
                    key={sym}
                    display="flex"
                    alignItems="center"
                    justifyContent="space-between"
                    sx={{
                      mb: 1,
                      "&:hover": {
                        backgroundColor: "#f0f0f0",
                        borderRadius: 1,
                      },
                      p: 0.5,
                    }}
                  >
                    <Typography
                      variant="body2"
                      sx={{
                        cursor: "pointer",
                        color:
                          selectedSymbol === sym ? "primary.main" : "inherit",
                      }}
                      onClick={() => setSelectedSymbol(sym)}
                    >
                      {sym}
                    </Typography>
                    <IconButton
                      size="small"
                      onClick={() => removeFromWatchlist(sym)}
                    >
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </Box>
                ))
              ) : (
                <Typography variant="body2" color="text.secondary">
                  No stocks found
                </Typography>
              )}
            </Paper>
          </Grid>

          {/* Right Side - Stock Widget */}
          <Grid item xs={12} md={9}>
            <Paper sx={{ p: 3, minHeight: "300px", bgcolor: "#fff" }}>
              {selectedSymbol ? (
                <StockWidget symbol={selectedSymbol} alertPrice={200} />
              ) : (
                <Typography>Select a stock to view details</Typography>
              )}
            </Paper>
          </Grid>
        </Grid>
      </Box>

      {/* Footer */}
      <Box mt={6} py={2} textAlign="center" bgcolor="#e0e0e0">
        <Typography variant="body2">Footer</Typography>
      </Box>
    </Box>
  );
}

export default App;
