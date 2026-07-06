import { HStack, Text, VStack } from "@chakra-ui/react";
import { FaHospital } from "react-icons/fa";

export default function Logo() {
  return (
    <HStack gap={3}>
      <FaHospital
        size={40}
        color="#4682A9"
      />

      <VStack gap={0} align="start">
        <Text
          fontSize="2xl"
          fontWeight="700"
          color="#4682A9"
        >
          CarePlus
        </Text>

        <Text
          fontSize="xs"
          letterSpacing="4px"
          color="#749BC2"
        >
          HOSPITAL
        </Text>
      </VStack>
    </HStack>
  );
}