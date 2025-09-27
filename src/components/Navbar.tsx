"use client";

import Link from "next/link";
import { ColorModeToggle } from "./ColorModeToggle";
import { Box } from "@chakra-ui/react";

export const Navbar = () => {
    return (
        <Box display="flex" gap="1rem" p="1rem">
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/schedule">Schedule</Link>
            <ColorModeToggle />
        </Box>
    );
};