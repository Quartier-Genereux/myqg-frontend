import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Link from "@mui/material/Link";
import Pagination from "@mui/material/Pagination";
import Skeleton from "@mui/material/Skeleton";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import { useState } from "react";

import { useAnimations } from "../features/animations/hooks/useAnimations";
import type { PaginationI } from "../features/common/shemas/Pagination";
import { AnimationTable } from "../features/animations/components/AnimationTable";
import { useAuth } from "../features/auth/AuthContext";
import { userHasRole } from "../features/auth/schemas/userHasRole";
import { Plus } from "lucide-react";

export function Animations() {
  const { user } = useAuth();
  const [pagination, setPagination] = useState<PaginationI>({
    page: 1,
    pageSize: 25,
  });
  const { data } = useAnimations(pagination);
  return (
    <Container sx={{ marginTop: 2 }}>
      <Stack sx={{ gap: 4 }}>
        <Stack
          sx={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Typography variant="h2">Créneaux bénévoles</Typography>
          {user && userHasRole(user, "Animation") && (
            <Link
              href="/animations/create"
              component={Button}
              startIcon={<Plus size={20} />}
            >
              Ajouter
            </Link>
          )}
        </Stack>
        {data ? (
          <AnimationTable animations={data.data} />
        ) : (
          <Stack sx={{ gap: 0.125 }}>
            {Array.from({ length: 10 }).map((_value, index) => (
              <Skeleton variant="rounded" height={32} key={index} />
            ))}
          </Stack>
        )}
        {data ? (
          <Pagination
            count={data.meta.pagination.pageCount}
            page={data.meta.pagination.page}
            onChange={(_event, page) => setPagination({ ...pagination, page })}
            sx={{ justifyContent: "center" }}
          />
        ) : (
          <Skeleton variant="rounded" height={32} />
        )}
      </Stack>
    </Container>
  );
}
