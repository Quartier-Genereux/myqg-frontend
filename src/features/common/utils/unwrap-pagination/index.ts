import type {
  QueryObserverSuccessResult,
  UseQueryResult,
} from "@tanstack/react-query";

export function filterSuccessQueryResult<T>(
  page: UseQueryResult<T>,
): page is QueryObserverSuccessResult<T> {
  return page.isSuccess && page.isEnabled;
}

export function pageIsLoading<T>(page: UseQueryResult<T>) {
  return page.isLoading;
}

export function mergePaginatedResponse<T>(
  acc: T[],
  page: QueryObserverSuccessResult<{ data: T[] }>,
): T[] {
  return [...acc, ...page.data.data];
}
