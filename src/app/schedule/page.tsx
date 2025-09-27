// server-side

import { Event } from "@/api/types";
import { ScheduleView } from "@/components/schedule/ScheduleView";
import { Box, Flex, Text } from "@chakra-ui/react";

export default async function SchedulePage() {
  // fetch data server-side (pre-page-load) here

  const res = await fetch("https://adonix.hackillinois.org/event/ ", {
    cache: "no-store" // ensures fresh data every request
  });

  if (!res.ok) {
    throw new Error("Failed to fetch events");
  }

  const eventsData = await res.json();

  // return page layout component
  return <ScheduleView events={eventsData.events} />;
}
