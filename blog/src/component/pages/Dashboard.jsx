import React from "react";
import { Box, Card, Typography, Grid } from "@mui/material";

const StatCard = ({ title, value }) => {
  return (
    <Card
      sx={{
        p: 2,
        display: "flex",
        alignItems: "center",
        borderRadius: 3,
        boxShadow: 3,
        width: "100%", // ensures card takes full width of Grid item
      }}
    >
      <Box
        sx={{
          width: 56,
          height: 56,
          minWidth: 56,
          minHeight: 56,
          borderRadius: "50%",
          border: "3px solid blue",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          mr: 2,
          flexShrink: 0, // icon box does not shrink
        }}
      >
        <span style={{ color: "gray", fontSize: 20 }}>↗</span>
      </Box>

      <Box>
        <Typography variant="body2" color="text.secondary">
          {title}
        </Typography>
        <Typography variant="h6" fontWeight="bold">
          {value}
        </Typography>
      </Box>
    </Card>
  );
};

const Dashboard = () => {
  const cards = [
    { title: "Total Sales", value: "$560K" },
    { title: "New Users", value: "1.2K" },
    { title: "Revenue", value: "$120K" },
    { title: "Orders", value: "345" },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Dashboard
      </Typography>

      <Grid container spacing={2}>
        {cards.map((card, index) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
            <StatCard title={card.title} value={card.value} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Dashboard;
