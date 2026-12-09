import { CircularProgress, Typography } from "@mui/material";
import Alert from "@mui/material/Alert";
import { useVolunteer } from "../hooks/useVolunteer";
import { useEffect, useRef } from "react";
import { useQueryClient } from "@tanstack/react-query";

export function VolunteerPendingActivation() {
  const { data } = useVolunteer();
  const previousState = useRef(data);
  const queryClient = useQueryClient();
  useEffect(() => {
    if (data?.isActive && !previousState.current?.isActive) {
      queryClient.invalidateQueries({ queryKey: ["me"] });
    }
    if (data?.roles.length !== previousState.current?.roles.length) {
      queryClient.invalidateQueries({ queryKey: ["me"] });
    }
    previousState.current = data;
  }, [queryClient, data]);
  console.log(data);
  return (
    <>
      <Typography variant="h2">Bienvenue {data?.firstName}</Typography>
      <Alert severity="info" icon={<CircularProgress size={20} />}>
        Ton profil doit être validé par un·e administrateur·rice pour pouvoir
        utiliser l'application.
      </Alert>
    </>
  );
}
