import { Outlet } from "react-router";
import { Suspense } from "react";

import { Header } from "../components/Header/Header";
import { Loader } from "../components/Loader";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";

export function AppLayout() {
  return (
    <>
      <Header />
      <Container sx={{ marginTop: 2, marginBottom: 4 }}>
        <Suspense fallback={<Loader />}>
          <Stack sx={{ gap: 4 }}>
            <Outlet />
          </Stack>
        </Suspense>
      </Container>
    </>
  );
}
