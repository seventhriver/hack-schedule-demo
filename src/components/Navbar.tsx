"use client";

import { ColorModeToggle } from "./ColorModeToggle";
import { Flex, Image, Link } from "@chakra-ui/react";

export const Navbar = () => {
  return (
    <Flex
      flexDirection="row"
      h="80px"
      justifyContent="space-between"
      alignItems="center"
      background="linear-gradient(180deg,rgba(0, 0, 0, 1) 20%, rgba(0, 0, 0, 0) 100%)"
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
