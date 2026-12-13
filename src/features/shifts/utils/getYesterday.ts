import { formatQueryDate } from "./formatQueryDate";

export function getYesterday(): string {
  const date = new Date();
  date.setDate(date.getDate() - 1);
  return formatQueryDate(date);
}
