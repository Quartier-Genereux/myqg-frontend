import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import { TimePicker } from "@mui/x-date-pickers";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";

import { useEffect, useState, type SubmitEvent } from "react";
import dayjs from "dayjs";
import { useUserRoles } from "../../auth/hooks/useUserRoles";
import { type ShiftI, type CreateShiftI } from "../schemas/Shift";
import type { PickerValue } from "@mui/x-date-pickers/internals";
import { CreateRequirement } from "../../volunteer-requirements/components/CreateRequirement";
import { useCreateShift } from "../hooks/useCreateShift";
import { ShiftsTable } from "./ShiftsTable";
import { Breadcrumbs, Link, TextField } from "@mui/material";

const today = dayjs();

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
    setPayload({ ...payload, startTime, endTime });
  };
  const setStartTime = (value: PickerValue) => {
    const startTime = dayjs(value);
    setPayload({
      ...payload,
      startTime,
    });
  };
  const setEndTime = (value: PickerValue) => {
    const endTime = dayjs(value);
    setPayload({
      ...payload,
      endTime,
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

      <TextField
        label={`Titre du créneau`}
        variant="standard"
        value={payload.label ?? ""}
        fullWidth
        onChange={(event) => {
          setPayload({
            ...payload,
            label: event.currentTarget.value,
          });
        }}
      />
      <DatePicker
        label="Date du créneau"
        value={payload.date}
        onChange={(value) => setPayload({ ...payload, date: dayjs(value) })}
        minDate={today}
      />
      <Stack sx={{ gap: 2, flexDirection: "row" }}>
        <TimePicker
          label="Début de créneau"
          value={payload.startTime}
          onChange={setStartTime}
        />
        <TimePicker
          label="Fin de créneau"
          value={payload.endTime}
          onChange={setEndTime}
        />
      </Stack>
      <Stack
        sx={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Typography variant="h3">Bénévoles requis·es</Typography>
        <Button
          onClick={() => {
            if (!userRoles) return;
            const currentRoles = new Set(
              payload.requirements.map((r) => r.role.documentId),
            );
            setPayload({
              ...payload,
              requirements: [
                ...payload.requirements,
                {
                  role:
                    userRoles.data.find(
                      (role) => !currentRoles.has(role.documentId),
                    ) ?? userRoles.data[0],
                  minVolunteers: 1,
                },
              ],
            });
          }}
        >
          Ajouter
        </Button>
      </Stack>
      {payload.requirements.map((requirement, index) => (
        <CreateRequirement
          requirement={requirement}
          onChange={(newRequiment) => {
            const newRequirements = [...payload.requirements];
            newRequirements.splice(index, 1, newRequiment);
            setPayload({
              ...payload,
              requirements: newRequirements,
            });
          }}
          onDelete={() => {
            setPayload({
              ...payload,
              requirements: [
                ...payload.requirements.slice(0, index),
                ...payload.requirements.slice(index + 1),
              ],
            });
          }}
          key={index}
        />
      ))}

      <Button type="submit" variant="contained" sx={{ marginY: 3 }}>
        Créer le créneau
      </Button>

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
