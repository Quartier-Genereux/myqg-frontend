import { useState } from "react";

import Button from "@mui/material/Button";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import { useUpcomingShifts } from "../features/shifts/hooks/useShifts";
import { Plus } from "lucide-react";
import { userHasRole } from "../features/auth/schemas/userHasRole";
import { useAuth } from "../features/auth/AuthContext";
import type { PaginationI } from "../features/common/shemas/Pagination";
import Pagination from "@mui/material/Pagination";
import Skeleton from "@mui/material/Skeleton";
import { ShiftsTable } from "../features/shifts/components/ShiftsTable";
import { useAnimationsBetweenDates } from "../features/animations/hooks/useAllAnimations";

export function Planning() {
  const { user } = useAuth();
  const [pagination, setPagination] = useState<PaginationI>({
    pageSize: 25,
    page: 1,
  });
  const { data } = useUpcomingShifts(pagination);
  const shiftDateRange = data?.data.reduce(
    (acc: { min: null | Date; max: null | Date }, shift) => {
      if (acc.min === null || acc.min > shift.startTime) {
        acc.min = shift.startTime;
      }
      if (acc.max === null || acc.max < shift.endTime) {
        acc.max = shift.endTime;
      }
      return acc;
    },
    { min: null, max: null },
  ) ?? { min: null, max: null };
  const { data: animations } = useAnimationsBetweenDates({
    after: shiftDateRange.min,
    before: shiftDateRange.max,
  });
  console.log("animations", animations, shiftDateRange);
  return (
    <>
      <Stack
        sx={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Typography variant="h2">Créneaux bénévoles</Typography>
        {user && userHasRole(user, "Capitainerie") && (
          <Link
            href="/shift/create"
            component={Button}
            startIcon={<Plus size={20} />}
          >
            Ajouter
          </Link>
        )}
      </Stack>
      {data && (
        <ShiftsTable
          shifts={data.data}
          animations={animations}
          label="Tableau des créneaux bénévoles"
        />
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
    </>
  );
}
