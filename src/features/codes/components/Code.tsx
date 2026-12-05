import { useNavigate } from "react-router";
import type { CodeI } from "../schemas/Code";
import { CodeField } from "./CodeField";

interface Props {
  code: CodeI;
  enableEdition?: boolean;
}

export function Code({ code, enableEdition }: Props) {
  const navigate = useNavigate();

  return (
    <CodeField
      documentId={code.documentId}
      code={code.code}
      titre={code.titre}
      showEdit={enableEdition}
      onEdit={() => navigate(`/codes/${code.documentId}`)}
    />
  );
}
