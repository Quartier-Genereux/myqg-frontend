import Stack from "@mui/material/Stack";
import { Loader } from "../components/Loader";
import { useMemoSheets } from "../features/memo/hooks/useMemoSheets";
import Typography from "@mui/material/Typography";
import { useAuth } from "../features/auth/AuthContext";
import { userHasRole } from "../features/auth/schemas/userHasRole";
import Link from "@mui/material/Link";
import Button from "@mui/material/Button";
import { Pen, Plus } from "lucide-react";
import Skeleton from "@mui/material/Skeleton";
import Alert from "@mui/material/Alert";
import type { MemoSheetI, SheetCategoryI } from "../features/memo/schemas/Memo";
import { sortByOrder } from "../features/common/utils/string-rank";
import { API_URL } from "../apiClient";
import { IconButton } from "@mui/material";
import { useNavigate } from "react-router";

const getMemoLink = (memo: MemoSheetI) => {
  if (memo.file) {
    return `${API_URL}${memo.file.url}`;
  }
  if (memo.video) {
    if (memo.video.source === "youtube") {
      return `https://www.youtube.com/watch?v=${memo.video.videoId}`;
    } else {
      return `https://${memo.video.domainName}/w/${memo.video.videoId}`;
    }
  }
  return "#";
};

export function Memos() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { data: memos, loading } = useMemoSheets();
  const groupByCategory = memos.reduce(
    (
      acc: Record<
        SheetCategoryI["documentId"],
        SheetCategoryI & { memos: MemoSheetI[] }
      >,
      memo,
    ) => {
      if (!acc[memo.category.documentId]) {
        acc[memo.category.documentId] = {
          ...memo.category,
          memos: [memo],
        };
      } else {
        acc[memo.category.documentId].memos.push(memo);
      }
      return acc;
    },
    {},
  );
  const categories = Object.values(groupByCategory).sort(sortByOrder);

  if (loading) return <Loader />;

  return (
    <>
      <Stack
        sx={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Typography variant="h2">Fiches mémo</Typography>
        {user && userHasRole(user, "Capitainerie") && (
          <Link
            href="/memo/create"
            component={Button}
            startIcon={<Plus size={20} />}
          >
            Ajouter
          </Link>
        )}
      </Stack>
      {loading &&
        Array.from({ length: 10 }).map((_value, index) => (
          <Skeleton variant="rounded" height={32} key={index} />
        ))}
      {!loading && memos.length === 0 && (
        <Alert severity="info">Aucune fiche mémo n'a été créée</Alert>
      )}
      {categories.map((category) => (
        <Stack key={category.documentId} sx={{ gap: 1 }}>
          <Typography variant="h3">{category.title}</Typography>
          <Stack sx={{ gap: 1 }}>
            {category.memos.map((memo) => (
              <Stack
                sx={{
                  flexDirection: "row",
                  gap: 1,
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
                key={memo.documentId}
              >
                <Link href={getMemoLink(memo)} target="_blank">
                  {memo.title}
                </Link>
                {user && userHasRole(user, "Capitainerie") && (
                  <IconButton
                    edge="end"
                    onClick={() => navigate(`/memo/${memo.documentId}`)}
                  >
                    <Pen size={20} />
                  </IconButton>
                )}
              </Stack>
            ))}
          </Stack>
        </Stack>
      ))}
    </>
  );
}
