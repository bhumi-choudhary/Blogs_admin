import React from "react";
import { Box, Toolbar } from "@mui/material";

// import Header from "./component/Header";
import Sidebar from "./component/Sidebar";

const drawerWidth = 240;

const Layout = ({ children }) => {
  return (
    <Box sx={{ display: "flex" }}>
      {/* Header */}
      {/* <Header drawerWidth={drawerWidth} /> */}

      {/* Sidebar */}
      <Sidebar drawerWidth={drawerWidth} />

      {/* Main Content */}
      {/* <Box
        component="main"
        sx={{
          flexGrow: 1,
          bgcolor: "background.default",
          p: 3,
          ml: { sm: `${drawerWidth}px` }, // sidebar ke liye margin
          mt: 8, // header ke liye margin
        }}
      >
        <Toolbar />
        {children}
      </Box> */}
    </Box>
  );
};

export default Layout;
