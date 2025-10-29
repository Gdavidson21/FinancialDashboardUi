// src/Dashboard.js
import React, { useState } from "react";
import StockWidget from "./components/StockWidget";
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

function Dashboard({ user, onLogout }) {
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

  // Add stock to watchlist
  const addToWatchlist = (symbol) => {
    const upperSymbol = symbol.trim().toUpperCase();
    if (!watchlist.includes(upperSymbol)) {
      setWatchlist([...watchlist, upperSymbol]);
    }
    setSelectedSymbol(upperSymbol);
    setNewSymbol("");
  };

  // Remove stock from watchlist
  const removeFromWatchlist = (symbol) => {
    setWatchlist(watchlist.filter((item) => item !== symbol));
    if (selectedSymbol === symbol) {
      setSelectedSymbol(null);
    }
  };

  // Filtered watchlist (search bar)
  const filteredSymbols = watchlist.filter((sym) =>
    sym.toLowerCase().includes(search.toLowerCase())
  );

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
          <Button variant="text" onClick={onLogout}>
            Logout
          </Button>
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

              {/* Search bar for filtering */}
              <TextField
                label="Search watchlist"
                variant="outlined"
                fullWidth
                size="small"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                sx={{ mb: 2 }}
              />

              {/* Add new stock input */}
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
                      "&:hover": { backgroundColor: "#f0f0f0", borderRadius: 1 },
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

export default Dashboard;
