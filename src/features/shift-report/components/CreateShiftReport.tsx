import Breadcrumbs from "@mui/material/Breadcrumbs";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { useState, type SubmitEvent } from "react";
import type { CreateShiftReportPayload } from "../schemas/CreateShiftReport";
import { AmountField } from "../../../components/AmountField";
import { useCreateShiftReport } from "../hooks/useCreateShiftReport";
import Button from "@mui/material/Button";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import { Square } from "lucide-react";
import { useCreateStockReport } from "../hooks/useCreateStockReport";
import { useStockReports } from "../hooks/useStockReports";
import { LocalDate } from "../../common/components/LocalDate";
import type { ShiftI } from "../../shifts/schemas/Shift";

interface Props {
  shiftId?: ShiftI["documentId"];
}

export function CreateShiftReport({ shiftId }: Props) {
  console.log("shiftId", shiftId);
  const { mutateAsync: createShiftReport } = useCreateShiftReport(shiftId);
  const { mutateAsync: createStockReport } = useCreateStockReport(shiftId);

  const { data: currentStockReports } = useStockReports({ active: true });

  const [isPending, setIsPending] = useState(false);
  const [payload, setPayload] = useState<CreateShiftReportPayload>({
    deposedInSafeAmount: 0,
    comment: "",
  });
  const [stockReport, setStockReport] = useState<string[]>([""]);

  const onSubmit = async (event: SubmitEvent) => {
    setIsPending(true);
    event.preventDefault();
    const toCreateStockReport = stockReport.filter(
      (item) => item.trim() !== "",
    );

    await Promise.allSettled([
      createShiftReport(payload),
      ...toCreateStockReport.map((itemName) => createStockReport(itemName)),
    ]);

    setIsPending(false);
  };

  return (
    <Stack sx={{ gap: 3 }} component="form" onSubmit={onSubmit}>
      <Breadcrumbs aria-label="Fil d'ariane">
        <Link underline="hover" color="inherit" href="/reports">
          Rapports de service
        </Link>
        <Typography sx={{ color: "text.primary" }}>Création</Typography>
      </Breadcrumbs>

      <Stack sx={{ gap: 2, flexDirection: "row" }}>
        <AmountField
          label={`Montant déposé dans le coffre-fort`}
          required
          variant="standard"
          value={payload.deposedInSafeAmount}
          helperText="Total des € et des Graines."
          fullWidth
          disabled={isPending}
          onChange={(deposedInSafeAmount) => {
            setPayload({
              ...payload,
              deposedInSafeAmount,
            });
          }}
        />

        <TextField
          label={` Numéro de pochette déposée dans le coffre `}
          variant="standard"
          value={payload.envelopeNumber || null}
          fullWidth
          disabled={isPending}
          onChange={(event) => {
            setPayload({
              ...payload,
              envelopeNumber: parseInt(event.currentTarget.value),
            });
          }}
        />
      </Stack>

      <Stack sx={{ gap: 2, flexDirection: "row" }}>
        <AmountField
          label={`Montant de fond de caisse en début de service`}
          variant="standard"
          value={payload.cashFloatServiceStart ?? null}
          helperText="Total des € et des Graines."
          fullWidth
          disabled={isPending}
          onChange={(cashFloatServiceStart) => {
            setPayload({
              ...payload,
              cashFloatServiceStart,
            });
          }}
        />

        <AmountField
          label={`Montant de fond de caisse en fin de service`}
          variant="standard"
          value={payload.cashFloatServiceEnd ?? null}
          helperText="Total des € et des Graines."
          fullWidth
          disabled={isPending}
          onChange={(cashFloatServiceEnd) => {
            setPayload({
              ...payload,
              cashFloatServiceEnd,
            });
          }}
        />
      </Stack>
      <Stack>
        <Typography variant="h3" sx={{ marginTop: 2 }}>
          Produits bientôt ou déjà en rupture
        </Typography>

        <List dense sx={{ margin: 0 }}>
          {currentStockReports?.map((item) => (
            <ListItem key={item.documentId}>
              <ListItemIcon>
                <Square color="#999" />
              </ListItemIcon>
              <ListItemText
                id={`stock-report-${item.documentId}`}
                primary={
                  <TextField
                    variant="standard"
                    placeholder="Ginger beer"
                    sx={{ minWidth: 300 }}
                    value={item.itemName}
                    disabled
                    helperText={
                      <>
                        <span>Ajouté le </span>
                        <LocalDate date={item.createdAt} />
                      </>
                    }
                  />
                }
              />
            </ListItem>
          ))}
          {stockReport.map((item, index) => (
            <ListItem key={index}>
              <ListItemIcon>
                <Square />
                {/*<CheckBoxOutlineBlankIcon
                sx={{
                  color: "text.secondary",
                  padding: "9px",
                  marginLeft: "-12px",
                  boxSizing: "content-box",
                }}
              />*/}
              </ListItemIcon>
              <ListItemText
                id={`create-new-stock-report-${index}`}
                primary={
                  <TextField
                    variant="standard"
                    placeholder="Ginger beer"
                    disabled={isPending}
                    helperText={
                      index === 0 ? "Un produit par ligne" : undefined
                    }
                    sx={{ minWidth: 300 }}
                    value={item}
                    onChange={(event) => {
                      if (
                        index !== stockReport.length - 1 &&
                        event.currentTarget.value.trim() === ""
                      ) {
                        return setStockReport([
                          ...stockReport.slice(0, index),
                          ...stockReport.slice(index + 1),
                        ]);
                      }
                      setStockReport([
                        ...stockReport.slice(0, index),
                        event.currentTarget.value,
                        ...stockReport.slice(index + 1),
                        ...(index === stockReport.length - 1 &&
                        event.currentTarget.value.trim() !== ""
                          ? [""]
                          : []),
                      ]);
                    }}
                  />
                }
              />
            </ListItem>
          ))}
        </List>
      </Stack>

      <Button
        type="submit"
        variant="contained"
        sx={{ marginY: 3 }}
        disabled={isPending}
      >
        Créer le rapport
      </Button>
    </Stack>
  );
}
