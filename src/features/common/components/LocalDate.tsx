interface Props {
  date: Date;
}

export function LocalDate({ date }: Props) {
  return (
    <span>
      {date.toLocaleDateString("fr-FR", {
        weekday: "long",
        day: "2-digit",
        month: "long",
      })}
    </span>
  );
}
