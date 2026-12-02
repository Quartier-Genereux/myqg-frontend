import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import { TimePicker } from "@mui/x-date-pickers";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { useEffect, useState, type SubmitEvent } from "react";
import dayjs from "dayjs";
import { useUserRoles } from "../../auth/hooks/useUserRoles";
import type { CreateShiftI } from "../schemas/Shift";
import type { PickerValue } from "@mui/x-date-pickers/internals";
import { createShift } from "../api/createShift";
import { IconButton, Typography } from "@mui/material";
import { Trash } from "lucide-react";

const today = dayjs();

export function CreateShift() {
  const { data: userRoles } = useUserRoles();
  const [payload, setPayload] = useState<CreateShiftI>({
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

  const onSubmit = (event: SubmitEvent) => {
    event.preventDefault();
    createShift(payload);
  };
  const setStartTime = (value: PickerValue) => {
    const startTime = dayjs(value);
    setPayload({
      ...payload,
      startTime,
      endTime:
        startTime >= payload.endTime
          ? startTime.add(2, "hours")
          : payload.endTime,
    });
  };
  const setEndTime = (value: PickerValue) => {
    const endTime = dayjs(value);
    setPayload({
      ...payload,
      endTime,
      startTime:
        endTime <= payload.startTime
          ? endTime.add(-2, "hours")
          : payload.startTime,
    });
  };
  return (
    <Container component="form" onSubmit={onSubmit}>
      <Stack sx={{ gap: 2 }}>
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
          <Stack sx={{ gap: 2, flexDirection: "row" }} key={index}>
            <FormControl sx={{ flex: 1, minWidth: 100 }}>
              <InputLabel>Rôle</InputLabel>
              <Select
                label="Rôle"
                fullWidth
                variant="standard"
                value={requirement.role.documentId}
                onChange={(event) => {
                  const newRole =
                    typeof event.target.value === "string"
                      ? userRoles?.data.find(
                          (r) => r.documentId === event.target.value,
                        )
                      : event.target.value;
                  if (!newRole) return;
                  const newRequirements = [...payload.requirements];
                  newRequirements.splice(index, 1, {
                    ...requirement,
                    role: newRole,
                  });
                  setPayload({
                    ...payload,
                    requirements: newRequirements,
                  });
                }}
              >
                {userRoles?.data.map((userRole) => (
                  <MenuItem value={userRole.documentId}>
                    {userRole.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <TextField
              label={`Nombre minimum de GO`}
              variant="standard"
              type="number"
              required
              value={requirement.minVolunteers}
              onChange={(event) => {
                const newRequirements = [...payload.requirements];
                newRequirements.splice(index, 1, {
                  ...requirement,
                  minVolunteers: parseInt(event.currentTarget.value),
                });
                setPayload({
                  ...payload,
                  requirements: newRequirements,
                });
              }}
            />
            <TextField
              label={`Nombre maximum de GO`}
              variant="standard"
              type="number"
              value={requirement.maxVolunteers ?? null}
              onChange={(event) => {
                const newRequirements = [...payload.requirements];
                const maxVolunteers = parseInt(event.currentTarget.value);
                newRequirements.splice(index, 1, {
                  ...requirement,
                  maxVolunteers:
                    isNaN(maxVolunteers) || maxVolunteers <= 0
                      ? undefined
                      : maxVolunteers,
                });
                setPayload({
                  ...payload,
                  requirements: newRequirements,
                });
              }}
            />
            <IconButton
              onClick={() => {
                setPayload({
                  ...payload,
                  requirements: [
                    ...payload.requirements.slice(0, index),
                    ...payload.requirements.slice(index + 1),
                  ],
                });
              }}
            >
              <Trash />
            </IconButton>
          </Stack>
        ))}

        <Button type="submit">Créer le créneau</Button>
      </Stack>
    </Container>
  );
}
