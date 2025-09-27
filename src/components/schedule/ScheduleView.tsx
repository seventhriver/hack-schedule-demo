"use client";

import {
  DisplayEventTypes,
  Event,
  eventColorMap,
  EventType
} from "@/api/types";
import {
  Box,
  Button,
  Checkbox,
  Flex,
  Text,
  useColorModeValue
} from "@chakra-ui/react";
import { EventCard } from "./EventCard";
import { useMemo, useState } from "react";
import { format } from "date-fns";

export const ScheduleView = ({ events }: { events: Event[] }) => {
  const eventsByDay = useMemo(() => {
    const map = new Map<string, Event[]>();

    events.forEach((event) => {
      const dayKey = format(event.startTime * 1000, "eeee MM/dd"); // 'YYYY-MM-DD'
      console.log("day: ", dayKey);
      if (!map.has(dayKey)) map.set(dayKey, []);
      map.get(dayKey)!.push(event);
    });

    return map;
  }, [events]);

  const eventDays = useMemo(() => [...eventsByDay.keys()], [eventsByDay]);

  const [selectedDay, setSelectedDay] = useState<string>(eventDays[0] || "");
  const [visibleTypes, setVisibleTypes] = useState<Record<EventType, boolean>>(
    () => {
      const initial: Record<EventType, boolean> = {} as Record<
        EventType,
        boolean
      >;
      DisplayEventTypes.forEach((type) => (initial[type] = true));
      return initial;
    }
  );

  const todayEvents = useMemo(
    () => eventsByDay.get(selectedDay) ?? [],
    [eventsByDay, selectedDay]
  );

  const filteredEvents = useMemo(
    () => todayEvents.filter((event) => visibleTypes[event.eventType]),
    [todayEvents, visibleTypes]
  );

  const textColor = useColorModeValue(
    "chakra-body-text._light",
    "chakra-body-text._dark"
  );

  return (
    <Flex
      w="100%"
      h="100%"
      p={4}
      justifyContent="space-evenly"
      gap={6}
      flexDirection={{ base: "column", lg: "row" }}
    >
      <Box flex={1}>
        <Flex w="100%" h="fit-content" flexDirection="column">
          <Flex
            flexDirection="row"
            py={8}
            gap={4}
            display="flex"
            alignItems="space-around"
            justifyContent="space-around"
          >
            {eventDays.map((dayKey) => (
              <Button
                key={dayKey}
                onClick={() => setSelectedDay(dayKey)}
                colorScheme={selectedDay === dayKey ? "cyan" : "gray"}
              >
                {dayKey}
              </Button>
            ))}
          </Flex>
          <Flex
            flexDirection={{ base: "row", lg: "column" }}
            p={8}
            gap={4}
            display="flex"
            alignItems="space-around"
            justifyContent="space-around"
          >
            {Object.values(DisplayEventTypes).map((type) => (
              <Checkbox
                key={type}
                isChecked={visibleTypes[type]}
                size="lg"
                sx={{
                  ".chakra-checkbox__control[data-checked]": {
                    bg: `${eventColorMap[type]}`, // background when checked
                    borderColor: `${eventColorMap[type]}`
                  }
                }}
                onChange={() =>
                  setVisibleTypes((prev) => ({ ...prev, [type]: !prev[type] }))
                }
              >
                <Text color={"white"}>
                  {/* Capitalize */}
                  {type.charAt(0).toUpperCase() +
                    type.slice(1).toLowerCase()}{" "}
                </Text>
              </Checkbox>
            ))}
          </Flex>
        </Flex>
      </Box>
      <Box flex={2} h="inherit">
        <Flex w="100%" h="80vh" flexDirection="column">
          <Flex
            flexDirection="column"
            py={8}
            gap={4}
            display="flex"
            alignItems="center"
            justifyContent="flex-start"
            overflowY="auto"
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
            {filteredEvents.map((event) => (
              <EventCard key={event.eventId} event={event} />
            ))}
          </Flex>
        </Flex>
      </Box>
    </Flex>
  );
};
