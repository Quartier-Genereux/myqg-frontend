import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import { useState, type SubmitEvent } from "react";
import dayjs, { Dayjs } from "dayjs";
import { useUserRoles } from "../../auth/hooks/useUserRoles";
import type { PickerValue } from "@mui/x-date-pickers/internals";
import type { AnimationI, CreateAnimationI } from "../schemas/Animation";
import { useAnimationCategories } from "../hooks/useAnimationCategories";
import { SelectAnimationCategory } from "./SelectAnimationCategory";
import { CreateRequirement } from "../../volunteer-requirements/components/CreateRequirement";
import { useCreateAnimation } from "../hooks/useCreateAnimation";
import Breadcrumbs from "@mui/material/Breadcrumbs";
import Link from "@mui/material/Link";
import { AnimationTable } from "./AnimationTable";

const today = dayjs();

const sortAnimationsByDate = (a1: AnimationI, a2: AnimationI) => {
  const diff = a1.startTime.getTime() - a2.startTime.getTime();
  if (diff > 0) return 1;
  if (diff < 0) return -1;
  const diffEnd = a1.endTime.getTime() - a1.endTime.getTime();
  if (diffEnd > 0) return 1;
  if (diffEnd < 0) return -1;
  return 0;
};

export function CreateAnimation() {
  const [createdAnimations, setCreatedAnimation] = useState<AnimationI[]>([]);

  const { data: userRoles } = useUserRoles();
  const { data: categories, loading: categoriesAreLoading } =
    useAnimationCategories();

  const createAnimation = useCreateAnimation();
  const [payload, setPayload] = useState<
    Omit<CreateAnimationI, "startTime" | "endTime"> & {
      startTime: Dayjs | null;
      endTime: Dayjs | null;
    }
  >({
    title: "",
    category: null,
    startTime: null,
    endTime: null,
    requirements: [],
  });

  const onSubmit = async (event: SubmitEvent) => {
    event.preventDefault();
    if (payload.category && payload.startTime && payload.endTime) {
      const newAnimation = await createAnimation(payload as CreateAnimationI);
      const newAnimations = [...createdAnimations, newAnimation];
      newAnimations.sort(sortAnimationsByDate);
      setCreatedAnimation(newAnimations);

      setPayload({
        ...payload,
        title: "",
        category: null,
        startTime: payload.startTime.clone().add(1, "day"),
        endTime: payload.endTime.clone().add(1, "day"),
      });
    }
  };
  const setStartTime = (value: PickerValue) => {
    const startTime = dayjs(value);
    setPayload({
      ...payload,
      startTime,
    });
  };
  const setDefaultEndTime = (value: PickerValue) => {
    const startTime = dayjs(value);
    setPayload({
      ...payload,
      endTime: payload.endTime ?? startTime.clone().add(3, "hours"),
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
        <Link underline="hover" color="inherit" href="/animations">
          Animations
        </Link>
        <Typography sx={{ color: "text.primary" }}>Création</Typography>
      </Breadcrumbs>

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
          minDate={today}
          sx={{ flex: "1 0 200px" }}
        />
        <DateTimePicker
          label="Fin de l'animation"
          value={payload.endTime}
          onChange={setEndTime}
          minDate={today}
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

      <Button type="submit" variant="contained" sx={{ marginY: 3 }}>
        Créer l'animation
      </Button>
      {createdAnimations.length > 0 && (
        <AnimationTable animations={createdAnimations} />
      )}
    </Stack>
  );
}
