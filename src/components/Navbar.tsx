"use client";

import { ColorModeToggle } from "./ColorModeToggle";
import { Flex, Image, Link, useColorModeValue } from "@chakra-ui/react";

export const Navbar = () => {
  return (
    <Flex
      flexDirection="row"
      h="80px"
      justifyContent="space-between"
      alignItems="center"
      background={useColorModeValue(
        "linear-gradient(245deg, rgba(245, 245, 245, 1) 30%, rgba(245, 245, 245, 0) 80%)",
        "linear-gradient(180deg,rgba(0, 0, 0, 1) 20%, rgba(0, 0, 0, 0) 100%)"
      )}
    >
      <Flex flex={1}>
        <Image
          src="/hack-logo.png"
          alt="HackIllinois logo"
          h="60px"
          m={4}
          pos="absolute"
          top={0}
          left={0}
        />
      </Flex>
      <Flex flex={1} justifyContent="space-around" alignItems="center" gap={8}>
        <Link fontSize="lg" fontWeight="bold" href="/">
          Home
        </Link>
        <Link fontSize="lg" fontWeight="bold" href="/about">
          About
        </Link>
        <Link fontSize="lg" fontWeight="bold" href="/schedule">
          Schedule
        </Link>
        <ColorModeToggle />
      </Flex>
    </Flex>
  );
};
