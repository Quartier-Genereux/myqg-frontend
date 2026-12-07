import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import Stack from "@mui/material/Stack";
import type { EmbeddedVideoI } from "../schemas/Memo";
import TextField from "@mui/material/TextField";

interface Props {
  value: EmbeddedVideoI;
  onChange: (value: EmbeddedVideoI) => void;
}

export function MemoVideoField({ value, onChange }: Props) {
  return (
    <Stack
      sx={{
        flexDirection: { xs: "column", md: "row" },
        alignItems: { xs: "stretch", md: "center" },
        gap: 1,
      }}
    >
      <Select
        value={value.source}
        variant="standard"
        onChange={(event) => {
          onChange({ ...value, source: event.target.value });
        }}
      >
        <MenuItem value="youtube">Youtube</MenuItem>
        <MenuItem value="peertube">PeerTube</MenuItem>
      </Select>
      <TextField
        label={`ID de la vidéo`}
        variant="standard"
        value={value.videoId}
        onChange={(event) =>
          onChange({ ...value, videoId: event.currentTarget.value })
        }
      />
      {value.source === "peertube" && (
        <TextField
          label={`Nom de domaine`}
          helperText="Nom de domaine de l'instance PeerTube"
          variant="standard"
          value={value.domainName ?? ""}
          onChange={(event) =>
            onChange({ ...value, domainName: event.currentTarget.value })
          }
        />
      )}
    </Stack>
  );
}
/*<iframe
  title="Why Spanish Suburbs Look Nothing Like North American Sprawl"
  width="560"
  height="315"
  src="https://peer.tube/videos/embed/tK2deVHVSKdyzRSxkezwNM"
  style="border: 0px;"
  allow="fullscreen"
  sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
></iframe>;*/
