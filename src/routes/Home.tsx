import Container from "@mui/material/Container";
import { useUpcomingShifts } from "../features/shifts/hooks/useShifts";

export function Home() {
  const { data } = useUpcomingShifts();
  console.log("data", data);
  return (
    <Container>
      <h1>Coucou</h1>
    </Container>
  );
}
