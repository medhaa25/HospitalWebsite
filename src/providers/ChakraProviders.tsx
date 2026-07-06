import { ChakraProvider } from "@chakra-ui/react";
import { system } from "../theme";

export function AppChakraProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ChakraProvider value={system}>
      {children}
    </ChakraProvider>
  );
}