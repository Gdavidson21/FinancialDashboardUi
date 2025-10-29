// src/scenes/dashboard/index.jsx
import { Box, Grid, Card, CardContent } from "@mui/material";
import Header from "../../components/Header";
import StockWidget from "../../components/StockWidget";

const Dashboard = () => {
  // ✅ List of stocks/ETFs you want to display
  const stockSymbols = ["AAPL", "TSLA", "SPY", "AMZN", "MSFT"];

  return (
    <Box m="20px">
      {/* Top Header */}
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Header title="DASHBOARD" subtitle="Welcome to your dashboard" />
      </Box>

      {/* Stock Widgets Section */}
      <Grid container spacing={3} mt={2}>
        {stockSymbols.map((symbol) => (
          <Grid item xs={12} sm={6} md={4} key={symbol}>
            <Card sx={{ borderRadius: 3, boxShadow: 3 }}>
              <CardContent>
                <StockWidget symbol={symbol} />
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Dashboard;
