import { extendTheme, ThemeConfig } from "@chakra-ui/react";

const config: ThemeConfig = {
  initialColorMode: "light", // "light" | "dark" | "system"
  useSystemColorMode: false,
};

const theme = extendTheme({ config });

export default theme;