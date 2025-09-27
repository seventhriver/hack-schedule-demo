import { Event } from "@/api/types";
import { Box, Flex, Text } from "@chakra-ui/react";

export const EventCard = ({ event }: { event: Event }) => {
  return (
    <Box
      w="80%"
      bg="rgba(100, 100, 100, 0.5)"
      h="fit-content"
      p={4}
      border="1px solid white"
      borderRadius="2xl"
      pos="relative"

      // clipPath="polygon(100% 0, 100% calc(100%-25px), calc(100%-25px) 100%, 0 100%, 0 0)"
    >
      {/* color bar */}
      {/* <Flex flexDirection="row" w="100%" h="100%"> */}
      {/* <Box bg="pink.400" w="10px" h="80%" top={0} left={0} pos="absolute" /> */}
      <Flex flexDirection="column">
        <Text>{event.name}</Text>
        <Text>{event.startTime}</Text>
        <Text>{event.description}</Text>
      </Flex>
      {/* </Flex> */}
    </Box>
  );
};
