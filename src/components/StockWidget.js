// src/components/StockWidget.js
import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { Box, Typography, CircularProgress, Alert, Divider } from "@mui/material";
import useFinnhubSocket from "../hooks/useFinnhubSocket";

const API_KEY = process.env.REACT_APP_FINNHUB_API_KEY || "d3klau1r01qp3ucok6ngd3klau1r01qp3ucok6o0";

const StockWidget = ({ symbol, alertPrice }) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [flash, setFlash] = useState("");
  const [alertTriggered, setAlertTriggered] = useState(false);

  // 🔹 Fetch initial snapshot
  useEffect(() => {
    const fetchStock = async () => {
      try {
        const res = await axios.get(
          `https://finnhub.io/api/v1/quote?symbol=${symbol}&token=${API_KEY}`
        );
        setData(res.data);
      } catch (error) {
        console.error("Error fetching stock:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchStock();
  }, [symbol]);

  // 🔹 Handle incoming WebSocket trade updates
  const handleTrade = useCallback((trade) => {
    setData((prev) => {
      const prevPrice = prev ? prev.c : trade.p;

      if (trade.p > prevPrice) setFlash("up");
      if (trade.p < prevPrice) setFlash("down");

      setTimeout(() => setFlash(""), 500);

      return { ...(prev || {}), c: trade.p };
    });
  }, []);

  // 🔹 Subscribe to Finnhub WebSocket updates
  useFinnhubSocket(symbol, handleTrade, API_KEY);

  // 🔹 Alert check
  useEffect(() => {
    if (data && alertPrice && !alertTriggered) {
      if (data.c >= alertPrice) {
        console.log(`🚨 ALERT: ${symbol} crossed ${alertPrice}`);
        setAlertTriggered(true);
      }
    }
  }, [data, alertPrice, symbol, alertTriggered]);

  // 🔹 UI
  if (loading) return <CircularProgress size={24} />;
  if (!data) return <Typography>No data available</Typography>;

  return (
    <Box mb={2} p={2} border="1px solid #ddd" borderRadius={2}>
      <Typography variant="h6">{symbol}</Typography>

      <Typography
        variant="h4"
        sx={{
          color: flash === "up" ? "green" : flash === "down" ? "red" : "text.primary",
          transition: "color 0.3s",
        }}
      >
        ${data.c?.toFixed(2)}
      </Typography>

      <Divider sx={{ my: 1 }} />

      <Typography variant="body2">Open: ${data.o?.toFixed(2)}</Typography>
      <Typography variant="body2">High: ${data.h?.toFixed(2)}</Typography>
      <Typography variant="body2">Low: ${data.l?.toFixed(2)}</Typography>
      <Typography variant="body2">Prev Close: ${data.pc?.toFixed(2)}</Typography>

      {alertTriggered && (
        <Alert severity="warning" sx={{ mt: 2 }}>
          🚨 {symbol} crossed your alert price of ${alertPrice}!
        </Alert>
      )}
    </Box>
  );
};

export default StockWidget;
