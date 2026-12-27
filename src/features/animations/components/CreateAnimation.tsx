import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useState, type SubmitEvent } from "react";
import type {
  AnimationI,
  CreateAnimationI,
  PendingCreationAnimationPayload,
} from "../schemas/Animation";
import { useCreateAnimation } from "../hooks/useCreateAnimation";
import Breadcrumbs from "@mui/material/Breadcrumbs";
import Link from "@mui/material/Link";
import { AnimationTable } from "./AnimationTable";
import { AnimationForm } from "./AnimationForm";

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

  const createAnimation = useCreateAnimation();
  const [payload, setPayload] = useState<PendingCreationAnimationPayload>({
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

  return (
    <Stack sx={{ gap: 3 }} component="form" onSubmit={onSubmit}>
      <Breadcrumbs aria-label="Fil d'ariane">
        <Link underline="hover" color="inherit" href="/programmation">
          Programmation
        </Link>
        <Typography sx={{ color: "text.primary" }}>Création</Typography>
      </Breadcrumbs>

      <AnimationForm payload={payload} setPayload={setPayload} />

      <Button type="submit" variant="contained" sx={{ marginY: 3 }}>
        Créer l'animation
      </Button>
      {createdAnimations.length > 0 && (
        <AnimationTable animations={createdAnimations} />
      )}
    </Stack>
  );
}
