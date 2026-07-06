import {
  Box,
  Flex,
  Grid,
  GridItem,
  HStack,
  Link,
  Text,
  VStack,
  Input,
  Button,
} from "@chakra-ui/react";

// ─── Simple inline SVG icons (no extra dep) ──────────────────────────────────
const PhoneIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8 19.79 19.79 0 01.22 1.18 2 2 0 012.18 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.91a16 16 0 006.18 6.18l1.28-1.28a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
  </svg>
);

const MailIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
  </svg>
);

const MapPinIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
  </svg>
);

const ClockIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
  </svg>
);

const AlertIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
  </svg>
);

const FacebookIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>
  </svg>
);

const TwitterIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/>
  </svg>
);

const InstagramIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
);

const YoutubeIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 00-1.95 1.96A29 29 0 001 12a29 29 0 00.46 5.58A2.78 2.78 0 003.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 001.95-1.95A29 29 0 0023 12a29 29 0 00-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white"/>
  </svg>
);

// ─── Data ────────────────────────────────────────────────────────────────────

const quickLinks = [
  "About Us", "Our Doctors", "Services", "Facilities",
  "Patient Portal", "Insurance & Billing", "Careers", "News & Events",
];

const services = [
  "Emergency Care", "Cardiology", "Neurology", "Orthopedics",
  "Pediatrics", "Oncology", "Maternity Care", "Radiology",
];

// ─── Sub-components ──────────────────────────────────────────────────────────

function FooterHeading({ children }: { children: React.ReactNode }) {
  return (
    <VStack align="flex-start" gap={0} mb={5}>
      <Text
        fontSize="xs"
        fontWeight="700"
        letterSpacing="0.18em"
        textTransform="uppercase"
        color="#91C8E4"
      >
        {children}
      </Text>
      <Box w="28px" h="2px" bgGradient="linear(to-r, #91C8E4, #749BC2)" borderRadius="full" mt={1} />
    </VStack>
  );
}

function ContactRow({
  icon,
  label,
  value,
  href,
  highlight,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
  highlight?: boolean;
}) {
  return (
    <HStack gap={3} align="flex-start">
      <Box
        color={highlight ? "#91C8E4" : "#749BC2"}
        mt="2px"
        flexShrink={0}
      >
        {icon}
      </Box>
      <VStack align="flex-start" gap={0}>
        <Text fontSize="10px" letterSpacing="0.1em" textTransform="uppercase" color="#749BC2" fontWeight="600">
          {label}
        </Text>
        {href ? (
          <Link href={href} color={highlight ? "white" : "whiteAlpha.800"} fontSize="sm" fontWeight={highlight ? "700" : "400"} _hover={{ color: "#91C8E4" }} transition="color 0.15s">
            {value}
          </Link>
        ) : (
          <Text color={highlight ? "white" : "whiteAlpha.800"} fontSize="sm" fontWeight={highlight ? "700" : "400"}>
            {value}
          </Text>
        )}
      </VStack>
    </HStack>
  );
}

// ─── Main Footer ─────────────────────────────────────────────────────────────

export default function Footer() {
  return (
    <Box as="footer" bg="#0D1F2D" color="whiteAlpha.700">

      {/* ── Emergency Banner ─────────────────────────────────── */}
      <Box bgGradient="linear(135deg, #C0392B, #922B21)" py={3} px={8}>
        <Flex
          maxW="1200px"
          mx="auto"
          align="center"
          justify="space-between"
          flexWrap="wrap"
          gap={2}
        >
          <HStack gap={3}>
            <Box color="white" animation="pulse 1.5s infinite">
              <AlertIcon />
            </Box>
            <Text fontSize="sm" fontWeight="700" color="white" letterSpacing="0.05em">
              24 / 7 EMERGENCY SERVICES AVAILABLE
            </Text>
          </HStack>
          <HStack gap={6}>
            <Link href="tel:+911800000000" _hover={{ textDecoration: "none" }}>
              <HStack gap={2}>
                <Box color="red.200"><PhoneIcon /></Box>
                <Text fontSize="lg" fontWeight="800" color="white" letterSpacing="0.05em">
                  1800-000-0000
                </Text>
              </HStack>
            </Link>
            <Box h="20px" w="1px" bg="whiteAlpha.400" />
            <Text fontSize="xs" color="red.100" fontWeight="500">
              Ambulance: <Text as="span" fontWeight="700" color="white">108</Text>
            </Text>
          </HStack>
        </Flex>
      </Box>

      {/* ── Main Footer Body ──────────────────────────────────── */}
      <Box maxW="1200px" mx="auto" px={8} pt={14} pb={10}>
        <Grid
          templateColumns={{ base: "1fr", md: "repeat(2, 1fr)", lg: "2fr 1.2fr 1.2fr 1.6fr" }}
          gap={10}
        >

          {/* Col 1 — Brand + Contact */}
          <GridItem>
            <HStack gap={2} mb={1}>
              <Box w="6px" h="22px" borderRadius="full" bgGradient="linear(to-b, #91C8E4, #4682A9)" />
              <Text fontSize="lg" fontWeight="800" letterSpacing="0.12em" color="white" textTransform="uppercase">
                Uttara Care
              </Text>
            </HStack>
            <Text fontSize="9px" letterSpacing="0.3em" color="#749BC2" fontWeight="500" textTransform="uppercase" pl="14px" mb={5}>
              Advanced Healthcare
            </Text>

            <Text fontSize="sm" lineHeight="1.8" color="whiteAlpha.600" mb={7} maxW="280px">
              Committed to delivering compassionate, world-class medical care to every patient, every day.
            </Text>

            <VStack align="flex-start" gap={4}>
              <ContactRow icon={<PhoneIcon />} label="General Enquiry" value="+91 120 000 0000" href="tel:+9112000000000" />
              <ContactRow icon={<MailIcon />} label="Email Us" value="care@uttaracare.in" href="mailto:care@uttaracare.in" />
              <ContactRow icon={<MapPinIcon />} label="Address" value="Sector 12, Ghaziabad, Uttar Pradesh — 201009" />
              <ContactRow icon={<ClockIcon />} label="OPD Hours" value="Mon – Sat: 8:00 AM – 8:00 PM" />
            </VStack>
          </GridItem>

          {/* Col 2 — Quick Links */}
          <GridItem>
            <FooterHeading>Quick Links</FooterHeading>
            <VStack align="flex-start" gap={2.5}>
              {quickLinks.map((item) => (
                <Link
                  key={item}
                  href="#"
                  fontSize="sm"
                  color="whiteAlpha.700"
                  _hover={{ color: "#91C8E4", pl: "4px" }}
                  transition="all 0.15s ease"
                  display="flex"
                  alignItems="center"
                  gap={2}
                >
                  <Box w="4px" h="4px" borderRadius="full" bg="#4682A9" flexShrink={0} />
                  {item}
                </Link>
              ))}
            </VStack>
          </GridItem>

          {/* Col 3 — Services */}
          <GridItem>
            <FooterHeading>Our Services</FooterHeading>
            <VStack align="flex-start" gap={2.5}>
              {services.map((item) => (
                <Link
                  key={item}
                  href="#"
                  fontSize="sm"
                  color="whiteAlpha.700"
                  _hover={{ color: "#91C8E4", pl: "4px" }}
                  transition="all 0.15s ease"
                  display="flex"
                  alignItems="center"
                  gap={2}
                >
                  <Box w="4px" h="4px" borderRadius="full" bg="#4682A9" flexShrink={0} />
                  {item}
                </Link>
              ))}
            </VStack>
          </GridItem>

          {/* Col 4 — Newsletter + Accreditations */}
          <GridItem>
            <FooterHeading>Stay Informed</FooterHeading>
            <Text fontSize="sm" color="whiteAlpha.600" mb={4} lineHeight="1.7">
              Get health tips, updates, and appointment reminders straight to your inbox.
            </Text>

            <VStack gap={2} align="stretch" mb={8}>
              <Input
                placeholder="Your email address"
                size="sm"
                bg="whiteAlpha.50"
                border="1px solid"
                borderColor="whiteAlpha.200"
                borderRadius="md"
                color="white"
                _placeholder={{ color: "whiteAlpha.400" }}
                _focus={{ borderColor: "#91C8E4", boxShadow: "0 0 0 1px #91C8E4" }}
                h="40px"
                px={4}
                fontSize="sm"
              />
              <Button
                h="40px"
                borderRadius="md"
                fontSize="sm"
                fontWeight="600"
                letterSpacing="0.05em"
                color="white"
                bgGradient="linear(135deg, #4682A9, #749BC2)"
                _hover={{ bgGradient: "linear(135deg, #3a6e94, #5f8aad)", transform: "translateY(-1px)" }}
                _active={{ transform: "translateY(0)" }}
                transition="all 0.18s ease"
              >
                Subscribe
              </Button>
            </VStack>

            {/* Accreditation badges */}
            <FooterHeading>Accredited By</FooterHeading>
            <HStack gap={3} flexWrap="wrap">
              {["NABH", "NABL", "ISO 9001", "JCI"].map((badge) => (
                <Box
                  key={badge}
                  px={3}
                  py={1}
                  border="1px solid"
                  borderColor="whiteAlpha.200"
                  borderRadius="sm"
                  bg="whiteAlpha.50"
                >
                  <Text fontSize="10px" fontWeight="700" letterSpacing="0.12em" color="whiteAlpha.700">
                    {badge}
                  </Text>
                </Box>
              ))}
            </HStack>
          </GridItem>

        </Grid>
      </Box>


      {/* ── Bottom Bar ────────────────────────────────────────── */}
      <Box maxW="1200px" mx="auto" px={8} py={5}>
        <Flex
          align="center"
          justify="space-between"
          flexWrap="wrap"
          gap={4}
        >
          <Text fontSize="xs" color="whiteAlpha.400">
            © {new Date().getFullYear()} Uttara Care Hospital. All rights reserved.
          </Text>

          {/* Social icons */}
          <HStack gap={3}>
            {[
              { icon: <FacebookIcon />, label: "Facebook" },
              { icon: <TwitterIcon />, label: "Twitter" },
              { icon: <InstagramIcon />, label: "Instagram" },
              { icon: <YoutubeIcon />, label: "YouTube" },
            ].map(({ icon, label }) => (
              <Link
                key={label}
                href="#"
                aria-label={label}
                display="flex"
                alignItems="center"
                justifyContent="center"
                w="34px"
                h="34px"
                borderRadius="full"
                border="1px solid"
                borderColor="whiteAlpha.200"
                color="whiteAlpha.500"
                _hover={{ color: "#91C8E4", borderColor: "#91C8E4", bg: "whiteAlpha.50" }}
                transition="all 0.18s ease"
              >
                {icon}
              </Link>
            ))}
          </HStack>

          {/* Legal links */}
          <HStack gap={4} >
            {["Privacy Policy", "Terms of Use", "Disclaimer"].map((item) => (
              <Link key={item} href="#" fontSize="xs" color="whiteAlpha.400" _hover={{ color: "#91C8E4" }} transition="color 0.15s">
                {item}
              </Link>
            ))}
          </HStack>
        </Flex>
      </Box>

      {/* Bottom gradient accent */}
      <Box h="3px" bgGradient="linear(to-r, #4682A9, #91C8E4, #749BC2)" />
    </Box>
  );
}
