interface Props {
  date: Date;
}

export function LocalTime({ date }: Props) {
  return (
    <span>
      {date.toLocaleTimeString("fr-FR", {
        hour: "2-digit",
        minute: "2-digit",
        timeZone: "UTC",
      })}
    </span>
  );
}
