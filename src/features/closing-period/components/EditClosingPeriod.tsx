import Alert from "@mui/material/Alert";
import { useFetchClosingPeriod } from "../hooks/useFetchClosingPeriod";
import type {
  ClosingPeriodI,
  CreateClosingPeriodPayload,
} from "../schemas/ClosingPeriod";
import { Loader } from "../../../components/Loader";
import Stack from "@mui/material/Stack";
import Breadcrumbs from "@mui/material/Breadcrumbs";
import { useEffect, useState, type SubmitEvent } from "react";
import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import dayjs from "dayjs";
import { DatePicker } from "@mui/x-date-pickers";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import { ConfirmationModal } from "../../common/components/ConfirmationModal";
import { useUpdateClosingPeriod } from "../hooks/useUpdateClosingPeriod";
import { useDeleteClosingPeriod } from "../hooks/useDeleteClosingPeriod";
import { useNavigate } from "react-router";

interface Props {
  closingPeriodId: ClosingPeriodI["documentId"];
}

function getClosingPeriodLabel(closingPeriod: ClosingPeriodI) {
  if (closingPeriod.name) return closingPeriod.name;
  return `${closingPeriod.from.toLocaleDateString("fr-FR")} - ${closingPeriod.to.toLocaleDateString("fr-FR")}`;
}

export function EditClosingPeriod({ closingPeriodId }: Props) {
  const navigate = useNavigate();
  const { data: closingPeriod, error } = useFetchClosingPeriod(closingPeriodId);
  const { mutateAsync: updateClosingPeriod, isPending: mutationPending } =
    useUpdateClosingPeriod(closingPeriodId);
  const { mutateAsync: deleteClosingPerod, isPending: delationPending } =
    useDeleteClosingPeriod(closingPeriodId);

  const [payload, setPayload] = useState<null | CreateClosingPeriodPayload>(
    null,
  );
  const [displayDeleteConfirmModal, setDisplayDeleteConfirmModal] =
    useState(false);

  useEffect(() => {
    if (closingPeriod) {
      setPayload({
        name: closingPeriod.name || "",
        from: dayjs(closingPeriod.from),
        to: dayjs(closingPeriod.to),
      });
    }
  }, [closingPeriod]);

  const onSubmit = async (event: SubmitEvent) => {
    event.preventDefault();
    if (!payload) return;
    await updateClosingPeriod(payload);
    navigate("/closing-periods");
  };

  const onConfirmDeleteMemo = async () => {
    setDisplayDeleteConfirmModal(false);
    await deleteClosingPerod();
    navigate("/closing-periods");
  };

  if (error) return <Alert severity="error">{error.message}</Alert>;
  if (!payload) return <Loader />;

  return (
    <Stack sx={{ gap: 3 }} component="form" onSubmit={onSubmit}>
      <Breadcrumbs aria-label="Fil d'ariane">
        <Link underline="hover" color="inherit" href="/closing-periods">
          Périodes de fermeture
        </Link>
        {closingPeriod && (
          <Typography sx={{ color: "text.primary" }}>
            {getClosingPeriodLabel(closingPeriod)}
          </Typography>
        )}
      </Breadcrumbs>

      <TextField
        label={`Nom de la période`}
        variant="standard"
        value={payload.name}
        fullWidth
        margin="none"
        onChange={(event) => {
          setPayload({
            ...payload,
            name: event.currentTarget.value,
          });
        }}
      />

      <Stack sx={{ flexDirection: "row", gap: 2, flexWrap: "wrap" }}>
        <DatePicker
          label="Date du début"
          value={payload.from}
          sx={{ flex: "1 1 200px" }}
          slotProps={{
            textField: {
              required: true,
              variant: "standard",
              "aria-required": true,
            },
          }}
          onChange={(value) => setPayload({ ...payload, from: dayjs(value) })}
        />
        <DatePicker
          label="Date du fin"
          value={payload.to}
          sx={{ flex: "1 1 200px" }}
          slotProps={{
            textField: {
              required: true,
              variant: "standard",
              "aria-required": true,
            },
          }}
          onChange={(value) => setPayload({ ...payload, to: dayjs(value) })}
        />
      </Stack>

      <Button
        type="submit"
        variant="contained"
        sx={{ marginY: 3 }}
        disabled={mutationPending || delationPending}
      >
        {mutationPending ? (
          <CircularProgress
            aria-label="Enregistrement de la période…"
            size={20}
          />
        ) : (
          "Modifier la période"
        )}
      </Button>

      <Button
        type="button"
        variant="contained"
        color="error"
        sx={{ marginY: 3 }}
        disabled={mutationPending || delationPending}
        onClick={() => setDisplayDeleteConfirmModal(true)}
      >
        {delationPending ? (
          <CircularProgress
            aria-label="Suppression de la période de fermeture…"
            size={20}
          />
        ) : (
          "Supprimer la période de fermeture"
        )}
      </Button>

      {closingPeriod && (
        <ConfirmationModal
          title={`Confirmer la suppression de la période de fermeture ${getClosingPeriodLabel(closingPeriod)}`}
          message={`Es-tu certain·e de vouloir supprimer la période de fermeture ${getClosingPeriodLabel(closingPeriod)} ? Cette opération ne pourra pas être annulée.`}
          open={displayDeleteConfirmModal}
          onConfirm={onConfirmDeleteMemo}
          onCancel={() => setDisplayDeleteConfirmModal(false)}
        />
      )}
    </Stack>
  );
}
