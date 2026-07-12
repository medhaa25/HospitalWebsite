import { useState, useEffect, useCallback } from "react";
import { Box, Button, Flex, HStack, Text, VStack, Badge } from "@chakra-ui/react";

const slides = [
  {
    id: 1,
    eyebrow: "Advanced Care · Uttarakhand",
    headline: "City-Level\nCare,\nClose to Home.",
    sub: "World-class diagnostics, specialists, and ICU facilities — right here in your town. No more travelling hours for answers.",
    cta: "Book Appointment",
    ctaSecondary: "Our Services",
    stat: { value: "24/7", label: "Emergency Response" },
    tag: "Emergency Ready",
    accent: "#E4322E",
    light: "#1E2A6E",
    bgPattern: "radial-gradient(ellipse 80% 60% at 70% 50%, rgba(228,50,46,0.08) 0%, transparent 70%)",
  },
  {
    id: 2,
    eyebrow: "Specialist Doctors",
    headline: "Expert\nHands,\nNearby.",
    sub: "Cardiologists, neurologists, and orthopedic surgeons on-site — the specialists you used to travel cities for are now minutes away.",
    cta: "Meet Our Doctors",
    ctaSecondary: "Specialties",
    stat: { value: "40+", label: "Specialist Doctors" },
    tag: "Multi-Specialty",
    accent: "#1E2A6E",
    light: "#6B3FA0",
    bgPattern: "radial-gradient(ellipse 80% 60% at 70% 50%, rgba(30,42,110,0.08) 0%, transparent 70%)",
  },
  {
    id: 3,
    eyebrow: "Diagnostics & Imaging",
    headline: "Answers\nWithin\nHours.",
    sub: "MRI, CT scan, full-lab pathology, and digital X-ray — results the same day, so treatment starts without delay.",
    cta: "Book a Test",
    ctaSecondary: "Lab Services",
    stat: { value: "Same Day", label: "Lab Reports" },
    tag: "NABL Certified Lab",
    accent: "#6B3FA0",
    light: "#1E2A6E",
    bgPattern: "radial-gradient(ellipse 80% 60% at 70% 50%, rgba(107,63,160,0.08) 0%, transparent 70%)",
  },
  {
    id: 4,
    eyebrow: "Maternity & Child Care",
    headline: "Every\nNew Life,\nSafeguarded.",
    sub: "A fully equipped NICU, experienced obstetricians, and a dedicated pediatrics wing — so the smallest patients get the biggest care.",
    cta: "Maternity Packages",
    ctaSecondary: "Pediatrics",
    stat: { value: "2000+", label: "Safe Deliveries" },
    tag: "NABH Accredited",
    accent: "#1E2A6E",
    light: "#6B3FA0",
    bgPattern: "radial-gradient(ellipse 80% 60% at 70% 50%, rgba(30,42,110,0.08) 0%, transparent 70%)",
  },
];

// ─── Abstract Medical SVG Illustration (right side) ──────────────────────────

function SlideIllustration({ index, visible }: { index: number; visible: boolean }) {
  const illustrations = [
    // Slide 1 — Cross / Emergency
    <svg key="1" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="200" cy="200" r="180" stroke="#1E2A6E" strokeWidth="1" strokeDasharray="6 6" opacity="0.25" />
      <circle cx="200" cy="200" r="130" stroke="#8B5A9E" strokeWidth="1" opacity="0.2" />
      <rect x="170" y="100" width="60" height="200" rx="12" fill="#E4322E" opacity="0.12" />
      <rect x="100" y="170" width="200" height="60" rx="12" fill="#E4322E" opacity="0.12" />
      <rect x="178" y="108" width="44" height="184" rx="8" fill="#6B3FA0" opacity="0.22" />
      <rect x="108" y="178" width="184" height="44" rx="8" fill="#6B3FA0" opacity="0.22" />
      <circle cx="200" cy="200" r="30" fill="#E4322E" opacity="0.35" />
      <circle cx="200" cy="200" r="18" fill="#6B3FA0" opacity="0.6" />
      {[0,60,120,180,240,300].map((deg, i) => (
        <circle key={i} cx={200 + 155 * Math.cos((deg * Math.PI) / 180)} cy={200 + 155 * Math.sin((deg * Math.PI) / 180)} r="5" fill="#6B3FA0" opacity="0.45" />
      ))}
    </svg>,
    // Slide 2 — Heart / Cardio
    <svg key="2" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="200" cy="200" r="170" stroke="#6B3FA0" strokeWidth="1" strokeDasharray="4 8" opacity="0.25" />
      <path d="M200 290 C200 290 100 220 100 155 C100 120 130 100 165 110 C180 115 195 130 200 145 C205 130 220 115 235 110 C270 100 300 120 300 155 C300 220 200 290 200 290Z" fill="#1E2A6E" opacity="0.12" stroke="#6B3FA0" strokeWidth="1.5" opacity="0.35" />
      <path d="M200 270 C200 270 115 210 115 155 C115 128 140 112 168 122 C181 127 195 140 200 153 C205 140 219 127 232 122 C260 112 285 128 285 155 C285 210 200 270 200 270Z" fill="#8B5A9E" opacity="0.18" />
      <polyline points="120,200 150,200 165,170 185,230 205,185 220,215 235,200 280,200" stroke="#1E2A6E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.7" />
    </svg>,
    // Slide 3 — Microscope / Lab
    <svg key="3" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="200" cy="200" r="175" stroke="#6B3FA0" strokeWidth="1" strokeDasharray="3 9" opacity="0.3" />
      {[0,1,2,3,4,5,6,7].map((i) => (
        <circle key={i} cx={200 + 120 * Math.cos((i * 45 * Math.PI) / 180)} cy={200 + 120 * Math.sin((i * 45 * Math.PI) / 180)} r="8" fill="#6B3FA0" opacity={0.15 + i * 0.04} />
      ))}
      <circle cx="200" cy="200" r="70" stroke="#6B3FA0" strokeWidth="1.5" opacity="0.25" />
      <circle cx="200" cy="200" r="45" stroke="#8B5A9E" strokeWidth="1" opacity="0.35" />
      <circle cx="200" cy="200" r="22" fill="#1E2A6E" opacity="0.3" />
      <circle cx="200" cy="200" r="10" fill="#6B3FA0" opacity="0.6" />
      <line x1="200" y1="100" x2="200" y2="140" stroke="#8B5A9E" strokeWidth="2" opacity="0.5" />
      <line x1="200" y1="260" x2="200" y2="300" stroke="#8B5A9E" strokeWidth="2" opacity="0.5" />
      <line x1="100" y1="200" x2="140" y2="200" stroke="#8B5A9E" strokeWidth="2" opacity="0.5" />
      <line x1="260" y1="200" x2="300" y2="200" stroke="#8B5A9E" strokeWidth="2" opacity="0.5" />
    </svg>,
    // Slide 4 — Baby / Maternity
    <svg key="4" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="200" cy="200" r="175" stroke="#1E2A6E" strokeWidth="1" strokeDasharray="5 7" opacity="0.2" />
      <circle cx="200" cy="185" r="95" fill="#1E2A6E" opacity="0.08" stroke="#8B5A9E" strokeWidth="1.5" opacity="0.25" />
      <circle cx="200" cy="145" r="38" fill="#8B5A9E" opacity="0.18" stroke="#6B3FA0" strokeWidth="1" />
      <circle cx="200" cy="145" r="22" fill="#8B5A9E" opacity="0.3" />
      <path d="M145 210 Q145 260 200 270 Q255 260 255 210 Q255 185 200 182 Q145 185 145 210Z" fill="#1E2A6E" opacity="0.15" stroke="#8B5A9E" strokeWidth="1.5" opacity="0.35" />
      <path d="M160 255 Q155 285 170 295" stroke="#6B3FA0" strokeWidth="2" strokeLinecap="round" opacity="0.45" />
      <path d="M240 255 Q245 285 230 295" stroke="#6B3FA0" strokeWidth="2" strokeLinecap="round" opacity="0.45" />
      {[0,72,144,216,288].map((deg, i) => (
        <circle key={i} cx={200 + 160 * Math.cos((deg * Math.PI) / 180)} cy={200 + 160 * Math.sin((deg * Math.PI) / 180)} r="4" fill="#8B5A9E" opacity="0.35" />
      ))}
    </svg>,
  ];

  return (
    <Box
      opacity={visible ? 1 : 0}
      transform={visible ? "scale(1)" : "scale(0.92)"}
      transition="opacity 0.7s ease, transform 0.7s ease"
      w="100%"
      maxW="420px"
    >
      {illustrations[index]}
    </Box>
  );
}

// ─── Main Hero ────────────────────────────────────────────────────────────────

export default function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [visible, setVisible] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  const goTo = useCallback((index: number) => {
    setVisible(false);
    setTimeout(() => {
      setCurrent(index);
      setVisible(true);
    }, 380);
  }, []);

  const next = useCallback(() => goTo((current + 1) % slides.length), [current, goTo]);
  const prev = useCallback(() => goTo((current - 1 + slides.length) % slides.length), [current, goTo]);

  // Auto-advance
  useEffect(() => {
    if (isHovered) return;
    const t = setInterval(next, 5000);
    return () => clearInterval(t);
  }, [next, isHovered]);

  const slide = slides[current];

  return (
    <Box
      as="section"
      position="relative"
      minH="100vh"
      bg="#FAF9F6"
      overflow="hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* ── Background gradient (per slide) ── */}
      <Box
        position="absolute"
        top="0"
        left="0"
        right="0"
        bottom="0"
        style={{ background: slide.bgPattern }}
        transition="background 0.8s ease"
        zIndex={0}
      />

      {/* ── Subtle grid texture ── */}
      <Box
        position="absolute"
        inset="0"
        zIndex={0}
        opacity={0.035}
        style={{
          backgroundImage: `
            linear-gradient(rgba(30,42,110,1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(30,42,110,1) 1px, transparent 1px)
          `,
          backgroundSize: "48px 48px",
        }}
      />

      {/* ── Top rule accent ── */}
      <Box
        position="absolute"
        top="0"
        left="0"
        right="0"
        h="3px"
        bgGradient="linear(to-r, #1E2A6E, #6B3FA0, #E4322E)"
        zIndex={2}
      />

      {/* ── Slide Content ── */}
      <Flex
        maxW="1200px"
        mx="auto"
        px={{ base: 6, md: 12 }}
        pt={{ base: "120px", md: "140px" }}
        pb={{ base: "80px", md: "100px" }}
        minH="100vh"
        align="center"
        justify="space-between"
        gap={12}
        position="relative"
        zIndex={1}
        direction={{ base: "column", lg: "row" }}
      >
        {/* Left — Text */}
        <VStack
          align="flex-start"
          gap={0}
          flex="1"
          maxW={{ base: "100%", lg: "560px" }}
        >
          {/* Eyebrow */}
          <Box
            opacity={visible ? 1 : 0}
            transform={visible ? "translateY(0)" : "translateY(12px)"}
            transition="opacity 0.5s ease 0.1s, transform 0.5s ease 0.1s"
            mb={5}
          >
            <HStack gap={3}>
              <Box w="24px" h="2px" bg={slide.accent} borderRadius="full" />
              <Text
                fontSize="11px"
                fontWeight="700"
                letterSpacing="0.2em"
                textTransform="uppercase"
                color={slide.accent}
              >
                {slide.eyebrow}
              </Text>
            </HStack>
          </Box>

          {/* Headline */}
          <Box
            opacity={visible ? 1 : 0}
            transform={visible ? "translateY(0)" : "translateY(20px)"}
            transition="opacity 0.55s ease 0.18s, transform 0.55s ease 0.18s"
            mb={6}
          >
            <Text
              as="h1"
              fontSize={{ base: "4xl", md: "6xl", lg: "7xl" }}
              fontWeight="800"
              color="#1E2A6E"
              lineHeight="1.0"
              letterSpacing="-0.02em"
              whiteSpace="pre-line"
            >
              {slide.headline.split("\n").map((line, i, arr) =>
                i === arr.length - 1 ? (
                  <span key={i} style={{ color: slide.accent }}>{line}</span>
                ) : (
                  <span key={i}>{line}{"\n"}</span>
                )
              )}
            </Text>
          </Box>

          {/* Sub */}
          <Box
            opacity={visible ? 1 : 0}
            transform={visible ? "translateY(0)" : "translateY(16px)"}
            transition="opacity 0.55s ease 0.26s, transform 0.55s ease 0.26s"
            mb={8}
          >
            <Text
              fontSize={{ base: "sm", md: "md" }}
              color="rgba(30, 42, 110, 0.65)"
              lineHeight="1.8"
              maxW="440px"
            >
              {slide.sub}
            </Text>
          </Box>

          {/* CTAs */}
          <Box
            opacity={visible ? 1 : 0}
            transform={visible ? "translateY(0)" : "translateY(14px)"}
            transition="opacity 0.5s ease 0.34s, transform 0.5s ease 0.34s"
            mb={10}
          >
            <HStack gap={4} flexWrap="wrap">
              <Button
                h="50px"
                px={8}
                borderRadius="full"
                fontSize="sm"
                fontWeight="700"
                letterSpacing="0.04em"
                color="white"
                bgGradient={`linear(135deg, ${slide.light}, ${slide.accent})`}
                boxShadow={`0 4px 24px ${slide.accent}44`}
                _hover={{
                  transform: "translateY(-2px)",
                  boxShadow: `0 8px 32px ${slide.accent}66`,
                }}
                _active={{ transform: "translateY(0)" }}
                transition="all 0.2s ease"
              >
                {slide.cta}
              </Button>
              <Button
                h="50px"
                px={8}
                borderRadius="full"
                fontSize="sm"
                fontWeight="600"
                color={slide.accent}
                variant="outline"
                borderColor={`${slide.accent}44`}
                _hover={{
                  bg: `${slide.accent}0D`,
                  borderColor: slide.accent,
                  transform: "translateY(-1px)",
                }}
                _active={{ transform: "translateY(0)" }}
                transition="all 0.2s ease"
              >
                {slide.ctaSecondary}
              </Button>
            </HStack>
          </Box>

          {/* Stat pill */}
          <Box
            opacity={visible ? 1 : 0}
            transform={visible ? "translateY(0)" : "translateY(10px)"}
            transition="opacity 0.5s ease 0.42s, transform 0.5s ease 0.42s"
          >
            <HStack
              gap={4}
              px={5}
              py={3}
              borderRadius="full"
              border="1px solid"
              borderColor="rgba(30, 42, 110, 0.1)"
              bg="rgba(255, 255, 255, 0.7)"
              display="inline-flex"
              css={{ backdropFilter: "blur(8px)" }}
            >
              <Box w="8px" h="8px" borderRadius="full" bg={slide.accent} flexShrink={0}
                css={{ animation: "pulse-dot 2s infinite" }}
              />
              <Text fontSize="xl" fontWeight="800" color="#1E2A6E" lineHeight="1">
                {slide.stat.value}
              </Text>
              <Box w="1px" h="18px" bg="rgba(30, 42, 110, 0.15)" />
              <Text fontSize="xs" color="rgba(30, 42, 110, 0.55)" letterSpacing="0.08em" textTransform="uppercase">
                {slide.stat.label}
              </Text>
              <Badge
                px={2}
                py={0.5}
                borderRadius="full"
                fontSize="9px"
                fontWeight="700"
                letterSpacing="0.1em"
                bg={`${slide.accent}1A`}
                color={slide.accent}
                border="1px solid"
                borderColor={`${slide.accent}33`}
              >
                {slide.tag}
              </Badge>
            </HStack>
          </Box>
        </VStack>

        {/* Right — Illustration */}
        <Box
          flex="1"
          display="flex"
          alignItems="center"
          justifyContent="center"
          maxW={{ base: "280px", lg: "420px" }}
          w="100%"
        >
          <SlideIllustration index={current} visible={visible} />
        </Box>
      </Flex>

      {/* ── Navigation + Dots (bottom) ── */}
      <Box
        position="absolute"
        bottom="40px"
        left="0"
        right="0"
        zIndex={2}
      >
        <Flex
          maxW="1200px"
          mx="auto"
          px={{ base: 6, md: 12 }}
          align="center"
          justify="space-between"
        >
          {/* Slide counter */}
          <Text fontSize="xs" color="rgba(30, 42, 110, 0.4)" letterSpacing="0.12em">
            <Text as="span" color="rgba(30, 42, 110, 0.75)" fontWeight="700">{String(current + 1).padStart(2, "0")}</Text>
            {" / "}
            {String(slides.length).padStart(2, "0")}
          </Text>

          {/* Dot indicators */}
          <HStack gap={2}>
            {slides.map((_, i) => (
              <Box
                key={i}
                as="button"
                onClick={() => goTo(i)}
                h="3px"
                w={i === current ? "32px" : "16px"}
                borderRadius="full"
                bg={i === current ? "#6B3FA0" : "rgba(30, 42, 110, 0.18)"}
                transition="all 0.35s ease"
                _hover={{ bg: i === current ? "#6B3FA0" : "rgba(30, 42, 110, 0.3)" }}
                cursor="pointer"
                border="none"
                p={0}
              />
            ))}
          </HStack>

          {/* Prev / Next arrows */}
          <HStack gap={2}>
            {[
              { label: "←", action: prev },
              { label: "→", action: next },
            ].map(({ label, action }) => (
              <Box
                key={label}
                as="button"
                onClick={action}
                w="38px"
                h="38px"
                borderRadius="full"
                border="1px solid"
                borderColor="rgba(30, 42, 110, 0.15)"
                color="rgba(30, 42, 110, 0.55)"
                display="flex"
                alignItems="center"
                justifyContent="center"
                fontSize="md"
                cursor="pointer"
                bg="transparent"
                _hover={{ borderColor: "#6B3FA0", color: "#6B3FA0", bg: "rgba(107, 63, 160, 0.06)" }}
                transition="all 0.18s ease"
              >
                {label}
              </Box>
            ))}
          </HStack>
        </Flex>
      </Box>

      {/* ── Progress bar ── */}
      <Box position="absolute" bottom="0" left="0" right="0" h="2px" bg="rgba(30, 42, 110, 0.08)" zIndex={2}>
        <Box
          h="100%"
          bgGradient="linear(to-r, #1E2A6E, #6B3FA0)"
          style={{
            width: `${((current + 1) / slides.length) * 100}%`,
            transition: "width 0.5s ease",
          }}
        />
      </Box>

      {/* ── Pulse dot keyframe ── */}
      <style>{`
        @keyframes pulse-dot {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(0.7); }
        }
      `}</style>
    </Box>
  );
}