import { useState } from "react";
import {
  Box,
  Button,
  Flex,
  Grid,
  HStack,
  Text,
  VStack,
  SimpleGrid,
} from "@chakra-ui/react";

// ─── Data ─────────────────────────────────────────────────────────────────────

const categories = ["All", "Critical Care", "Diagnostics", "Surgical", "Patient Care", "Support"];

const facilities = [
  // ── Critical Care ──────────────────────────────────────────────────────────
  {
    id: 1,
    category: "Critical Care",
    name: "Emergency Room",
    tagline: "Always open. Always ready.",
    desc: "A fully equipped, 24/7 trauma and emergency bay with dedicated triage, resuscitation suites, and on-call specialists responding within minutes.",
    specs: [
      { label: "Trauma Bays", value: "6" },
      { label: "Response Time", value: "< 5 min" },
      { label: "Availability", value: "24 / 7" },
    ],
    features: ["Resuscitation Suite", "Triage Room", "Defibrillators", "Ventilators", "On-call Surgeon"],
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
      </svg>
    ),
    color: "#C0392B",
    bg: "#FFF5F5",
    accent: "#FED7D7",
    featured: true,
  },
  {
    id: 2,
    category: "Critical Care",
    name: "Intensive Care Unit",
    tagline: "Continuous monitoring, around the clock.",
    desc: "A 20-bed ICU with multi-parameter monitoring, mechanical ventilators, central line management, and intensivist-led care for critically ill patients.",
    specs: [
      { label: "ICU Beds", value: "20" },
      { label: "Nurse Ratio", value: "1 : 2" },
      { label: "Monitoring", value: "24 / 7" },
    ],
    features: ["Ventilator Support", "Haemodynamic Monitoring", "Dialysis-Ready", "Isolation Bay", "CCTV Monitored"],
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2"/><line x1="12" y1="12" x2="12" y2="16"/><line x1="10" y1="14" x2="14" y2="14"/>
      </svg>
    ),
    color: "#9B2226",
    bg: "#FFF5F5",
    accent: "#FED7D7",
    featured: false,
  },
  {
    id: 3,
    category: "Critical Care",
    name: "Neonatal ICU (NICU)",
    tagline: "Protecting the smallest lives.",
    desc: "A dedicated 12-bed NICU with incubators, phototherapy units, and neonatologists on-site — equipped for premature and high-risk newborns.",
    specs: [
      { label: "NICU Beds", value: "12" },
      { label: "Incubators", value: "8" },
      { label: "Specialist", value: "On-Site" },
    ],
    features: ["Incubators", "Phototherapy", "Surfactant Therapy", "Kangaroo Care Room", "Neonatologist On-Call"],
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>
      </svg>
    ),
    color: "#DB2777",
    bg: "#FDF2F8",
    accent: "#FBCFE8",
    featured: false,
  },

  // ── Diagnostics ────────────────────────────────────────────────────────────
  {
    id: 4,
    category: "Diagnostics",
    name: "MRI Suite",
    tagline: "High-resolution. Non-invasive. Same day.",
    desc: "A 3 Tesla MRI scanner delivering detailed neurological, musculoskeletal, and soft-tissue imaging — with reports delivered the same day.",
    specs: [
      { label: "Scanner", value: "3T MRI" },
      { label: "Report TAT", value: "Same Day" },
      { label: "Scans / Day", value: "20+" },
    ],
    features: ["Brain & Spine Imaging", "MR Angiography", "Cardiac MRI", "Open Bore Design", "NABL Accredited"],
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/><line x1="4.93" y1="4.93" x2="7.76" y2="7.76"/><line x1="16.24" y1="16.24" x2="19.07" y2="19.07"/><line x1="4.93" y1="19.07" x2="7.76" y2="16.24"/><line x1="16.24" y1="7.76" x2="19.07" y2="4.93"/>
      </svg>
    ),
    color: "#0284C7",
    bg: "#F0F9FF",
    accent: "#BAE6FD",
    featured: true,
  },
  {
    id: 5,
    category: "Diagnostics",
    name: "CT Scan Room",
    tagline: "Full-body imaging in seconds.",
    desc: "A 128-slice CT scanner for rapid full-body imaging, trauma assessment, and pulmonary angiography — critical in emergencies.",
    specs: [
      { label: "Scanner", value: "128-Slice" },
      { label: "Scan Time", value: "< 10 sec" },
      { label: "Availability", value: "24 / 7" },
    ],
    features: ["Full-Body Scan", "CT Angiography", "Low Radiation Dose", "Paediatric Protocol", "Emergency Priority"],
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="2"/><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
      </svg>
    ),
    color: "#0369A1",
    bg: "#F0F9FF",
    accent: "#BAE6FD",
    featured: false,
  },
  {
    id: 6,
    category: "Diagnostics",
    name: "Digital X-Ray Room",
    tagline: "Instant, precise, low-dose.",
    desc: "Fully digital radiography with instant image processing, digital storage, and remote viewing — no waiting for film development.",
    specs: [
      { label: "Technology", value: "Digital DR" },
      { label: "Report Time", value: "30 min" },
      { label: "Rooms", value: "3" },
    ],
    features: ["Chest X-Ray", "Orthopaedic Imaging", "Dental X-Ray", "PACS Integrated", "Portable Unit"],
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>
      </svg>
    ),
    color: "#4682A9",
    bg: "#EFF6FF",
    accent: "#BFDBFE",
    featured: false,
  },
  {
    id: 7,
    category: "Diagnostics",
    name: "Pathology Laboratory",
    tagline: "NABL-certified. Results you can trust.",
    desc: "A fully automated NABL-accredited lab processing blood, urine, biopsy, microbiology, and hormone panels — with same-day turnaround on most tests.",
    specs: [
      { label: "Tests / Day", value: "500+" },
      { label: "Accreditation", value: "NABL" },
      { label: "TAT", value: "4–6 hrs" },
    ],
    features: ["Haematology", "Biochemistry", "Microbiology", "Histopathology", "Hormone Panel"],
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v11l3 3 3-3V3M3 9h18"/>
      </svg>
    ),
    color: "#7C3AED",
    bg: "#F5F3FF",
    accent: "#DDD6FE",
    featured: false,
  },
  {
    id: 8,
    category: "Diagnostics",
    name: "Ultrasound Room",
    tagline: "Real-time imaging. Zero radiation.",
    desc: "High-resolution 4D ultrasound for abdominal, obstetric, cardiac, and vascular imaging — safe for all patients including pregnant women.",
    specs: [
      { label: "Machines", value: "4D USG" },
      { label: "Report TAT", value: "1 hr" },
      { label: "Rooms", value: "2" },
    ],
    features: ["Obstetric USG", "Colour Doppler", "Echocardiography", "Abdominal Scan", "USG-Guided Biopsy"],
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2"/><circle cx="19" cy="5" r="2"/>
      </svg>
    ),
    color: "#059669",
    bg: "#ECFDF5",
    accent: "#A7F3D0",
    featured: false,
  },

  // ── Surgical ───────────────────────────────────────────────────────────────
  {
    id: 9,
    category: "Surgical",
    name: "Operation Theatres",
    tagline: "Sterile. Precise. Ready.",
    desc: "Four state-of-the-art modular OTs with laminar airflow, integrated imaging, and advanced anaesthesia workstations for all surgical disciplines.",
    specs: [
      { label: "OT Count", value: "4" },
      { label: "Type", value: "Modular" },
      { label: "Laminar Air", value: "Class 100" },
    ],
    features: ["General Surgery", "Orthopedic OT", "Cardiac OT", "Laparoscopic Setup", "C-Arm Available"],
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
      </svg>
    ),
    color: "#374151",
    bg: "#F9FAFB",
    accent: "#E5E7EB",
    featured: true,
  },
  {
    id: 10,
    category: "Surgical",
    name: "Laparoscopy Suite",
    tagline: "Minimal cuts. Faster recovery.",
    desc: "A dedicated minimally invasive surgery suite with HD laparoscopic towers, enabling cholecystectomy, appendectomy, gynaecological, and bariatric procedures.",
    specs: [
      { label: "Towers", value: "HD 4K" },
      { label: "Recovery", value: "Same Day" },
      { label: "Procedures", value: "20+ Types" },
    ],
    features: ["Cholecystectomy", "Appendectomy", "Hernia Repair", "Gynaec Laparoscopy", "Robotic-Assist Ready"],
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/>
      </svg>
    ),
    color: "#4682A9",
    bg: "#EFF6FF",
    accent: "#BFDBFE",
    featured: false,
  },

  // ── Patient Care ──────────────────────────────────────────────────────────
  {
    id: 11,
    category: "Patient Care",
    name: "Labour & Delivery Suite",
    tagline: "Safe beginnings, calm environment.",
    desc: "Three fully equipped labour rooms with foetal monitoring, epidural anaesthesia support, and immediate access to the NICU and operating theatre.",
    specs: [
      { label: "Labour Rooms", value: "3" },
      { label: "Foetal Monitor", value: "Continuous" },
      { label: "OT Access", value: "< 2 min" },
    ],
    features: ["CTG Monitoring", "Epidural Support", "Water Birth Option", "Birthing Ball", "Family Room"],
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/>
      </svg>
    ),
    color: "#DB2777",
    bg: "#FDF2F8",
    accent: "#FBCFE8",
    featured: false,
  },
  {
    id: 12,
    category: "Patient Care",
    name: "General & Private Wards",
    tagline: "Clean, calm, well-staffed.",
    desc: "150 beds across general, semi-private, and private wards — all with nurse call systems, attached bathrooms, and 24/7 nursing coverage.",
    specs: [
      { label: "Total Beds", value: "150" },
      { label: "Private Rooms", value: "40" },
      { label: "Nurse Call", value: "All Beds" },
    ],
    features: ["AC Private Rooms", "Attached Bathrooms", "Meal Service", "Visitor Lounges", "TV & Wi-Fi"],
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
      </svg>
    ),
    color: "#749BC2",
    bg: "#F0F7FF",
    accent: "#BFDBFE",
    featured: false,
  },
  {
    id: 13,
    category: "Patient Care",
    name: "Physiotherapy Centre",
    tagline: "Regain strength. Restore mobility.",
    desc: "A dedicated rehab gym with electrotherapy, hydrotherapy, and expert physiotherapists — for post-surgical recovery and musculoskeletal conditions.",
    specs: [
      { label: "Therapy Beds", value: "10" },
      { label: "Equipment", value: "30+ Units" },
      { label: "Sessions / Day", value: "60+" },
    ],
    features: ["Electrotherapy", "Ultrasound Therapy", "Traction", "Gait Training", "Post-Surgical Rehab"],
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="5" r="3"/><path d="M6.5 8a2 2 0 00-1.905 1.405L3 14h6l1 7h4l1-7h6l-1.595-4.595A2 2 0 0017.5 8h-11z"/>
      </svg>
    ),
    color: "#059669",
    bg: "#ECFDF5",
    accent: "#A7F3D0",
    featured: false,
  },

  // ── Support ────────────────────────────────────────────────────────────────
  {
    id: 14,
    category: "Support",
    name: "Pharmacy",
    tagline: "Medicines. Always in stock.",
    desc: "An in-house 24/7 pharmacy stocking branded and generic medicines, surgical consumables, and home-care supplies — with free home delivery in town.",
    specs: [
      { label: "SKUs", value: "5000+" },
      { label: "Open", value: "24 / 7" },
      { label: "Delivery", value: "Free (Town)" },
    ],
    features: ["Prescription Filling", "Generic Alternatives", "Cold-Chain Storage", "Surgical Supplies", "Home Delivery"],
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0016.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 002 8.5c0 2.3 1.5 4.05 3 5.5l7 7 7-7z"/>
      </svg>
    ),
    color: "#D97706",
    bg: "#FFFBEB",
    accent: "#FDE68A",
    featured: false,
  },
  {
    id: 15,
    category: "Support",
    name: "Ambulance Services",
    tagline: "We come to you. Fast.",
    desc: "A fleet of 4 fully equipped ALS and BLS ambulances with paramedics, defibrillators, and oxygen — covering the town and surrounding 40 km radius.",
    specs: [
      { label: "Ambulances", value: "4" },
      { label: "Response", value: "< 10 min" },
      { label: "Coverage", value: "40 km" },
    ],
    features: ["ALS Ambulance", "BLS Ambulance", "Paramedic On-Board", "Oxygen & AED", "GPS Tracked"],
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="3" width="15" height="13" rx="1"/><path d="M16 8h4l3 3v5h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>
      </svg>
    ),
    color: "#C0392B",
    bg: "#FFF5F5",
    accent: "#FED7D7",
    featured: false,
  },
  {
    id: 16,
    category: "Support",
    name: "Cafeteria & Pantry",
    tagline: "Nourishing patients and families.",
    desc: "A clean, FSSAI-certified cafeteria serving hygienic meals for patients, attendants, and staff — with dietary meals prescribed by in-house nutritionists.",
    specs: [
      { label: "Seating", value: "80" },
      { label: "Meals / Day", value: "500+" },
      { label: "Diet Plans", value: "On Prescription" },
    ],
    features: ["Diet Meals", "Vegetarian & Jain", "Patient Tray Service", "FSSAI Certified", "Staff Canteen"],
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 8h1a4 4 0 010 8h-1"/><path d="M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/>
      </svg>
    ),
    color: "#059669",
    bg: "#ECFDF5",
    accent: "#A7F3D0",
    featured: false,
  },
];

// ─── Facility Card ────────────────────────────────────────────────────────────

function FacilityCard({ facility }: { facility: typeof facilities[0] }) {
  const [hovered, setHovered] = useState(false);

  return (
    <Box
      bg="white"
      borderRadius="18px"
      border="1.5px solid"
      borderColor={hovered ? `${facility.color}44` : "#DDE8F0"}
      overflow="hidden"
      boxShadow={hovered
        ? `0 16px 48px ${facility.color}14, 0 2px 8px rgba(0,0,0,0.04)`
        : "0 2px 10px rgba(70,130,169,0.07)"}
      transform={hovered ? "translateY(-5px)" : "translateY(0)"}
      transition="all 0.24s ease"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      position="relative"
    >
      {/* Top colour strip */}
      <Box h="4px" bg={facility.color} />

      {/* Featured badge */}
      {facility.featured && (
        <Box position="absolute" top="16px" right="16px" zIndex={1}>
          <Box
            px={2.5}
            py={1}
            borderRadius="full"
            bg={facility.color}
            boxShadow={`0 2px 8px ${facility.color}44`}
          >
            <Text fontSize="9px" fontWeight="800" color="white" letterSpacing="0.12em" textTransform="uppercase">
              ★ Key Facility
            </Text>
          </Box>
        </Box>
      )}

      <Box p={6}>
        {/* Icon + Category */}
        <Flex align="flex-start" gap={4} mb={5}>
          <Box
            w="58px"
            h="58px"
            borderRadius="14px"
            bg={hovered ? facility.color : facility.bg}
            border="1.5px solid"
            borderColor={hovered ? facility.color : `${facility.color}22`}
            color={hovered ? "white" : facility.color}
            display="flex"
            alignItems="center"
            justifyContent="center"
            flexShrink={0}
            transition="all 0.24s ease"
          >
            {facility.icon}
          </Box>
          <VStack align="flex-start" gap={1} pt={1}>
            <Box
              px={2.5}
              py={0.5}
              borderRadius="full"
              bg={facility.accent}
              border="1px solid"
              borderColor={`${facility.color}22`}
            >
              <Text fontSize="9px" fontWeight="700" color={facility.color} letterSpacing="0.12em" textTransform="uppercase">
                {facility.category}
              </Text>
            </Box>
            <Text fontSize="lg" fontWeight="800" color="#1A2E3E" lineHeight="1.15" letterSpacing="-0.01em">
              {facility.name}
            </Text>
            <Text fontSize="11px" color={facility.color} fontWeight="600" fontStyle="italic">
              {facility.tagline}
            </Text>
          </VStack>
        </Flex>

        {/* Description */}
        <Text fontSize="sm" color="#6B8EA8" lineHeight="1.75" mb={5}>
          {facility.desc}
        </Text>

        {/* Specs row */}
        <HStack
          gap={0}
          mb={5}
          borderRadius="10px"
          overflow="hidden"
          border="1px solid"
          borderColor="#E0ECF5"
          divider={<Box w="1px" bg="#E0ECF5" alignSelf="stretch" />}
        >
          {facility.specs.map(({ label, value }) => (
            <Box key={label} flex="1" py={3} px={2} textAlign="center" bg={hovered ? `${facility.color}06` : "transparent"} transition="background 0.2s">
              <Text fontSize="sm" fontWeight="800" color={hovered ? facility.color : "#1A2E3E"} lineHeight="1" transition="color 0.2s">
                {value}
              </Text>
              <Text fontSize="9px" color="#8BAEC4" fontWeight="500" letterSpacing="0.08em" textTransform="uppercase" mt={1}>
                {label}
              </Text>
            </Box>
          ))}
        </HStack>

        {/* Feature pills */}
        <HStack gap={1.5} flexWrap="wrap" mb={5}>
          {facility.features.map((f) => (
            <Box
              key={f}
              px={2.5}
              py={1}
              borderRadius="md"
              bg={hovered ? `${facility.color}10` : "#F0F7FF"}
              border="1px solid"
              borderColor={hovered ? `${facility.color}22` : "transparent"}
              transition="all 0.2s"
            >
              <HStack gap={1}>
                <Box w="4px" h="4px" borderRadius="full" bg={facility.color} flexShrink={0} />
                <Text fontSize="10px" fontWeight="600" color={hovered ? facility.color : "#4A6E8A"} transition="color 0.2s">
                  {f}
                </Text>
              </HStack>
            </Box>
          ))}
        </HStack>

        {/* CTA */}
        <Button
          w="100%"
          h="42px"
          borderRadius="10px"
          fontSize="xs"
          fontWeight="700"
          letterSpacing="0.04em"
          color={hovered ? "white" : facility.color}
          bg={hovered ? facility.color : "transparent"}
          border="1.5px solid"
          borderColor={hovered ? facility.color : `${facility.color}33`}
          _hover={{}}
          transition="all 0.24s ease"
        >
          {hovered ? "Enquire About This Facility →" : "Learn More"}
        </Button>
      </Box>
    </Box>
  );
}

// ─── Stat Banner ──────────────────────────────────────────────────────────────

const stats = [
  { value: "150+", label: "Beds" },
  { value: "4", label: "Operation Theatres" },
  { value: "3T", label: "MRI Scanner" },
  { value: "24/7", label: "Emergency & ICU" },
  { value: "NABH", label: "Accredited" },
  { value: "40 km", label: "Ambulance Radius" },
];

// ─── Main Screen ──────────────────────────────────────────────────────────────

export default function FacilitiesScreen() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = facilities.filter(
    (f) => activeCategory === "All" || f.category === activeCategory
  );

  return (
    <Box as="section" bg="#EEF6FB" minH="100vh" py={{ base: 12, md: 20 }} position="relative" overflow="hidden">

      {/* Background blobs */}
      <Box position="absolute" top="-100px" right="-100px" w="500px" h="500px" borderRadius="full"
        style={{ background: "radial-gradient(circle, rgba(145,200,228,0.12) 0%, transparent 70%)" }} zIndex={0} />
      <Box position="absolute" bottom="-80px" left="-80px" w="400px" h="400px" borderRadius="full"
        style={{ background: "radial-gradient(circle, rgba(70,130,169,0.08) 0%, transparent 70%)" }} zIndex={0} />

      <Box maxW="1200px" mx="auto" px={{ base: 6, md: 12 }} position="relative" zIndex={1}>

        {/* ── Header ── */}
        <VStack align="flex-start" gap={0} mb={12}>
          <HStack gap={3} mb={4}>
            <Box w="24px" h="2px" bg="#4682A9" borderRadius="full" />
            <Text fontSize="11px" fontWeight="700" letterSpacing="0.2em" textTransform="uppercase" color="#4682A9">
              Infrastructure
            </Text>
          </HStack>

          <Flex justify="space-between" align="flex-end" w="100%" flexWrap="wrap" gap={5} mb={8}>
            <Box>
              <Text
                fontSize={{ base: "3xl", md: "5xl" }}
                fontWeight="800"
                color="#1A2E3E"
                lineHeight="1.05"
                letterSpacing="-0.025em"
              >
                Built for{" "}
                <Text as="span" color="#4682A9">
                  Every Moment.
                </Text>
              </Text>
              <Text fontSize="md" color="#6B8EA8" mt={3} maxW="460px" lineHeight="1.7">
                From emergency rooms to recovery wards — our facilities are designed
                so no patient ever has to leave town for serious care.
              </Text>
            </Box>
          </Flex>

          {/* Stats strip */}
          <Box
            w="100%"
            borderRadius="14px"
            overflow="hidden"
            border="1.5px solid"
            borderColor="#C8DFF0"
            bg="white"
            mb={8}
          >
            <Grid templateColumns={{ base: "repeat(3, 1fr)", md: "repeat(6, 1fr)" }}>
              {stats.map(({ value, label }, i) => (
                <Box
                  key={label}
                  py={4}
                  px={4}
                  textAlign="center"
                  borderRight={i < stats.length - 1 ? "1px solid" : "none"}
                  borderColor="#E0ECF5"
                  borderBottom={{ base: i < 3 ? "1px solid" : "none", md: "none" }}
                  _last={{ borderRight: "none" }}
                >
                  <Text fontSize={{ base: "xl", md: "2xl" }} fontWeight="800" color="#4682A9" lineHeight="1">
                    {value}
                  </Text>
                  <Text fontSize="10px" color="#8BAEC4" fontWeight="500" letterSpacing="0.08em" textTransform="uppercase" mt={1}>
                    {label}
                  </Text>
                </Box>
              ))}
            </Grid>
          </Box>

          {/* Category filter */}
          <Box
            overflowX="auto"
            w="100%"
            pb={2}
            sx={{
              "&::-webkit-scrollbar": { height: "3px" },
              "&::-webkit-scrollbar-thumb": { bg: "#C8DFF0", borderRadius: "full" },
            }}
          >
            <HStack gap={2} minW="max-content">
              {categories.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <Button
                    key={cat}
                    h="36px"
                    px={5}
                    borderRadius="full"
                    fontSize="xs"
                    fontWeight={active ? "700" : "600"}
                    bg={active ? "#4682A9" : "white"}
                    color={active ? "white" : "#6B8EA8"}
                    border="1.5px solid"
                    borderColor={active ? "#4682A9" : "#C8DFF0"}
                    _hover={{ bg: active ? "#3a6e94" : "#EEF6FB", borderColor: active ? "#3a6e94" : "#91C8E4" }}
                    onClick={() => setActiveCategory(cat)}
                    transition="all 0.18s ease"
                    flexShrink={0}
                  >
                    {cat}
                  </Button>
                );
              })}
            </HStack>
          </Box>
        </VStack>

        {/* Result count */}
        <Text fontSize="sm" color="#8BAEC4" fontWeight="500" mb={6}>
          Showing{" "}
          <Text as="span" color="#1A2E3E" fontWeight="700">{filtered.length}</Text>
          {" "}facilit{filtered.length !== 1 ? "ies" : "y"}
          {activeCategory !== "All" ? ` · ${activeCategory}` : ""}
        </Text>

        {/* ── Cards Grid ── */}
        <Grid
          templateColumns={{ base: "1fr", md: "repeat(2, 1fr)", lg: "repeat(3, 1fr)" }}
          gap={6}
        >
          {filtered.map((facility) => (
            <FacilityCard key={facility.id} facility={facility} />
          ))}
        </Grid>

        {/* ── Bottom CTA ── */}
        <Box
          mt={16}
          p={{ base: 7, md: 10 }}
          borderRadius="20px"
          bg="white"
          border="1.5px solid"
          borderColor="#C8DFF0"
          boxShadow="0 4px 32px rgba(70,130,169,0.08)"
          position="relative"
          overflow="hidden"
        >
          {/* Decorative ring */}
          <Box
            position="absolute"
            right="-60px"
            top="-60px"
            w="240px"
            h="240px"
            borderRadius="full"
            border="40px solid"
            borderColor="#EEF6FB"
            zIndex={0}
          />

          <Flex align="center" justify="space-between" flexWrap="wrap" gap={8} position="relative" zIndex={1}>
            <HStack gap={5} align="flex-start">
              <Box
                w="56px"
                h="56px"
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
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
                </svg>
              </Box>
              <VStack align="flex-start" gap={1}>
                <Text fontSize={{ base: "lg", md: "xl" }} fontWeight="800" color="#1A2E3E" letterSpacing="-0.01em">
                  Want a facility tour before admission?
                </Text>
                <Text fontSize="sm" color="#6B8EA8" maxW="400px" lineHeight="1.6">
                  Visit us in person or speak to our patient coordinator — we'll walk you through everything so you feel at home.
                </Text>
              </VStack>
            </HStack>

            <HStack gap={3} flexShrink={0}>
              <Button
                h="46px"
                px={7}
                borderRadius="full"
                fontSize="sm"
                fontWeight="700"
                bg="#4682A9"
                color="white"
                boxShadow="0 4px 16px rgba(70,130,169,0.3)"
                _hover={{ bg: "#3a6e94", transform: "translateY(-1px)", boxShadow: "0 6px 24px rgba(70,130,169,0.4)" }}
                _active={{ transform: "translateY(0)" }}
                transition="all 0.18s ease"
              >
                Book a Tour
              </Button>
              <Button
                h="46px"
                px={7}
                borderRadius="full"
                fontSize="sm"
                fontWeight="600"
                variant="outline"
                borderColor="#C8DFF0"
                color="#4682A9"
                _hover={{ bg: "#EEF6FB", borderColor: "#4682A9" }}
                transition="all 0.18s ease"
              >
                Call Us
              </Button>
            </HStack>
          </Flex>
        </Box>

      </Box>
    </Box>
  );
}
