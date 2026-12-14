import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import type { CreateShiftI } from "../schemas/Shift";
import type { ReactNode } from "react";
import { DatePicker, TimePicker } from "@mui/x-date-pickers";
import dayjs from "dayjs";
import Stack from "@mui/material/Stack";
import type { PickerValue } from "@mui/x-date-pickers/internals";
import Typography from "@mui/material/Typography";
import type { RoleI } from "../../auth/schemas/User";
import { CreateRequirement } from "../../volunteer-requirements/components/CreateRequirement";

interface Props {
  payload: CreateShiftI;
  setPayload: (payload: CreateShiftI) => void;
  userRoles: RoleI[];
  submitLabel: ReactNode;
}

const today = dayjs();

export function ShiftForm({
  payload,
  setPayload,
  userRoles,
  submitLabel,
}: Props) {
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
    <>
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
                    userRoles.find(
                      (role) => !currentRoles.has(role.documentId),
                    ) ?? userRoles[0],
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
        {submitLabel}
      </Button>
    </>
  );
}
