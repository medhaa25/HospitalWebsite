import {
  Box,
  Button,
  Flex,
  HStack,
  Text,
  VStack,
} from "@chakra-ui/react";

const navItems = [
  "Home",
  "Services",
  "Doctors",
  "Facilities",
  "Contact",
];

export default function Navbar() {
  return (
    <Box
      position="fixed"
      width="100vw"
      top="0"
      zIndex={1000}
      sx={{
        backdropFilter: "blur(16px) saturate(180%)",
        WebkitBackdropFilter: "blur(16px) saturate(180%)",
        background: "rgba(246, 244, 235, 0.72)",
        borderBottom: "1px solid rgba(145, 200, 228, 0.25)",
        boxShadow: "0 4px 32px rgba(70, 130, 169, 0.08)",
      }}
    >
      {/* Top Accent Line — thin, refined */}
      <Box
        h="3px"
        bgGradient="linear(to-r, #4682A9, #91C8E4, #749BC2)"
        opacity={0.9}
      />

      <Box maxW="100vw" mx="auto" px={10}>
        <Flex h="72px" align="center" justify="space-between">

          {/* Logo */}
          <VStack align="flex-start" gap={0} cursor="pointer" flexShrink={0}>
            <HStack gap={2} align="center">
              {/* Minimal icon mark */}
              <Box
                w="8px"
                h="28px"
                borderRadius="full"
                bgGradient="linear(to-b, #91C8E4, #4682A9)"
                flexShrink={0}
              />
              <Text
                fontSize="xl"
                fontWeight="800"
                letterSpacing="0.12em"
                color="#2C5F82"
                lineHeight="1"
                textTransform="uppercase"
              >
                Uttara Care
              </Text>
            </HStack>
            <Text
              fontSize="9px"
              letterSpacing="0.35em"
              color="#749BC2"
              fontWeight="500"
              textTransform="uppercase"
              pl="16px"
            >
              Advanced Healthcare
            </Text>
          </VStack>

          {/* Nav Links */}
          <HStack gap={1}>
            {navItems.map((item) => (
              <Box key={item} position="relative" role="group">
                <Button
                  variant="ghost"
                  color="#4A6F8A"
                  fontWeight="500"
                  fontSize="lg"
                  letterSpacing="0.04em"
                  px={4}
                  h="40px"
                  borderRadius="md"
                  _hover={{
                    color: "#2C5F82",
                    bg: "rgba(70, 130, 169, 0.08)",
                  }}
                  _active={{
                    bg: "rgba(70, 130, 169, 0.14)",
                  }}
                  transition="all 0.18s ease"
                >
                  {item}
                </Button>
                {/* Hover underline accent */}
                <Box
                  position="absolute"
                  bottom="4px"
                  left="50%"
                  transform="translateX(-50%)"
                  h="2px"
                  w="0"
                  borderRadius="full"
                  bg="#91C8E4"
                  transition="width 0.2s ease"
                  sx={{
                    "button:hover ~ &, button:focus ~ &": { w: "60%" },
                    "[role=group]:hover &": { w: "60%" },
                  }}
                />
              </Box>
            ))}
          </HStack>

          {/* CTA */}
          <HStack gap={3} flexShrink={0}>
            <Button
              variant="ghost"
              color="#4682A9"
              fontWeight="500"
              fontSize="sm"
              px={4}
              h="40px"
              borderRadius="md"
              _hover={{ bg: "rgba(70, 130, 169, 0.08)" }}
            >
              Emergency
            </Button>
            <Button
              h="40px"
              px={6}
              borderRadius="full"
              fontSize="sm"
              fontWeight="600"
              letterSpacing="0.03em"
              color="white"
              bgGradient="linear(135deg, #4682A9, #749BC2)"
              border="1px solid rgba(255,255,255,0.2)"
              boxShadow="0 2px 12px rgba(70, 130, 169, 0.35), inset 0 1px 0 rgba(255,255,255,0.15)"
              _hover={{
                bgGradient: "linear(135deg, #3a6e94, #5f8aad)",
                boxShadow: "0 4px 20px rgba(70, 130, 169, 0.45)",
                transform: "translateY(-1px)",
              }}
              _active={{
                transform: "translateY(0)",
                boxShadow: "0 2px 8px rgba(70, 130, 169, 0.3)",
              }}
              transition="all 0.18s ease"
            >
              Book Appointment
            </Button>
          </HStack>
        </Flex>
      </Box>
    </Box>
  );
}
