// src/hooks/useFinnhubSocket.js
import { useEffect, useRef } from "react";

/**
 * Custom hook to subscribe to Finnhub WebSocket live trade updates.
 * Automatically reconnects on unexpected disconnection.
 */
export default function useFinnhubSocket(symbol, onTrade, apiKey) {
  const reconnectDelay = 5000; // ⏱ 5 seconds
  const socketRef = useRef(null);
  const reconnectTimeoutRef = useRef(null);

  useEffect(() => {
    if (!symbol || !apiKey) return;

    let isMounted = true;

    const connect = () => {
      if (!isMounted) return;

      // Create WebSocket connection
      const socket = new WebSocket(`wss://ws.finnhub.io?token=${apiKey}`);
      socketRef.current = socket;

      const subscribeMsg = JSON.stringify({ type: "subscribe", symbol });
      const unsubscribeMsg = JSON.stringify({ type: "unsubscribe", symbol });

      socket.addEventListener("open", () => {
        console.log(`✅ Connected to Finnhub WebSocket for ${symbol}`);
        socket.send(subscribeMsg);
      });

      socket.addEventListener("message", (event) => {
        try {
          const parsed = JSON.parse(event.data);
          if (parsed.type === "trade" && parsed.data?.length > 0) {
            parsed.data.forEach((trade) => onTrade(trade));
          }
        } catch (err) {
          console.error("WebSocket message error:", err);
        }
      });

      socket.addEventListener("close", (event) => {
        console.warn(`⚠️ WebSocket closed for ${symbol}`, event.code, event.reason);
        if (isMounted) {
          console.log(`⏳ Attempting to reconnect in ${reconnectDelay / 1000}s...`);
          reconnectTimeoutRef.current = setTimeout(connect, reconnectDelay);
        }
      });

      socket.addEventListener("error", (err) => {
        console.error("❌ WebSocket error:", err);
        socket.close(); // triggers reconnect
      });

      // Cleanup when component unmounts
      return () => {
        try {
          socket.send(unsubscribeMsg);
          socket.close();
        } catch (err) {
          console.warn("WebSocket cleanup error:", err);
        }
      };
    };

    // Start connection
    connect();

    return () => {
      isMounted = false;
      clearTimeout(reconnectTimeoutRef.current);
      if (socketRef.current) {
        try {
          socketRef.current.close();
        } catch (err) {
          console.warn("Cleanup error:", err);
        }
      }
    };
  }, [symbol, apiKey, onTrade]);
}
