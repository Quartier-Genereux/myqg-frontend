import { useMemoSheets } from "./useMemoSheets";

export function useLastMemo() {
  const { data, loading } = useMemoSheets();
  if (loading) return { data: null, loading: true };
  return {
    data: data.length > 0 ? data[data.length - 1] : null,
    loading: false,
  };
}
