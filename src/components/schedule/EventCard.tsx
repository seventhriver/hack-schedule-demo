import { Event, eventColorMap } from "@/api/types";
import { Box, Flex, Text, useColorModeValue } from "@chakra-ui/react";
import { format } from "date-fns";

export const EventCard = ({ event }: { event: Event }) => {
  return (
    <Box
      w="80%"
      bg={useColorModeValue(
        "rgba(170, 170, 170, 0.7)",
        "rgba(100, 100, 100, 0.5)"
      )}
      h="fit-content"
      p={4}
      border="1px solid white"
      borderRadius="sm"
      pos="relative"
      clipPath="polygon(100% 0, 100% calc(100% - 25px), calc(100% - 25px) 100%, 0 100%, 0 0)"
      _before={{
        content: '""',
        pos: "absolute",
        inset: 1,
        border: "1px solid white",
        clipPath: "inherit", // reuse the same cut
        pointerEvents: "none"
      }}
      _after={{
        content: '""',
        position: "absolute",
        bottom: "-1px",
        right: "-41px",
        width: "65px",
        height: "615px",
        borderBottom: "1px solid white",
        transform: "rotate(-45deg)",
        transformOrigin: "bottom left",
        pointerEvents: "none"
      }}
    >
      {/* color bar */}
      <Box
        bg={eventColorMap[event.eventType]}
        w="10px"
        h="70%"
        top="-1px"
        left="-1px"
        pos="absolute"
        clipPath="polygon(100% 0, 100% calc(100% - 10px), 0 100%, 0 0)"
        borderTopLeftRadius="sm"
      />
      {/* content */}
      <Flex flexDirection="column" gap={2} mx={2}>
        <Text fontSize="lg" fontWeight="bold" pr={20}>
          {event.name}
        </Text>

        <Text>
          {format(event.startTime * 1000, "h:mm")} -{" "}
          {format(event.endTime * 1000, "h:mm")}
        </Text>
        <Text>{event.description}</Text>
      </Flex>
      {/* points */}
      <Box
        bg={eventColorMap[event.eventType]}
        pos="absolute"
        top={4}
        right={4}
        borderRadius="full"
        py={1}
        px={3}
      >
        <Text fontWeight="bold">{event.points} points</Text>
      </Box>
    </Box>
  );
};
