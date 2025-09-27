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
  return (
    <Flex w="100%" h="100%" p={4} justifyContent="space-evenly" gap={6}>
      <Box flex={1}>
        <Text>left</Text>
      </Box>
      <Box flex={2} h="inherit">
        <ScheduleView events={eventsData.events} />
      </Box>
    </Flex>
  );
}
