import Breadcrumbs from "@mui/material/Breadcrumbs";
import Button from "@mui/material/Button";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { useState, type SubmitEvent } from "react";
import { useNavigate } from "react-router";
import CircularProgress from "@mui/material/CircularProgress";
import { useCreateClosingPeriod } from "../hooks/useCreateClosingPeriod";
import type { Dayjs } from "dayjs";
import type { CreateClosingPeriodPayload } from "../schemas/ClosingPeriod";
import { DatePicker } from "@mui/x-date-pickers";
import dayjs from "dayjs";

interface PendingPayload {
  name: string;
  from: Dayjs | null;
  to: Dayjs | null;
}

function isPayloadReady(
  payload: PendingPayload,
): payload is CreateClosingPeriodPayload {
  return !!payload.from && !!payload.to;
}

export function CreateClosingPeriod() {
  const navigate = useNavigate();
  const { mutateAsync: createClosingPeriod, isPending } =
    useCreateClosingPeriod();
  const [payload, setPayload] = useState<{
    name: string;
    from: Dayjs | null;
    to: Dayjs | null;
  }>({
    name: "",
    from: null,
    to: null,
  });

  const onSubmit = async (event: SubmitEvent) => {
    event.preventDefault();
    if (!isPayloadReady(payload)) return;
    await createClosingPeriod(payload);
    navigate("/closing-periods");
  };

  return (
    <Stack sx={{ gap: 3 }} component="form" onSubmit={onSubmit}>
      <Breadcrumbs aria-label="Fil d'ariane">
        <Link underline="hover" color="inherit" href="/closing-periods">
          Périodes de fermeture
        </Link>
        <Typography sx={{ color: "text.primary" }}>Création</Typography>
      </Breadcrumbs>

      <TextField
        label={`Nom de la période`}
        variant="standard"
        value={payload.name ?? ""}
        fullWidth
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
        disabled={isPending}
      >
        {isPending ? (
          <CircularProgress
            aria-label="Création de la période de fermeture…"
            size={20}
          />
        ) : (
          "Créer la fermeture"
        )}
      </Button>
    </Stack>
  );
}
