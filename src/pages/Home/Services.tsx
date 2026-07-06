import { useState } from "react";
import {
  Box,
  Button,
  Flex,
  Grid,
  HStack,
  Text,
  VStack,
} from "@chakra-ui/react";

const services = [
  {
    id: 1,
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
      </svg>
    ),
    tag: "Critical",
    title: "Emergency Care",
    desc: "Round-the-clock trauma response, resuscitation, and critical stabilisation — fully equipped ER with on-call specialists.",
    highlights: ["24 / 7 Availability", "Trauma Unit", "Rapid Response"],
    accent: "#C0392B",
    bg: "#FEF2F2",
    tagBg: "#FECACA",
    tagColor: "#991B1B",
  },
  {
    id: 2,
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>
        <polyline points="8 12 10 14 16 8" />
      </svg>
    ),
    tag: "Specialist",
    title: "Cardiology",
    desc: "Advanced cardiac diagnostics, echocardiography, stress tests, and intervention — your heart health in expert hands.",
    highlights: ["ECG & Echo", "Angiography", "Cardiac ICU"],
    accent: "#4682A9",
    bg: "#EFF6FF",
    tagBg: "#DBEAFE",
    tagColor: "#1E40AF",
  },
  {
    id: 3,
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="12" cy="5" rx="9" ry="3"/>
        <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/>
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>
        <path d="M12 8v8M9 10l3-2 3 2"/>
      </svg>
    ),
    tag: "Specialist",
    title: "Neurology",
    desc: "Diagnosis and treatment of brain, spine, and nervous system conditions — from migraines to complex neurological disorders.",
    highlights: ["MRI Neuroimaging", "Epilepsy Care", "Stroke Unit"],
    accent: "#7C3AED",
    bg: "#F5F3FF",
    tagBg: "#EDE9FE",
    tagColor: "#5B21B6",
  },
  {
    id: 4,
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 8h1a4 4 0 010 8h-1"/>
        <path d="M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z"/>
        <line x1="6" y1="1" x2="6" y2="4"/>
        <line x1="10" y1="1" x2="10" y2="4"/>
        <line x1="14" y1="1" x2="14" y2="4"/>
      </svg>
    ),
    tag: "Surgical",
    title: "Orthopedics",
    desc: "Joint replacement, fracture care, sports injuries, and spine surgery — restoring mobility with precision.",
    highlights: ["Joint Replacement", "Arthroscopy", "Spine Surgery"],
    accent: "#059669",
    bg: "#ECFDF5",
    tagBg: "#D1FAE5",
    tagColor: "#065F46",
  },
  {
    id: 5,
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 00-3-3.87"/>
        <path d="M16 3.13a4 4 0 010 7.75"/>
      </svg>
    ),
    tag: "Family",
    title: "Pediatrics",
    desc: "Dedicated children's care from newborn to adolescent — vaccinations, growth monitoring, and paediatric specialists.",
    highlights: ["NICU", "Vaccination", "Child Nutrition"],
    accent: "#D97706",
    bg: "#FFFBEB",
    tagBg: "#FEF3C7",
    tagColor: "#92400E",
  },
  {
    id: 6,
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="2"/>
        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
      </svg>
    ),
    tag: "Diagnostics",
    title: "Radiology",
    desc: "MRI, CT scan, digital X-ray, and ultrasound — with same-day reports so your treatment begins without delay.",
    highlights: ["3T MRI", "CT Scan", "Same-day Reports"],
    accent: "#4682A9",
    bg: "#F0F9FF",
    tagBg: "#E0F2FE",
    tagColor: "#0C4A6E",
  },
  {
    id: 7,
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
    tag: "Oncology",
    title: "Cancer Care",
    desc: "Comprehensive cancer detection, chemotherapy, and palliative support — guided by a multidisciplinary oncology team.",
    highlights: ["Chemotherapy", "Tumour Board", "Palliative Care"],
    accent: "#DB2777",
    bg: "#FDF2F8",
    tagBg: "#FCE7F3",
    tagColor: "#9D174D",
  },
  {
    id: 8,
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>
      </svg>
    ),
    tag: "Maternity",
    title: "Maternity Care",
    desc: "Safe deliveries, prenatal classes, high-risk pregnancy management, and postnatal support for every new mother.",
    highlights: ["Labour Suite", "High-Risk OB", "Postnatal Care"],
    accent: "#749BC2",
    bg: "#F0F7FF",
    tagBg: "#DBEAFE",
    tagColor: "#1D4ED8",
  },
];

// ─── Service Card ─────────────────────────────────────────────────────────────

function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <Box
      position="relative"
      bg="white"
      borderRadius="16px"
      border="1px solid"
      borderColor={hovered ? `${service.accent}44` : "#E8EDF2"}
      p={6}
      cursor="pointer"
      overflow="hidden"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      boxShadow={hovered
        ? `0 12px 40px ${service.accent}18, 0 2px 8px rgba(0,0,0,0.04)`
        : "0 2px 8px rgba(0,0,0,0.04)"}
      transform={hovered ? "translateY(-4px)" : "translateY(0)"}
      transition="all 0.25s ease"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      {/* Subtle top accent line */}
      <Box
        position="absolute"
        top="0"
        left="0"
        right="0"
        h="3px"
        bg={hovered ? service.accent : "transparent"}
        borderRadius="16px 16px 0 0"
        transition="background 0.25s ease"
      />

      {/* Background wash on hover */}
      <Box
        position="absolute"
        inset="0"
        bg={service.bg}
        opacity={hovered ? 0.45 : 0}
        transition="opacity 0.25s ease"
        borderRadius="16px"
        zIndex={0}
      />

      <VStack align="flex-start" gap={4} position="relative" zIndex={1}>
        {/* Icon + Tag row */}
        <Flex justify="space-between" align="flex-start" w="100%">
          <Box
            w="52px"
            h="52px"
            borderRadius="12px"
            bg={hovered ? service.accent : service.bg}
            color={hovered ? "white" : service.accent}
            display="flex"
            alignItems="center"
            justifyContent="center"
            transition="all 0.25s ease"
            flexShrink={0}
          >
            {service.icon}
          </Box>

          <Box
            px={2.5}
            py={1}
            borderRadius="full"
            bg={service.tagBg}
            border="1px solid"
            borderColor={`${service.accent}22`}
          >
            <Text fontSize="9px" fontWeight="700" letterSpacing="0.12em" textTransform="uppercase" color={service.tagColor}>
              {service.tag}
            </Text>
          </Box>
        </Flex>

        {/* Title */}
        <Text
          fontSize="lg"
          fontWeight="700"
          color={hovered ? service.accent : "#1A2E3E"}
          lineHeight="1.2"
          transition="color 0.2s ease"
          letterSpacing="-0.01em"
        >
          {service.title}
        </Text>

        {/* Description */}
        <Text fontSize="sm" color="#6B7E8F" lineHeight="1.7" textAlign={"left"}>
          {service.desc}
        </Text>

        {/* Highlights */}
        <HStack gap={2} flexWrap="wrap">
          {service.highlights.map((h) => (
            <Box
              key={h}
              px={2.5}
              py={1}
              borderRadius="md"
              bg={hovered ? `${service.accent}10` : "#F4F7FA"}
              transition="background 0.2s ease"
            >
              <Text fontSize="10px" fontWeight="600" color={hovered ? service.accent : "#4A6170"} letterSpacing="0.04em">
                {h}
              </Text>
            </Box>
          ))}
        </HStack>

        {/* Learn more link */}
        <HStack
          gap={1}
          color={service.accent}
          opacity={hovered ? 1 : 0}
          transform={hovered ? "translateX(0)" : "translateX(-6px)"}
          transition="all 0.2s ease"
        >
          <Text fontSize="xs" fontWeight="700" letterSpacing="0.06em" textTransform="uppercase">
            Learn More
          </Text>
          <Text fontSize="xs">→</Text>
        </HStack>
      </VStack>
    </Box>
  );
}

// ─── Main Section ─────────────────────────────────────────────────────────────

export default function ServicesSection() {
  return (
    <Box
      as="section"
      bg="#F6F9FC"
      py={{ base: 16, md: 24 }}
      position="relative"
      overflow="hidden"
    >
      {/* Subtle background decoration */}
      <Box
        position="absolute"
        top="-120px"
        right="-120px"
        w="480px"
        h="480px"
        borderRadius="full"
        bg="radial-gradient(circle, rgba(145,200,228,0.1) 0%, transparent 70%)"
        zIndex={0}
      />
      <Box
        position="absolute"
        bottom="-80px"
        left="-80px"
        w="360px"
        h="360px"
        borderRadius="full"
        bg="radial-gradient(circle, rgba(70,130,169,0.07) 0%, transparent 70%)"
        zIndex={0}
      />

      <Box maxW="1200px" mx="auto" px={{ base: 6, md: 12 }} position="relative" zIndex={1}>

        {/* ── Section Header ── */}
        <VStack align="flex-start" gap={0} mb={14}>
          <HStack gap={3} mb={4}>
            <Box w="24px" h="2px" bg="#4682A9" borderRadius="full" />
            <Text
              fontSize="11px"
              fontWeight="700"
              letterSpacing="0.2em"
              textTransform="uppercase"
              color="#4682A9"
            >
              What We Treat
            </Text>
          </HStack>

          <Flex
            justify="space-between"
            align="flex-end"
            w="100%"
            flexWrap="wrap"
            gap={6}
          >
            <Box>
              <Text
                fontSize={{ base: "3xl", md: "5xl" }}
                fontWeight="800"
                color="#1A2E3E"
                lineHeight="1.05"
                letterSpacing="-0.025em"
              >
                Advanced Care,{" "}
                <Text as="span" color="#4682A9">
                  Every Speciality.
                </Text>
              </Text>
              <Text fontSize="md" color="#6B7E8F" mt={3} maxW="480px" lineHeight="1.7">
                From emergency response to complex surgery — our specialists bring
                city-level expertise to your doorstep.
              </Text>
            </Box>

            <Button
              h="46px"
              px={7}
              borderRadius="full"
              fontSize="sm"
              fontWeight="600"
              color="#4682A9"
              variant="outline"
              borderColor="#4682A944"
              flexShrink={0}
              _hover={{ bg: "#4682A910", borderColor: "#4682A9" }}
              transition="all 0.18s ease"
            >
              View All Services →
            </Button>
          </Flex>

          {/* Stats strip */}
          <HStack
            gap={0}
            mt={10}
            w="100%"
            borderRadius="12px"
            overflow="hidden"
            border="1px solid"
            borderColor="#E2EBF2"
            bg="white"
          >
            {[
              { value: "40+", label: "Specialists" },
              { value: "8", label: "Departments" },
              { value: "2000+", label: "Patients / Month" },
              { value: "NABH", label: "Accredited" },
            ].map(({ value, label }) => (
              <Box key={label} flex="1" py={4} px={6} textAlign="center">
                <Text fontSize={{ base: "xl", md: "2xl" }} fontWeight="800" color="#4682A9" lineHeight="1">
                  {value}
                </Text>
                <Text fontSize="11px" color="#8FA3B0" fontWeight="500" letterSpacing="0.08em" textTransform="uppercase" mt={1}>
                  {label}
                </Text>
              </Box>
            ))}
          </HStack>
        </VStack>

        {/* ── Cards Grid ── */}
        <Grid
          templateColumns={{
            base: "1fr",
            sm: "repeat(2, 1fr)",
            lg: "repeat(3, 1fr)",
            xl: "repeat(4, 1fr)",
          }}
          gap={5}
        >
          {services.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </Grid>

        {/* ── Bottom CTA strip ── */}
        <Box
          mt={14}
          p={8}
          borderRadius="16px"
          bgGradient="linear(135deg, #4682A9, #749BC2)"
          position="relative"
          overflow="hidden"
        >
          <Box
            position="absolute"
            right="-40px"
            top="-40px"
            w="200px"
            h="200px"
            borderRadius="full"
            bg="whiteAlpha.100"
          />
          <Box
            position="absolute"
            right="60px"
            bottom="-60px"
            w="160px"
            h="160px"
            borderRadius="full"
            bg="whiteAlpha.50"
          />
          <Flex
            align="center"
            justify="space-between"
            flexWrap="wrap"
            gap={6}
            position="relative"
            zIndex={1}
          >
            <VStack align="flex-start" gap={1}>
              <Text fontSize={{ base: "xl", md: "2xl" }} fontWeight="800" color="#1b3f5b" letterSpacing="-0.01em">
                Not sure which department you need?
              </Text>
              <Text fontSize="sm" color="#0D1F2D">
                Our care coordinators will guide you to the right specialist — free of charge.
              </Text>
            </VStack>
            <HStack gap={3} flexShrink={0}>
              <Button
                h="46px"
                px={7}
                borderRadius="full"
                fontSize="sm"
                fontWeight="700"
                bg="white"
                color="#4682A9"
                _hover={{ bg: "whiteAlpha.900", transform: "translateY(-1px)" }}
                _active={{ transform: "translateY(0)" }}
                transition="all 0.18s ease"
              >
                Talk to Us
              </Button>
              <Button
                h="46px"
                px={7}
                borderRadius="full"
                fontSize="sm"
                fontWeight="600"
                color="#193951"
                variant="outline"
                borderColor="whiteAlpha.400"
                _hover={{color:'white', bg: "#336184", borderColor: "whiteAlpha.700" }}
                transition="all 0.18s ease"
              >
                Book Appointment
              </Button>
            </HStack>
          </Flex>
        </Box>

      </Box>
    </Box>
  );
}
