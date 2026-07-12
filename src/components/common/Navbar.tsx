import { useState } from "react";
import {
  Box,
  Button,
  Flex,
  HStack,
  VStack,
  Text,
  IconButton,
  Image,
} from "@chakra-ui/react";
import Logo from "../../assets/logo.png"

const navItems = [
  "Home",
  "Services",
  "Doctors",
  "Facilities",
  "Contact",
];

const HamburgerIcon = (props) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" {...props}>
    <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const CloseIcon = (props) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" {...props}>
    <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const onOpen = () => setIsOpen(true);
  const onClose = () => setIsOpen(false);

  return (
    <Box
      position="fixed"
      width="100vw"
      padding="1rem"
      top="0"
      zIndex={1000}
      background="transparent"
    >
      <Box maxW="100vw" mx="auto" px={{ base: 4, sm: 6, md: 8, lg: 10 }}>
        <Flex  align="center" justify="space-between">

          {/* Logo */}
          <VStack align="flex-start" gap={0} cursor="pointer" flexShrink={0}>
            <HStack gap={2} align="center">
              <Box
                h={{ base: "52px", md: "88px" }}
                overflow="hidden"
                display="flex"
                alignItems="center"
              >
                <Image
                  src={Logo}
                  alt="Uttara Care"
                  h="100%"
                  w="auto"
                  objectFit="contain"
                />
              </Box>
            </HStack>
          </VStack>

          {/* Nav Links — desktop only */}
          <HStack gap={1} display={{ base: "none", lg: "flex" }}>
            {navItems.map((item) => (
              <Box key={item} position="relative" role="group">
                <Button
                  variant="ghost"
                  color="#1E2A6E"
                  fontWeight="500"
                  fontSize="lg"
                  letterSpacing="0.04em"
                  px={4}
                  h="40px"
                  borderRadius="md"
                  _hover={{
                    color: "#1E2A6E",
                    bg: "rgba(30, 42, 110, 0.08)",
                  }}
                  _active={{
                    bg: "rgba(30, 42, 110, 0.14)",
                  }}
                  transition="all 0.18s ease"
                >
                  {item}
                </Button>
                <Box
                  position="absolute"
                  bottom="4px"
                  left="50%"
                  transform="translateX(-50%)"
                  h="2px"
                  w="0"
                  borderRadius="full"
                  bg="#6B3FA0"
                  transition="width 0.2s ease"
                  css={{
                    "button:hover ~ &, button:focus ~ &": { width: "60%" },
                    "[role=group]:hover &": { width: "60%" },
                  }}
                />
              </Box>
            ))}
          </HStack>

          {/* CTA — desktop only */}
          <HStack gap={3} flexShrink={0} display={{ base: "none", lg: "flex" }}>
            <Button
              variant="ghost"
              color="#E4322E"
              fontWeight="600"
              fontSize="sm"
              px={4}
              h="40px"
              borderRadius="md"
              _hover={{ bg: "rgba(228, 50, 46, 0.08)" }}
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
              bgGradient="linear(135deg, #1E2A6E, #6B3FA0)"
              border="1px solid rgba(255,255,255,0.2)"
              boxShadow="0 2px 12px rgba(30, 42, 110, 0.35), inset 0 1px 0 rgba(255,255,255,0.15)"
              _hover={{
                bgGradient: "linear(135deg, #182258, #5a3486)",
                boxShadow: "0 4px 20px rgba(30, 42, 110, 0.45)",
                transform: "translateY(-1px)",
              }}
              _active={{
                transform: "translateY(0)",
                boxShadow: "0 2px 8px rgba(30, 42, 110, 0.3)",
              }}
              transition="all 0.18s ease"
            >
              Book Appointment
            </Button>
          </HStack>

          {/* Hamburger — mobile & tablet only */}
          <IconButton
            aria-label="Open menu"
            display={{ base: "flex", lg: "none" }}
            onClick={onOpen}
            color="#1E2A6E"
            bg="white"
            border="1px solid rgba(30, 42, 110, 0.12)"
            boxShadow="0 2px 10px rgba(30, 42, 110, 0.12)"
            borderRadius="full"
            w="44px"
            h="44px"
            minW="44px"
            _hover={{ bg: "rgba(30, 42, 110, 0.06)" }}
          >
            <HamburgerIcon />
          </IconButton>
        </Flex>
      </Box>

      {/* Backdrop */}
      <Box
        position="fixed"
        top="0"
        left="0"
        w="100vw"
        h="100vh"
        bg="rgba(30, 42, 110, 0.3)"
        opacity={isOpen ? 1 : 0}
        pointerEvents={isOpen ? "auto" : "none"}
        transition="opacity 0.25s ease"
        onClick={onClose}
        zIndex={1001}
      />

      {/* Mobile / Tablet Slide-in Panel */}
      <Box
        position="fixed"
        top="0"
        right="0"
        h="100vh"
        w={{ base: "82vw", sm: "360px" }}
        maxW="360px"
        bg="rgba(253, 253, 253, 0.98)"
        css={{
          backdropFilter: "blur(16px) saturate(180%)",
          WebkitBackdropFilter: "blur(16px) saturate(180%)",
        }}
        boxShadow="-8px 0 32px rgba(30, 42, 110, 0.18)"
        transform={isOpen ? "translateX(0)" : "translateX(100%)"}
        transition="transform 0.28s ease"
        zIndex={1002}
        overflowY="auto"
      >
        <Box h="3px" bgGradient="linear(to-r, #1E2A6E, #6B3FA0, #E4322E)" />

        <Flex
          align="center"
          justify="space-between"
          px={6}
          h="64px"
          borderBottom="1px solid rgba(30, 42, 110, 0.12)"
        >
          <HStack gap={2}>
            <Box
              w="8px"
              h="24px"
              borderRadius="full"
              bgGradient="linear(to-b, #6B3FA0, #1E2A6E)"
            />
          </HStack>
          <IconButton
            aria-label="Close menu"
            variant="ghost"
            color="#1E2A6E"
            onClick={onClose}
            _hover={{ bg: "rgba(30, 42, 110, 0.08)" }}
          >
            <CloseIcon />
          </IconButton>
        </Flex>

        <VStack align="stretch" gap={2} px={6} py={8}>
          {navItems.map((item) => (
            <Button
              key={item}
              variant="ghost"
              justifyContent="flex-start"
              color="#1E2A6E"
              fontWeight="500"
              fontSize="lg"
              letterSpacing="0.04em"
              h="48px"
              px={3}
              borderRadius="md"
              _hover={{
                color: "#6B3FA0",
                bg: "rgba(30, 42, 110, 0.08)",
              }}
              onClick={onClose}
            >
              {item}
            </Button>
          ))}

          <Box h="1px" bg="rgba(30, 42, 110, 0.15)" my={3} />

          <Button
            variant="ghost"
            justifyContent="flex-start"
            color="#E4322E"
            fontWeight="600"
            letterSpacing={1}
            fontSize="md"
            h="44px"
            px={3}
            borderRadius="md"
            _hover={{ bg: "rgba(228, 50, 46, 0.08)" }}
            onClick={onClose}
          >
            Emergency
          </Button>

          <Button
            h="48px"
            mt={2}
            borderRadius="full"
            fontSize="sm"
            fontWeight="600"
            letterSpacing="0.03em"
            color="white"
            bgGradient="linear(135deg, #1E2A6E, #6B3FA0)"
            border="1px solid rgba(255,255,255,0.2)"
            boxShadow="0 2px 12px rgba(30, 42, 110, 0.35), inset 0 1px 0 rgba(255,255,255,0.15)"
            _hover={{
              bgGradient: "linear(135deg, #182258, #5a3486)",
            }}
            onClick={onClose}
          >
            Book Appointment
          </Button>
        </VStack>
      </Box>
    </Box>
  );
}