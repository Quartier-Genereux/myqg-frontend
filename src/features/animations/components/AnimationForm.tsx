import Stack from "@mui/material/Stack";
import type {
  CreateAnimationI,
  PendingCreationAnimationPayload,
} from "../schemas/Animation";
import { SelectAnimationCategory } from "./SelectAnimationCategory";
import TextField from "@mui/material/TextField";
import { DateTimePicker } from "@mui/x-date-pickers";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import { CreateRequirement } from "../../volunteer-requirements/components/CreateRequirement";
import { useUserRoles } from "../../auth/hooks/useUserRoles";
import { useAnimationCategories } from "../hooks/useAnimationCategories";
import type { PickerValue } from "@mui/x-date-pickers/internals";
import dayjs from "dayjs";

interface Props {
  payload: CreateAnimationI | PendingCreationAnimationPayload;
  setPayload: (payload: PendingCreationAnimationPayload) => void;
}

export function AnimationForm({ payload, setPayload }: Props) {
  const { data: userRoles } = useUserRoles();
  const { data: categories, loading: categoriesAreLoading } =
    useAnimationCategories();

  const setStartTime = (value: PickerValue) => {
    const startTime = dayjs(value);
    setPayload({
      ...payload,
      startTime,
    });
  };
  const setDefaultEndTime = (value: PickerValue) => {
    const startTime = dayjs(value);
    const newEndTime = startTime.clone().add(3, "hours");
    setPayload({
      ...payload,
      startTime,
      endTime:
        !payload.endTime || payload.endTime.diff(newEndTime) < 3600000
          ? newEndTime
          : payload.endTime,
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
      <Stack sx={{ flexDirection: "row", gap: 2, flexWrap: "wrap" }}>
        <SelectAnimationCategory
          options={categories}
          loading={categoriesAreLoading}
          onChange={(category) => setPayload({ ...payload, category })}
          value={payload.category}
          required
          sx={{ flex: "1 0 200px" }}
        />
        <TextField
          label={`Titre de l'évènement`}
          variant="standard"
          value={payload.title ?? ""}
          fullWidth
          sx={{ flex: "1 0 200px" }}
          onChange={(event) => {
            setPayload({
              ...payload,
              title: event.currentTarget.value,
            });
          }}
        />
      </Stack>
      <Stack sx={{ flexDirection: "row", gap: 2, flexWrap: "wrap" }}>
        <DateTimePicker
          label="Début de l'animation"
          value={payload.startTime}
          onChange={setStartTime}
          onAccept={setDefaultEndTime}
          disablePast
          sx={{ flex: "1 0 200px" }}
        />
        <DateTimePicker
          label="Fin de l'animation"
          value={payload.endTime}
          onChange={setEndTime}
          disablePast
          sx={{ flex: "1 0 200px" }}
        />
      </Stack>
      <Stack
        sx={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Typography variant="h3">Référent·es de l'animation</Typography>
        <Button
          variant="outlined"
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
                  maxVolunteers: 1,
                },
              ],
            });
          }}
        >
          Ajouter
        </Button>
      </Stack>
      {payload.requirements.length === 0 && (
        <Typography>Pas de référence requise</Typography>
      )}
      {payload.requirements.map((requirement, index) => (
        <CreateRequirement
          requirement={requirement}
          key={index}
          onChange={(newRequirement) => {
            const newRequirements = [...payload.requirements];
            newRequirements.splice(index, 1, newRequirement);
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
        />
      ))}
    </>
  );
}
