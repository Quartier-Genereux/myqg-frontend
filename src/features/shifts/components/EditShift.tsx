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
import { Alert, Button } from "@mui/material";
import { ConfirmationModal } from "../../common/components/ConfirmationModal";
import { useDeleteShift } from "../hooks/useDeleteShift";

interface Props {
  shiftId: ShiftI["documentId"];
}

export function EditShift({ shiftId }: Props) {
  const { data: shift } = useShift(shiftId);
  const { data: userRoles } = useUserRoles();
  const navigate = useNavigate();

  const { mutateAsync, error } = useUpdateShift(shiftId);
  const { mutateAsync: deleteShift } = useDeleteShift(shiftId);

  const [payload, setPayload] = useState<CreateShiftI | null>(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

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

  const handleDelete = async () => {
    await deleteShift();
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
      <Button
        type="button"
        color="error"
        variant="contained"
        sx={{ marginY: 3 }}
        onClick={() => setShowDeleteModal(true)}
      >
        Supprimer le créneau
      </Button>

      <ConfirmationModal
        open={showDeleteModal}
        onConfirm={handleDelete}
        onCancel={() => setShowDeleteModal(false)}
        title={`Confirmer la suppression de du créneau du ${shift?.startTime.toLocaleDateString(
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
