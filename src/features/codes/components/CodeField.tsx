import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import IconButton from "@mui/material/IconButton";
import { Eye, EyeOff, PenLine } from "lucide-react";
import { useRef, useState, type ComponentProps } from "react";
import type { CodeI } from "../schemas/Code";

type Props = Pick<CodeI, "code" | "titre" | "documentId"> &
  Omit<
    ComponentProps<typeof TextField>,
    "slotProps" | "value" | "variant" | "type" | "id" | "label"
  > &
  (
    | {
        showEdit?: false;
        onEdit?: () => void;
      }
    | {
        showEdit: true;
        onEdit: () => void;
      }
  );
const VISIBILITY_TTME = 5000;

const preventDefault = (event: React.MouseEvent<HTMLButtonElement>) => {
  event.preventDefault();
};

export function CodeField({
  code,
  titre,
  documentId,
  onEdit,
  showEdit,
  ...props
}: Props) {
  const timeoutRef = useRef<number | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const handleClickShowPassword = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setShowPassword(!showPassword);
    if (!showPassword) {
      timeoutRef.current = setTimeout(
        () => setShowPassword(false),
        VISIBILITY_TTME,
      );
    }
  };
  return (
    <TextField
      id={`${documentId}-input`}
      type={showPassword ? "text" : "password"}
      variant="standard"
      value={code}
      slotProps={{
        input: {
          endAdornment: (
            <InputAdornment position="end">
              {showEdit && (
                <IconButton
                  aria-label={"éditer le code"}
                  onClick={onEdit}
                  onMouseDown={preventDefault}
                  onMouseUp={preventDefault}
                >
                  <PenLine size={20} />
                </IconButton>
              )}
              <IconButton
                aria-label={showPassword ? "cacher le code" : "montrer le code"}
                onClick={handleClickShowPassword}
                onMouseDown={preventDefault}
                onMouseUp={preventDefault}
                edge="end"
              >
                {showPassword ? <EyeOff /> : <Eye />}
              </IconButton>
            </InputAdornment>
          ),
        },
      }}
      label={titre}
      {...props}
    />
  );
}
