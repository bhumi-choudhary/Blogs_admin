import React, { useEffect, useState } from "react";
import { CssVarsProvider, useColorScheme } from "@mui/joy/styles";
import Sheet from "@mui/joy/Sheet";
import CssBaseline from "@mui/joy/CssBaseline";
import Typography from "@mui/joy/Typography";
import FormControl from "@mui/joy/FormControl";
import FormLabel from "@mui/joy/FormLabel";
import Input from "@mui/joy/Input";
import Button from "@mui/joy/Button";
import Select from "@mui/joy/Select";
import Option from "@mui/joy/Option";

function ModeToggle() {
  const { mode, setMode } = useColorScheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <Select
      variant="soft"
      value={mode}
      onChange={(event, newMode) => setMode(newMode)}
      sx={{ width: 120, mb: 2 }}
    >
      <Option value="system">System</Option>
      <Option value="light">Light</Option>
      <Option value="dark">Dark</Option>
    </Select>
  );
}

const Login = () => {
  return (
    <CssVarsProvider>
      <CssBaseline />
      <Sheet
        sx={{
          width: 320,
          mx: "auto",
          my: 6,
          py: 4,
          px: 3,
          display: "flex",
          flexDirection: "column",
          gap: 2,
          borderRadius: "md",
          boxShadow: "lg",
        }}
        variant="outlined"
      >
        <ModeToggle />

        <Typography level="h4" component="h1" sx={{ textAlign: "center" }}>
          <b>Welcome Back!</b>
        </Typography>
        <Typography level="body-sm" sx={{ textAlign: "center" }}>
          Please sign in to continue
        </Typography>

        <FormControl>
          <FormLabel>Email</FormLabel>
          <Input name="email" type="email" placeholder="Enter your email" />
        </FormControl>

        <FormControl>
          <FormLabel>Password</FormLabel>
          <Input name="password" type="password" placeholder="••••••••" />
        </FormControl>

        <Button fullWidth sx={{ mt: 2 }}>
          Log in
        </Button>
      </Sheet>
    </CssVarsProvider>
  );
};

export default Login;
