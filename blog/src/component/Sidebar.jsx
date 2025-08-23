import * as React from "react";
import PropTypes from "prop-types";
import { createTheme } from "@mui/material/styles";
import DashboardCustomizeIcon from "@mui/icons-material/DashboardCustomize";
import { AppProvider } from "@toolpad/core/AppProvider";
import { DashboardLayout } from "@toolpad/core/DashboardLayout";
import { useColorScheme } from "@mui/material/styles";

import Box from "@mui/material/Box";
import Avatar from "@mui/material/Avatar";
import IconButton from "@mui/material/IconButton";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Tooltip from "@mui/material/Tooltip";
import Brightness4Icon from "@mui/icons-material/Brightness4";
import Brightness7Icon from "@mui/icons-material/Brightness7";

import CategoryTwoToneIcon from "@mui/icons-material/CategoryTwoTone";
import StyleIcon from "@mui/icons-material/Style";
import SettingsIcon from "@mui/icons-material/Settings";

import { Outlet, useNavigate, useLocation } from "react-router-dom";

const NAVIGATION = [
  {
    segment: "dashboard",
    title: "Dashboard",
    icon: <DashboardCustomizeIcon />,
  },
  { segment: "category", title: "Category", icon: <CategoryTwoToneIcon /> },
  { segment: "blog", title: "Blogs", icon: <DashboardCustomizeIcon /> ,children: [
      {
        segment: 'sales',
        title: 'Sales',
        icon: <DashboardCustomizeIcon />,
      },
      {
        segment: 'traffic',
        title: 'Traffic',
        icon: <DashboardCustomizeIcon />,
      },
    ],},
  { segment: "tags", title: "Tags", icon: <StyleIcon /> },
  { segment: "settings", title: "Settings", icon: <SettingsIcon /> },
];


const demoTheme = createTheme({
  cssVariables: { colorSchemeSelector: "data-toolpad-color-scheme" },
  colorSchemes: { light: true, dark: true },
  typography: {
    fontFamily: "Inter, sans-serif",
    fontWeightRegular: 400,
    fontWeightMedium: 500,
    fontWeightBold: 700,
    fontStyle: "normal",
  },
});

function ProfileMenu() {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  const navigate = useNavigate();

  const handleOpen = (event) => setAnchorEl(event.currentTarget);
  const handleClose = () => setAnchorEl(null);

  return (
    <>
      <IconButton onClick={handleOpen} size="small" sx={{ ml: 1 }}>
        <Avatar alt="User" src="https://i.pravatar.cc/300" />
      </IconButton>
      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        onClick={handleClose}
      >
        <MenuItem onClick={() => navigate("/profile")}>Profile</MenuItem>
        <MenuItem onClick={() => navigate("/settings")}>Settings</MenuItem>
        <MenuItem onClick={() => navigate("/logout")}>Logout</MenuItem>
      </Menu>
    </>
  );
}

function ToolbarActions() {
  const { mode, setMode } = useColorScheme();

  return (
    <Box sx={{ display: "flex", alignItems: "center" }}>
      <Tooltip title="Toggle light/dark theme">
        <IconButton
          sx={{ ml: 1 }}
          onClick={() => setMode(mode === "light" ? "dark" : "light")}
          color="inherit"
        >
          {mode === "dark" ? <Brightness7Icon /> : <Brightness4Icon />}
        </IconButton>
      </Tooltip>
      <ProfileMenu />
    </Box>
  );
}

function Sidebar(props) {
  const { window } = props;
  const navigate = useNavigate();
  const location = useLocation();

  const demoWindow = window !== undefined ? window() : undefined;

  return (
    <AppProvider
      navigation={NAVIGATION}
      branding={{
        logo: <img src="/vite.png" alt="logo" />,
        title: "Blog",
        homeUrl: "/dashboard",
      }}
      router={{
        pathname: location.pathname,
        searchParams: new URLSearchParams(location.search),
        navigate: (path) => navigate(path),
      }}
      theme={demoTheme}
      window={demoWindow}
    >
      <DashboardLayout
        slots={{
          toolbarActions: ToolbarActions,
        }}
      >
        <Outlet />
      </DashboardLayout>
    </AppProvider>
  );
}

Sidebar.propTypes = { window: PropTypes.func };

export default Sidebar;
