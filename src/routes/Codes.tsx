import Button from "@mui/material/Button";
import Link from "@mui/material/Link";
import Pagination from "@mui/material/Pagination";
import Skeleton from "@mui/material/Skeleton";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import { useState } from "react";

import type { PaginationI } from "../features/common/shemas/Pagination";
import { useAuth } from "../features/auth/AuthContext";
import { userHasRole } from "../features/auth/schemas/userHasRole";
import { Plus } from "lucide-react";
import { useCodes } from "../features/codes/hooks/useCodes";
import { CodesView } from "../features/codes/components/CodesView";

export function Codes() {
  const { user } = useAuth();
  const [pagination, setPagination] = useState<PaginationI>({
    page: 1,
    pageSize: 25,
  });
  const { data } = useCodes(pagination);
  return (
    <>
      <Stack
        sx={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Typography variant="h2">Codes</Typography>
        {user && userHasRole(user, "Codes") && (
          <Link
            href="/codes/create"
            component={Button}
            startIcon={<Plus size={20} />}
          >
            Ajouter
          </Link>
        )}
      </Stack>
      {data ? (
        <CodesView codes={data.data} />
      ) : (
        <Stack sx={{ gap: 0.125 }}>
          {Array.from({ length: 10 }).map((_value, index) => (
            <Skeleton variant="rounded" height={32} key={index} />
          ))}
        </Stack>
      )}
      {data && data.meta.pagination.pageCount > 1 ? (
        <Pagination
          count={data.meta.pagination.pageCount}
          page={data.meta.pagination.page}
          onChange={(_event, page) => setPagination({ ...pagination, page })}
          sx={{ justifyContent: "center" }}
        />
      ) : null}
    </>
  );
}
