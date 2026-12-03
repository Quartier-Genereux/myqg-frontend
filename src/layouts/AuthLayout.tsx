import { Outlet } from "react-router";

import Avatar from "@mui/material/Avatar";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";

import { ShieldLock } from "lucide-react";
import backgroundImage from "../assets/auth-background.webp?url";
import { Loader } from "../components/Loader";
import { Suspense } from "react";

export function AuthLayout() {
  return (
    <Grid container>
      <Grid
        size={{ xs: 0, sm: 4, md: 7, lg: 9 }}
        sx={{
          backgroundImage: `url(${backgroundImage})`,
          backgroundRepeat: "no-repeat",
          backgroundColor: (t) =>
            t.palette.mode === "light"
              ? t.palette.grey[50]
              : t.palette.grey[900],
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      ></Grid>
      <Grid
        size={{ xs: 12, sm: 8, md: 5, lg: 3 }}
        component={Paper}
        elevation={6}
        square
      >
        <Stack
          sx={{
            alignItems: "center",
            direction: "col",
            justifyContent: "center",
            minHeight: "100vh",
            gap: 2,
          }}
        >
          <Avatar sx={{ m: 1, bgcolor: "primary.main" }}>
            <ShieldLock />
          </Avatar>
          <Suspense fallback={<Loader />}>
            <Outlet />
          </Suspense>
        </Stack>
      </Grid>
    </Grid>
  );
}
