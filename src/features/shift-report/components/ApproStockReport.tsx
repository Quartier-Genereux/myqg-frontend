import Typography from "@mui/material/Typography";
import { Loader } from "../../../components/Loader";
import { useStockReports } from "../hooks/useStockReports";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemIcon from "@mui/material/ListItemIcon";
import { Square, SquareCheckBig } from "lucide-react";
import ListItemText from "@mui/material/ListItemText";
import TextField from "@mui/material/TextField";
import { LocalDate } from "../../common/components/LocalDate";
import ListItemButton from "@mui/material/ListItemButton";
import { useUpdateStockReport } from "../hooks/useUpdateStockReport";
import { getOneWeekAgo } from "../utils/getOneWeekAgo";
import { useMemo } from "react";
import type { StockReportI } from "../schemas/StockReport";
import Alert from "@mui/material/Alert";

const sortByCreatedAt = (a: StockReportI, b: StockReportI) => {
  if (a.createdAt < b.createdAt) return -1;
  if (b.createdAt < a.createdAt) return 1;
  return 0;
};

export function ApproStockReport() {
  const { data: lastWeekStockReports } = useStockReports({
    after: getOneWeekAgo(),
  });
  const { data: activeStockReports } = useStockReports({ active: true });
  const { mutate, isPending } = useUpdateStockReport();

  const stockReports = useMemo(() => {
    return lastWeekStockReports
      .reduce(
        (acc, stockReport) => {
          if (acc.some((item) => item.documentId === stockReport.documentId))
            return acc;
          acc.push(stockReport);
          return acc;
        },
        [...activeStockReports],
      )
      .sort(sortByCreatedAt);
  }, [lastWeekStockReports, activeStockReports]);
  if (!stockReports)
    return (
      <>
        <Typography variant="h2">
          Produits bientôt ou déjà en rupture
        </Typography>
        <Loader />
      </>
    );
  return (
    <>
      <Typography variant="h2">Produits bientôt ou déjà en rupture</Typography>
      <List dense sx={{ margin: 0 }}>
        {stockReports.length === 0 && (
          <Alert severity="success">
            Aucun produit n'a été rapporté comme bientôt ou déjà en rupture.
          </Alert>
        )}
        {stockReports.map((item) => (
          <ListItem key={item.documentId}>
            <ListItemButton
              role="checkbox"
              aria-checked={!item.active}
              aria-labelledby={`stock-report-${item.documentId}`}
              disabled={isPending}
              onClick={() => {
                mutate({
                  stockReportId: item.documentId,
                  active: !item.active,
                });
              }}
              dense
            >
              <ListItemIcon>
                {item.active ? (
                  <Square color="#999" />
                ) : (
                  <SquareCheckBig color="#1cafaf" />
                )}
              </ListItemIcon>
              <ListItemText
                id={`stock-report-${item.documentId}`}
                primary={
                  <TextField
                    variant="standard"
                    placeholder="Ginger beer"
                    focused={false}
                    onFocus={(e) => e.currentTarget.blur()}
                    onClick={(e) => e.preventDefault()}
                    sx={{ minWidth: 300 }}
                    value={item.itemName}
                    aria-readonly
                    helperText={
                      <>
                        <span>Ajouté par </span>
                        <span>{item.volunteer.user.username}</span>
                        <span> le </span>
                        <LocalDate date={item.createdAt} />
                      </>
                    }
                  />
                }
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </>
  );
}
