import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import { useEffect, useState, type SubmitEvent } from "react";
import dayjs from "dayjs";
import { useUserRoles } from "../../auth/hooks/useUserRoles";
import { type ShiftI, type CreateShiftI } from "../schemas/Shift";
import { useCreateShift } from "../hooks/useCreateShift";
import { ShiftsTable } from "./ShiftsTable";
import { Breadcrumbs, Link } from "@mui/material";
import { ShiftForm } from "./ShiftForm";
import { Loader } from "../../../components/Loader";

const sortShiftByStartTime = (s1: ShiftI, s2: ShiftI) => {
  const diff = s1.startTime.getTime() - s2.startTime.getTime();
  if (diff > 0) return 1;
  if (diff < 0) return -1;
  const diffEnd = s1.endTime.getTime() - s2.endTime.getTime();
  if (diffEnd > 0) return 1;
  if (diffEnd < 0) return -1;
  return 0;
};

export function CreateShift() {
  const [createdShifts, setCreatedShifts] = useState<ShiftI[]>([]);
  const createShift = useCreateShift();
  const { data: userRoles } = useUserRoles();
  const [payload, setPayload] = useState<CreateShiftI>({
    label: "",
    date: dayjs(),
    startTime: dayjs("2026-01-01T08:00:00Z"),
    endTime: dayjs("2026-01-01T12:00:00Z"),
    requirements: [],
  });

  useEffect(() => {
    if (userRoles && userRoles.data.length > 0) {
      setPayload((prevState) => ({
        ...prevState,
        requirements: [{ role: userRoles.data[0], minVolunteers: 1 }],
      }));
    }
  }, [userRoles]);

  const onSubmit = async (event: SubmitEvent) => {
    event.preventDefault();
    const response = await createShift(payload);
    const newShifts = [...createdShifts, response];
    newShifts.sort(sortShiftByStartTime);
    setCreatedShifts(newShifts);
    const startTime = payload.endTime.clone();

    const endTime = startTime
      .clone()
      .add(payload.endTime.diff(payload.startTime));
    setPayload({
      ...payload,
      startTime,
      endTime,
      date:
        startTime.date() !== payload.startTime.date()
          ? payload.date.clone().add(1, "day")
          : payload.date,
    });
  };

  return (
    <Stack sx={{ gap: 3 }} component="form" onSubmit={onSubmit}>
      <Breadcrumbs aria-label="Fil d'ariane">
        <Link underline="hover" color="inherit" href="/planning">
          Planning
        </Link>
        <Typography sx={{ color: "text.primary" }}>Création</Typography>
      </Breadcrumbs>

      {userRoles ? (
        <ShiftForm
          payload={payload}
          setPayload={setPayload}
          userRoles={userRoles.data}
          submitLabel="Créer le créneau"
        />
      ) : (
        <Loader />
      )}

      {createdShifts.length > 0 && (
        <ShiftsTable
          shifts={createdShifts}
          label="Tableau des créneaux bénévoles nouvellement créés"
          disableRegistration
        />
      )}
    </Stack>
  );
}
