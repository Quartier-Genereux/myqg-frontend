import Alert from "@mui/material/Alert";
import { useAnimation } from "../hooks/useAnimation";
import type {
  AnimationI,
  CreateAnimationI,
  PendingCreationAnimationPayload,
} from "../schemas/Animation";
import { useEffect, useState, type SubmitEvent } from "react";
import { Loader } from "../../../components/Loader";
import dayjs from "dayjs";
import Stack from "@mui/material/Stack";
import Breadcrumbs from "@mui/material/Breadcrumbs";
import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import { AnimationForm } from "./AnimationForm";
import { useUpdateAnimation } from "../hooks/useUpdateAnimation";
import { useNavigate } from "react-router";
import { useDeleteAnimation } from "../hooks/useDeleteAnimation";
import { ConfirmationModal } from "../../common/components/ConfirmationModal";

interface Props {
  animationId: AnimationI["documentId"];
}

function payloadIsReady(
  payload: PendingCreationAnimationPayload | null,
): payload is CreateAnimationI {
  if (!payload) return false;
  if (!payload.endTime) return false;
  if (!payload.startTime) return false;
  return true;
}

export function EditAnimation({ animationId }: Props) {
  const { data: animation, error } = useAnimation(animationId);

  const [payload, setPayload] =
    useState<PendingCreationAnimationPayload | null>(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const { mutateAsync } = useUpdateAnimation(animationId);
  const { mutateAsync: deleteAnimation } = useDeleteAnimation(animationId);

  const navigate = useNavigate();

  useEffect(() => {
    if (animation) {
      setPayload({
        title: animation.title ?? "",
        category: animation.category,
        startTime: dayjs(animation.startTime),
        endTime: dayjs(animation.endTime),
        requirements:
          animation.requirements?.map((requirement) => ({
            minVolunteers: requirement.minVolunteers,
            maxVolunteers: requirement.maxVolunteers ?? undefined,
            role: requirement.role,
          })) ?? [],
      });
    }
  }, [animation]);

  const onSubmit = async (event: SubmitEvent) => {
    event.preventDefault();
    if (!payloadIsReady(payload)) return;

    await mutateAsync(payload);
    navigate(`/programmation`);
  };

  const handleDelete = async () => {
    await deleteAnimation();
    navigate("/programmation");
  };

  if (error) return <Alert severity="error">{error.message}</Alert>;

  if (!payload) return <Loader />;

  return (
    <Stack sx={{ gap: 3 }} component="form" onSubmit={onSubmit}>
      <Breadcrumbs aria-label="Fil d'ariane">
        <Link underline="hover" color="inherit" href="/programmation">
          Programmation
        </Link>
        <Typography sx={{ color: "text.primary" }}>
          {payload.category?.name}
          {payload.title && <span>: {payload.title}</span>}
        </Typography>
      </Breadcrumbs>

      <AnimationForm payload={payload} setPayload={setPayload} />

      <Button type="submit" variant="contained" sx={{ marginY: 3 }}>
        Enregistrer
      </Button>

      <Button
        type="button"
        color="error"
        variant="contained"
        sx={{ marginY: 3 }}
        onClick={() => setShowDeleteModal(true)}
      >
        Supprimer l'animation
      </Button>

      <ConfirmationModal
        open={showDeleteModal}
        onConfirm={handleDelete}
        onCancel={() => setShowDeleteModal(false)}
        title={`Confirmer la suppression de l'animation ${animation?.category.name}: ${animation?.title} du ${animation?.startTime.toLocaleDateString(
          "fr-FR",
          {
            weekday: "long",
            day: "2-digit",
            month: "long",
            hour: "2-digit",
            minute: "2-digit",
          },
        )}`}
        message={`Cette opération ne pourra pas être annulée.`}
      />
    </Stack>
  );
}
