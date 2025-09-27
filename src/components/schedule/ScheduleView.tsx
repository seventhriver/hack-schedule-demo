"use client";

import { Event } from "@/api/types";
import { Box, Flex, Text } from "@chakra-ui/react";
import { EventCard } from "./EventCard";

export const ScheduleView = ({ events }: { events: Event[] }) => {
  return (
    <Flex w="100%" h="80vh" border="3px solid teal" borderRadius="25px">
      <Flex
        flexDirection="column"
        pt={8}
        gap={4}
        display="flex"
        alignItems="center"
        justifyContent="center"
        overflowY="scroll"
        style={{
          maskImage:
            "linear-gradient(transparent 0%, black 2%, black 98%, transparent 100%)"
        }}
        css={{
          /* Hide scrollbar for Chrome, Safari, and Edge */
          "&::-webkit-scrollbar": {
            display: "none"
          },
          /* Hide scrollbar for Firefox */
          scrollbarWidth: "none",
          /* Hide scrollbar for IE/Edge */
          msOverflowStyle: "none"
        }}
      >
        {events.map((event) => (
          <EventCard key={event.eventId} event={event} />
        ))}
      </Flex>
    </Flex>
  );
};
