import { useState } from "react";

import Timeline from "@mui/lab/Timeline";
import TimelineItem from "@mui/lab/TimelineItem";
import TimelineSeparator from "@mui/lab/TimelineSeparator";
import TimelineOppositeContent from "@mui/lab/TimelineOppositeContent";
import TimelineConnector from "@mui/lab/TimelineConnector";
import TimelineContent from "@mui/lab/TimelineContent";
import TimelineDot from "@mui/lab/TimelineDot";

import type { UserI } from "../../auth/schemas/User";
import type { PaginationI } from "../../common/shemas/Pagination";
import { useFetchUserEvents } from "../hooks/useFetchUserEvents";
import { Pagination, Stack, Typography } from "@mui/material";
import { useFetchUser } from "../hooks/useFetchUser";

interface Props {
  userId: UserI["documentId"];
}

export function UserDetails({ userId }: Props) {
  const { data: user } = useFetchUser(userId);
  const [pagination, setPagination] = useState<PaginationI>({
    page: 1,
    pageSize: 100,
  });
  const { data } = useFetchUserEvents({ userId }, pagination);

  if (!data) return null;

  return (
    <Stack sx={{ gap: 3 }}>
      <Typography variant="h2">{user?.user.username}</Typography>
      <Timeline>
        {data.data.map((event) => (
          <TimelineItem key={event.documentId}>
            <TimelineOppositeContent
              sx={{
                color: "text.secondary",
              }}
            >
              {event.createdAt.toLocaleDateString("fr-FR", {
                day: "2-digit",
                month: "2-digit",
                year: "2-digit",
                hour: "2-digit",
                minute: "2-digit",
              })}
            </TimelineOppositeContent>
            <TimelineSeparator>
              <TimelineDot />
              <TimelineConnector />
            </TimelineSeparator>
            <TimelineContent>{event.eventType}</TimelineContent>
          </TimelineItem>
        ))}
      </Timeline>

      {data ? (
        <Pagination
          count={data.meta.pagination.pageCount}
          page={data.meta.pagination.page}
          onChange={(_event, page) => setPagination({ ...pagination, page })}
          sx={{ justifyContent: "center" }}
        />
      ) : null}
    </Stack>
  );
}
