import Stack from "@mui/material/Stack";
import { Loader } from "../../../components/Loader";
import { useShift } from "../hooks/useShift";
import type { CreateShiftI, ShiftI } from "../schemas/Shift";
import Breadcrumbs from "@mui/material/Breadcrumbs";
import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";
import { useEffect, useState, type SubmitEvent } from "react";
import dayjs from "dayjs";
import { ShiftForm } from "./ShiftForm";
import { useUserRoles } from "../../auth/hooks/useUserRoles";
import { useUpdateShift } from "../hooks/useUpdateShift";
import { useNavigate } from "react-router";
import { Alert } from "@mui/material";

interface Props {
  shiftId: ShiftI["documentId"];
}

export function EditShift({ shiftId }: Props) {
  const { data: shift } = useShift(shiftId);
  const { data: userRoles } = useUserRoles();
  const navigate = useNavigate();

  const { mutateAsync, error } = useUpdateShift(shiftId);

  const [payload, setPayload] = useState<CreateShiftI | null>(null);

  useEffect(() => {
    if (!shift) return;
    setPayload({
      label: shift.label ?? "",
      date: dayjs(shift.startTime),
      startTime: dayjs(shift.startTime),
      endTime: dayjs(shift.endTime),
      requirements: shift.requirements.map((requirement) => ({
        id: requirement.id,
        minVolunteers: requirement.minVolunteers,
        maxVolunteers: requirement.maxVolunteers ?? undefined,
        role: requirement.role,
      })),
    });
  }, [shift]);

  const onSubmit = async (event: SubmitEvent) => {
    event.preventDefault();
    if (!payload) return;
    await mutateAsync(payload);
    navigate("/planning");
  };

  if (error) return <Alert severity="error">{error.message}</Alert>;

  if (!payload) return <Loader />;

  return (
    <Stack sx={{ gap: 3 }} component="form" onSubmit={onSubmit}>
      <Breadcrumbs aria-label="Fil d'ariane">
        <Link underline="hover" color="inherit" href="/planning">
          Planning
        </Link>
        <Typography sx={{ color: "text.primary" }}>
          {payload.label || "service"}
        </Typography>
      </Breadcrumbs>
      {userRoles ? (
        <ShiftForm
          payload={payload}
          setPayload={setPayload}
          userRoles={userRoles.data}
          submitLabel="Enregistrer"
        />
      ) : (
        <Loader />
      )}
    </Stack>
  );
}
