import { useState } from "react";
import {
  Box,
  Button,
  Flex,
  Grid,
  HStack,
  Input,
  Text,
  VStack,
  Badge,
} from "@chakra-ui/react";

// ─── Data ─────────────────────────────────────────────────────────────────────

const departments = ["All", "Cardiology", "Neurology", "Orthopedics", "Pediatrics", "Radiology", "Oncology", "Maternity", "Emergency"];

const doctors = [
  {
    id: 1,
    name: "Dr. Priya Sharma",
    dept: "Cardiology",
    role: "Senior Cardiologist",
    exp: "18 yrs",
    qual: "MD, DM Cardiology — AIIMS Delhi",
    days: "Mon, Wed, Fri",
    timing: "9 AM – 1 PM",
    rating: 4.9,
    reviews: 312,
    available: true,
    initials: "PS",
    color: "#4682A9",
    tags: ["Interventional", "Echo", "Angioplasty"],
  },
  {
    id: 2,
    name: "Dr. Arjun Mehta",
    dept: "Neurology",
    role: "Consultant Neurologist",
    exp: "14 yrs",
    qual: "MD, DM Neurology — PGI Chandigarh",
    days: "Tue, Thu, Sat",
    timing: "10 AM – 2 PM",
    rating: 4.8,
    reviews: 198,
    available: true,
    initials: "AM",
    color: "#7C3AED",
    tags: ["Epilepsy", "Stroke", "Dementia"],
  },
  {
    id: 3,
    name: "Dr. Sunita Rawat",
    dept: "Maternity",
    role: "Senior Obstetrician",
    exp: "21 yrs",
    qual: "MS Obstetrics — Lady Hardinge, Delhi",
    days: "Mon – Sat",
    timing: "8 AM – 12 PM",
    rating: 4.9,
    reviews: 427,
    available: true,
    initials: "SR",
    color: "#DB2777",
    tags: ["High-Risk OB", "Laparoscopy", "NICU"],
  },
  {
    id: 4,
    name: "Dr. Rakesh Negi",
    dept: "Orthopedics",
    role: "Joint Replacement Surgeon",
    exp: "16 yrs",
    qual: "MS Ortho, Fellowship — Manipal Hospital",
    days: "Mon, Wed, Sat",
    timing: "11 AM – 3 PM",
    rating: 4.7,
    reviews: 241,
    available: false,
    initials: "RN",
    color: "#059669",
    tags: ["Knee Replacement", "Spine", "Arthroscopy"],
  },
  {
    id: 5,
    name: "Dr. Kavita Joshi",
    dept: "Pediatrics",
    role: "Consultant Pediatrician",
    exp: "11 yrs",
    qual: "MD Pediatrics — KMC Manipal",
    days: "Tue, Thu, Fri",
    timing: "9 AM – 1 PM",
    rating: 4.8,
    reviews: 183,
    available: true,
    initials: "KJ",
    color: "#D97706",
    tags: ["Neonatology", "Vaccination", "Child Dev."],
  },
  {
    id: 6,
    name: "Dr. Vikram Chauhan",
    dept: "Radiology",
    role: "Interventional Radiologist",
    exp: "13 yrs",
    qual: "MD Radio-diagnosis — SGPGI Lucknow",
    days: "Mon – Fri",
    timing: "10 AM – 4 PM",
    rating: 4.6,
    reviews: 97,
    available: true,
    initials: "VC",
    color: "#0284C7",
    tags: ["MRI", "CT Scan", "USG Guided"],
  },
  {
    id: 7,
    name: "Dr. Meena Bisht",
    dept: "Oncology",
    role: "Medical Oncologist",
    exp: "19 yrs",
    qual: "MD, DM Oncology — TMC Mumbai",
    days: "Mon, Tue, Thu",
    timing: "10 AM – 1 PM",
    rating: 4.9,
    reviews: 156,
    available: false,
    initials: "MB",
    color: "#DB2777",
    tags: ["Chemotherapy", "Breast Cancer", "Palliative"],
  },
  {
    id: 8,
    name: "Dr. Anil Dobhal",
    dept: "Emergency",
    role: "Emergency Medicine Specialist",
    exp: "9 yrs",
    qual: "MD Emergency Medicine — RML Hospital",
    days: "24 / 7 On-Call",
    timing: "Always Available",
    rating: 4.7,
    reviews: 88,
    available: true,
    initials: "AD",
    color: "#C0392B",
    tags: ["Trauma", "Resuscitation", "Critical Care"],
  },
  {
    id: 9,
    name: "Dr. Pooja Thakur",
    dept: "Cardiology",
    role: "Cardiac Electrophysiologist",
    exp: "12 yrs",
    qual: "DM Cardiology — Escorts Heart Institute",
    days: "Wed, Fri, Sat",
    timing: "9 AM – 12 PM",
    rating: 4.8,
    reviews: 134,
    available: true,
    initials: "PT",
    color: "#4682A9",
    tags: ["Arrhythmia", "Pacemaker", "Ablation"],
  },
];

// ─── Star Rating ──────────────────────────────────────────────────────────────

function Stars({ rating }: { rating: number }) {
  return (
    <HStack gap={0.5}>
      {[1, 2, 3, 4, 5].map((s) => (
        <svg key={s} width="11" height="11" viewBox="0 0 24 24"
          fill={s <= Math.round(rating) ? "#F59E0B" : "none"}
          stroke="#F59E0B" strokeWidth="2">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
        </svg>
      ))}
    </HStack>
  );
}

// ─── Doctor Card ──────────────────────────────────────────────────────────────

function DoctorCard({ doc }: { doc: typeof doctors[0] }) {
  const [hovered, setHovered] = useState(false);

  return (
    <Box
      bg="white"
      borderRadius="20px"
      border="1.5px solid"
      borderColor={hovered ? `${doc.color}33` : "#E0ECF5"}
      overflow="hidden"
      boxShadow={hovered
        ? `0 16px 48px ${doc.color}14, 0 2px 8px rgba(0,0,0,0.04)`
        : "0 2px 12px rgba(70,130,169,0.06)"}
      transform={hovered ? "translateY(-5px)" : "translateY(0)"}
      transition="all 0.24s ease"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      cursor="pointer"
    >
      {/* Top colour band */}
      <Box h="4px" bg={doc.color} />

      <Box p={6}>
        <Flex gap={4} align="flex-start" mb={5}>
          {/* Avatar */}
          <Box
            w="60px"
            h="60px"
            borderRadius="14px"
            bg={`${doc.color}18`}
            border="2px solid"
            borderColor={`${doc.color}33`}
            display="flex"
            alignItems="center"
            justifyContent="center"
            flexShrink={0}
          >
            <Text fontSize="lg" fontWeight="800" color={doc.color} letterSpacing="-0.02em">
              {doc.initials}
            </Text>
          </Box>

          {/* Name + dept */}
          <Box flex="1" minW="0">
            <Text fontSize="md" fontWeight="700" color="#1A2E3E" lineHeight="1.2" noOfLines={1}>
              {doc.name}
            </Text>
            <Text fontSize="xs" color={doc.color} fontWeight="600" mt={0.5}>
              {doc.role}
            </Text>
            <HStack gap={2} mt={1.5}>
              <Box
                px={2}
                py={0.5}
                borderRadius="full"
                bg={`${doc.color}12`}
                border="1px solid"
                borderColor={`${doc.color}22`}
              >
                <Text fontSize="9px" fontWeight="700" color={doc.color} letterSpacing="0.1em" textTransform="uppercase">
                  {doc.dept}
                </Text>
              </Box>
              <Box
                px={2}
                py={0.5}
                borderRadius="full"
                bg={doc.available ? "#D1FAE5" : "#FEE2E2"}
              >
                <HStack gap={1}>
                  <Box w="5px" h="5px" borderRadius="full" bg={doc.available ? "#10B981" : "#EF4444"} />
                  <Text fontSize="9px" fontWeight="700" color={doc.available ? "#065F46" : "#991B1B"} letterSpacing="0.08em">
                    {doc.available ? "Available" : "On Leave"}
                  </Text>
                </HStack>
              </Box>
            </HStack>
          </Box>
        </Flex>

        {/* Qualification */}
        <Box
          px={3}
          py={2}
          borderRadius="8px"
          bg="#F0F7FF"
          mb={4}
        >
          <Text fontSize="11px" color="#4A6E8A" lineHeight="1.5">
            {doc.qual}
          </Text>
        </Box>

        {/* Tags */}
        <HStack gap={1.5} flexWrap="wrap" mb={4}>
          {doc.tags.map((t) => (
            <Box
              key={t}
              px={2}
              py={0.5}
              borderRadius="md"
              bg={hovered ? `${doc.color}10` : "#F4F8FB"}
              transition="background 0.2s"
            >
              <Text fontSize="10px" fontWeight="600" color={hovered ? doc.color : "#5A7A90"}>
                {t}
              </Text>
            </Box>
          ))}
        </HStack>

        {/* Rating + Exp */}
        <Flex justify="space-between" align="center" mb={5}>
          <HStack gap={2}>
            <Stars rating={doc.rating} />
            <Text fontSize="12px" fontWeight="700" color="#374151">{doc.rating}</Text>
            <Text fontSize="11px" color="#9BADB8">({doc.reviews})</Text>
          </HStack>
          <HStack gap={1}>
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#91C8E4" strokeWidth="2.5" strokeLinecap="round">
              <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
            </svg>
            <Text fontSize="11px" fontWeight="600" color="#5A7A90">{doc.exp} exp.</Text>
          </HStack>
        </Flex>

        {/* Schedule */}
        <Box
          px={3}
          py={2.5}
          borderRadius="10px"
          border="1px dashed"
          borderColor="#C8DFF0"
          bg="#F7FBFF"
          mb={5}
        >
          <HStack justify="space-between">
            <HStack gap={1.5}>
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#749BC2" strokeWidth="2.5" strokeLinecap="round">
                <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
              </svg>
              <Text fontSize="10px" fontWeight="600" color="#4A6E8A">{doc.days}</Text>
            </HStack>
            <HStack gap={1.5}>
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#749BC2" strokeWidth="2.5" strokeLinecap="round">
                <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
              </svg>
              <Text fontSize="10px" fontWeight="600" color="#4A6E8A">{doc.timing}</Text>
            </HStack>
          </HStack>
        </Box>

        {/* Actions */}
        <HStack gap={2}>
          <Button
            flex="1"
            h="40px"
            borderRadius="10px"
            fontSize="xs"
            fontWeight="700"
            color="white"
            bg={doc.color}
            _hover={{ filter: "brightness(1.08)", transform: "translateY(-1px)" }}
            _active={{ transform: "translateY(0)" }}
            transition="all 0.18s ease"
            isDisabled={!doc.available}
            opacity={doc.available ? 1 : 0.5}
          >
            Book Appointment
          </Button>
          <Button
            h="40px"
            w="40px"
            borderRadius="10px"
            variant="outline"
            borderColor="#C8DFF0"
            color="#749BC2"
            p={0}
            _hover={{ bg: `${doc.color}10`, borderColor: doc.color, color: doc.color }}
            transition="all 0.18s ease"
            aria-label="View profile"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
            </svg>
          </Button>
        </HStack>
      </Box>
    </Box>
  );
}

// ─── Main Screen ──────────────────────────────────────────────────────────────

export default function DoctorsScreen() {
  const [activeTab, setActiveTab] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = doctors.filter((d) => {
    const matchDept = activeTab === "All" || d.dept === activeTab;
    const q = search.toLowerCase();
    const matchSearch =
      !q ||
      d.name.toLowerCase().includes(q) ||
      d.dept.toLowerCase().includes(q) ||
      d.role.toLowerCase().includes(q) ||
      d.tags.some((t) => t.toLowerCase().includes(q));
    return matchDept && matchSearch;
  });

  return (
    <Box as="section" bg="#EEF6FB" minH="100vh" py={{ base: 12, md: 20 }}>

      {/* ── Header ── */}
      <Box maxW="1200px" mx="auto" px={{ base: 6, md: 12 }} mb={10}>
        <HStack gap={3} mb={4}>
          <Box w="24px" h="2px" bg="#4682A9" borderRadius="full" />
          <Text fontSize="11px" fontWeight="700" letterSpacing="0.2em" textTransform="uppercase" color="#4682A9">
            Our Medical Team
          </Text>
        </HStack>

        <Flex justify="space-between" align="flex-end" flexWrap="wrap" gap={6} mb={8}>
          <Box>
            <Text
              fontSize={{ base: "3xl", md: "5xl" }}
              fontWeight="800"
              color="#1A2E3E"
              lineHeight="1.05"
              letterSpacing="-0.025em"
            >
              Meet Our{" "}
              <Text as="span" color="#4682A9">
                Specialists.
              </Text>
            </Text>
            <Text fontSize="md" color="#6B8EA8" mt={3} maxW="440px" lineHeight="1.7">
              Trained at India's top institutions, our doctors bring metropolitan expertise to every consultation.
            </Text>
          </Box>

          {/* Search */}
          <Box position="relative" w={{ base: "100%", md: "320px" }} flexShrink={0}>
            <Box position="absolute" left={4} top="50%" transform="translateY(-50%)" color="#91C8E4" zIndex={1}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
            </Box>
            <Input
              pl={10}
              h="46px"
              borderRadius="12px"
              border="1.5px solid"
              borderColor="#C8DFF0"
              bg="white"
              fontSize="sm"
              color="#1A2E3E"
              placeholder="Search by name, dept, specialty…"
              _placeholder={{ color: "#A0B8C8" }}
              _focus={{ borderColor: "#4682A9", boxShadow: "0 0 0 3px #4682A922" }}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </Box>
        </Flex>

        {/* ── Department filter tabs ── */}
        <Box
          overflowX="auto"
          pb={2}
          sx={{
            "&::-webkit-scrollbar": { height: "3px" },
            "&::-webkit-scrollbar-track": { bg: "transparent" },
            "&::-webkit-scrollbar-thumb": { bg: "#C8DFF0", borderRadius: "full" },
          }}
        >
          <HStack gap={2} minW="max-content">
            {departments.map((dept) => {
              const active = activeTab === dept;
              return (
                <Button
                  key={dept}
                  h="36px"
                  px={5}
                  borderRadius="full"
                  fontSize="xs"
                  fontWeight={active ? "700" : "600"}
                  bg={active ? "#4682A9" : "white"}
                  color={active ? "white" : "#6B8EA8"}
                  border="1.5px solid"
                  borderColor={active ? "#4682A9" : "#C8DFF0"}
                  _hover={{
                    bg: active ? "#3a6e94" : "#EEF6FB",
                    borderColor: active ? "#3a6e94" : "#91C8E4",
                  }}
                  onClick={() => setActiveTab(dept)}
                  transition="all 0.18s ease"
                  flexShrink={0}
                >
                  {dept}
                </Button>
              );
            })}
          </HStack>
        </Box>
      </Box>

      {/* ── Cards Grid ── */}
      <Box maxW="1200px" mx="auto" px={{ base: 6, md: 12 }}>
        {filtered.length === 0 ? (
          <Flex
            direction="column"
            align="center"
            justify="center"
            py={24}
            gap={4}
          >
            <Box color="#B8D4E4">
              <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
            </Box>
            <Text fontSize="lg" fontWeight="700" color="#4A6E8A">No doctors found</Text>
            <Text fontSize="sm" color="#8BAEC4">Try a different department or search term.</Text>
            <Button
              mt={2}
              h="40px"
              px={6}
              borderRadius="full"
              fontSize="sm"
              fontWeight="600"
              bg="#4682A9"
              color="white"
              _hover={{ bg: "#3a6e94" }}
              onClick={() => { setActiveTab("All"); setSearch(""); }}
            >
              Clear Filters
            </Button>
          </Flex>
        ) : (
          <>
            <Flex justify="space-between" align="center" mb={6}>
              <Text fontSize="sm" color="#8BAEC4" fontWeight="500">
                Showing{" "}
                <Text as="span" color="#1A2E3E" fontWeight="700">{filtered.length}</Text>
                {" "}doctor{filtered.length !== 1 ? "s" : ""}
                {activeTab !== "All" ? ` in ${activeTab}` : ""}
              </Text>
              <HStack gap={2}>
                <Text fontSize="xs" color="#8BAEC4">Sort:</Text>
                <Button
                  h="32px"
                  px={4}
                  borderRadius="full"
                  fontSize="xs"
                  fontWeight="600"
                  variant="outline"
                  borderColor="#C8DFF0"
                  color="#6B8EA8"
                  _hover={{ bg: "white", borderColor: "#91C8E4" }}
                >
                  Experience ↓
                </Button>
              </HStack>
            </Flex>

            <Grid
              templateColumns={{
                base: "1fr",
                md: "repeat(2, 1fr)",
                lg: "repeat(3, 1fr)",
              }}
              gap={6}
            >
              {filtered.map((doc) => (
                <DoctorCard key={doc.id} doc={doc} />
              ))}
            </Grid>
          </>
        )}

        {/* ── CTA Banner ── */}
        {filtered.length > 0 && (
          <Box
            mt={14}
            p={{ base: 6, md: 8 }}
            borderRadius="20px"
            bg="white"
            border="1.5px solid"
            borderColor="#C8DFF0"
            boxShadow="0 4px 24px rgba(70,130,169,0.08)"
          >
            <Flex align="center" justify="space-between" flexWrap="wrap" gap={6}>
              <HStack gap={5}>
                <Box
                  w="52px"
                  h="52px"
                  borderRadius="14px"
                  bg="#EEF6FB"
                  border="1.5px solid"
                  borderColor="#C8DFF0"
                  display="flex"
                  alignItems="center"
                  justifyContent="center"
                  flexShrink={0}
                  color="#4682A9"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8 19.79 19.79 0 01.22 1.18 2 2 0 012.18 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.91a16 16 0 006.18 6.18l1.28-1.28a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
                  </svg>
                </Box>
                <VStack align="flex-start" gap={0}>
                  <Text fontSize="md" fontWeight="700" color="#1A2E3E">
                    Need help choosing a doctor?
                  </Text>
                  <Text fontSize="sm" color="#6B8EA8">
                    Call our care desk — we'll match you to the right specialist, free of charge.
                  </Text>
                </VStack>
              </HStack>
              <HStack gap={3} flexShrink={0}>
                <Button
                  h="44px"
                  px={6}
                  borderRadius="full"
                  fontSize="sm"
                  fontWeight="700"
                  bg="#4682A9"
                  color="white"
                  _hover={{ bg: "#3a6e94", transform: "translateY(-1px)" }}
                  _active={{ transform: "translateY(0)" }}
                  transition="all 0.18s ease"
                >
                  +91 120 000 0000
                </Button>
                <Button
                  h="44px"
                  px={6}
                  borderRadius="full"
                  fontSize="sm"
                  fontWeight="600"
                  variant="outline"
                  borderColor="#C8DFF0"
                  color="#4682A9"
                  _hover={{ bg: "#EEF6FB", borderColor: "#4682A9" }}
                  transition="all 0.18s ease"
                >
                  WhatsApp Us
                </Button>
              </HStack>
            </Flex>
          </Box>
        )}
      </Box>
    </Box>
  );
}
