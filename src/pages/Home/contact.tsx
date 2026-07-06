import { useState } from "react";
import {
  Box,
  Button,
  Flex,
  HStack,
  Input,
  Text,
} from "@chakra-ui/react";

// ─── Data ─────────────────────────────────────────────────────────────────────

const CONTACT_ITEMS = [
  { icon: "📞", role: "Main Reception",   value: "+91 135 XXX XXXX",           sub: "Mon – Sat, 8 am – 8 pm" },
  { icon: "✉️",  role: "Email",            value: "appointments@shivalikhills.in", sub: "Reply within 24 hours" },
  { icon: "💬", role: "WhatsApp",         value: "+91 98XXX XXXXX",            sub: "Send a message anytime" },
  { icon: "🎧", role: "OPD Helpdesk",     value: "+91 135 XXX XXXY",           sub: "Lab results & reports" },
];

const HOURS = [
  { day: "Monday – Friday", time: "9:00 am – 7:00 pm", badge: false },
  { day: "Saturday",        time: "9:00 am – 5:00 pm", badge: false },
  { day: "Sunday",          time: "10:00 am – 3:00 pm", badge: false },
  { day: "Emergency & ICU", time: "",                   badge: true  },
  { day: "Pharmacy",        time: "",                   badge: true  },
];

const DEPARTMENTS = [
  "Cardiology", "Neurology", "Orthopaedics",
  "Maternity & Gynaecology", "Paediatrics",
  "Oncology", "Diagnostics & Lab", "General Medicine",
];

// ─── Tokens ───────────────────────────────────────────────────────────────────

const T = {
  bg:          "#0D1F2D",
  accent:      "#4682A9",
  light:       "#91C8E4",
  mid:         "#749BC2",
  cardBg:      "rgba(255,255,255,0.04)",
  cardBorder:  "rgba(145,200,228,0.12)",
  iconBg:      "rgba(70,130,169,0.18)",
  iconBorder:  "rgba(70,130,169,0.30)",
  muted:       "rgba(255,255,255,0.50)",
  faint:       "rgba(255,255,255,0.35)",
  divider:     "rgba(255,255,255,0.07)",
  rowBorder:   "rgba(255,255,255,0.06)",
  inputBg:     "rgba(255,255,255,0.05)",
  inputBorder: "rgba(145,200,228,0.15)",
};

// ─── Shared input CSS (native elements) ───────────────────────────────────────

const nativeInputStyle: React.CSSProperties = {
  width: "100%",
  height: "44px",
  padding: "0 14px",
  background: T.inputBg,
  border: `1px solid ${T.inputBorder}`,
  borderRadius: "10px",
  color: "white",
  fontSize: "14px",
  fontFamily: "inherit",
  outline: "none",
  boxSizing: "border-box",
};

const nativeTextareaStyle: React.CSSProperties = {
  ...nativeInputStyle,
  height: "auto",
  minHeight: "100px",
  padding: "11px 14px",
  resize: "vertical",
  lineHeight: "1.5",
};

const nativeSelectStyle: React.CSSProperties = {
  ...nativeInputStyle,
  appearance: "none",
  cursor: "pointer",
  background: "#1A3347",
};

// ─── Small helpers ─────────────────────────────────────────────────────────────

function LabelText({ children }: { children: React.ReactNode }) {
  return (
    <Text
      fontSize="11px"
      fontWeight="600"
      letterSpacing="0.1em"
      textTransform="uppercase"
      color={T.faint}
      mb={2}
    >
      {children}
    </Text>
  );
}

function CardLabel({ children }: { children: React.ReactNode }) {
  return (
    <Flex align="center" gap={2} mb={5}>
      <Box w="6px" h="6px" borderRadius="full" bg={T.mid} flexShrink={0} />
      <Text fontSize="10px" fontWeight="700" letterSpacing="0.18em" textTransform="uppercase" color={T.mid}>
        {children}
      </Text>
    </Flex>
  );
}

function Card({ children, colSpan }: { children: React.ReactNode; colSpan?: boolean }) {
  return (
    <Box
      bg={T.cardBg}
      border="1px solid"
      borderColor={T.cardBorder}
      borderRadius="16px"
      p={7}
      style={colSpan ? { gridColumn: "1 / -1" } : undefined}
    >
      {children}
    </Box>
  );
}

function Badge24() {
  return (
    <Box
      as="span"
      px={2}
      py="2px"
      borderRadius="full"
      fontSize="9px"
      fontWeight="700"
      letterSpacing="0.1em"
      style={{
        background: "rgba(70,130,169,0.25)",
        color: T.light,
        border: "1px solid rgba(145,200,228,0.25)",
        textTransform: "uppercase" as const,
      }}
    >
      24 / 7
    </Box>
  );
}

// ─── Sections ─────────────────────────────────────────────────────────────────

function EmergencyStrip() {
  return (
    <Box style={{ gridColumn: "1 / -1" }}>
      <Flex
        align="center"
        justify="space-between"
        gap={5}
        flexWrap="wrap"
        borderRadius="16px"
        p={{ base: 5, md: 7 }}
        border="1px solid"
        borderColor="rgba(145,200,228,0.20)"
        style={{
          background: "linear-gradient(135deg, rgba(70,130,169,0.22), rgba(44,95,130,0.22))",
        }}
      >
        <HStack gap={4}>
          <Box position="relative">
            <Flex
              w="44px" h="44px" borderRadius="full"
              bg="rgba(145,200,228,0.15)"
              border="1px solid" borderColor="rgba(145,200,228,0.30)"
              align="center" justify="center" fontSize="20px"
            >
              🚑
            </Flex>
            <Box
              position="absolute"
              inset="-6px"
              borderRadius="full"
              border="1.5px solid"
              borderColor="rgba(145,200,228,0.25)"
              sx={{
                animation: "pulseRing 2s ease-in-out infinite",
                "@keyframes pulseRing": {
                  "0%, 100%": { transform: "scale(1)", opacity: 0.4 },
                  "50%":       { transform: "scale(1.18)", opacity: 0 },
                },
              }}
            />
          </Box>
          <Box>
            <Text fontSize="11px" textTransform="uppercase" letterSpacing="0.14em" color={T.faint} mb="3px">
              Emergency & Ambulance
            </Text>
            <Text fontSize="24px" fontWeight="800" color="white" letterSpacing="-0.01em">
              1800-XXX-XXXX
            </Text>
            <Text fontSize="12px" color={T.faint} mt="1px">
              Available 24 hours, 7 days
            </Text>
          </Box>
        </HStack>

        <Button
          h="44px" px={8} borderRadius="full"
          bgGradient={`linear(135deg, ${T.accent}, ${T.light})`}
          color="white" fontSize="13px" fontWeight="700" letterSpacing="0.06em"
          boxShadow="0 4px 20px rgba(70,130,169,0.40)"
          _hover={{ transform: "translateY(-2px)", boxShadow: "0 8px 28px rgba(70,130,169,0.55)" }}
          _active={{ transform: "translateY(0)" }}
          transition="all 0.2s ease"
          whiteSpace="nowrap"
        >
          Call Now
        </Button>
      </Flex>
    </Box>
  );
}

function ContactCard() {
  return (
    <Card>
      <CardLabel>Contact Details</CardLabel>
      <Flex direction="column" gap={5}>
        {CONTACT_ITEMS.map((item) => (
          <Flex key={item.role} align="flex-start" gap={4}>
            <Flex
              w="38px" h="38px" borderRadius="10px"
              bg={T.iconBg} border="1px solid" borderColor={T.iconBorder}
              align="center" justify="center" flexShrink={0} fontSize="17px"
            >
              {item.icon}
            </Flex>
            <Box flex="1">
              <Text fontSize="11px" color={T.faint} textTransform="uppercase" letterSpacing="0.1em" mb="2px">
                {item.role}
              </Text>
              <Text fontSize="15px" color="white" fontWeight="500" lineHeight="1.4">
                {item.value}
              </Text>
              <Text fontSize="12px" color={T.faint} mt="2px">
                {item.sub}
              </Text>
            </Box>
          </Flex>
        ))}
      </Flex>
    </Card>
  );
}

function HoursAndLocationCard() {
  return (
    <Card>
      <CardLabel>Visiting Hours</CardLabel>
      <Flex direction="column" gap={0} mb={6}>
        {HOURS.map((row, i) => (
          <Flex
            key={row.day}
            justify="space-between" align="center"
            py="9px"
            borderBottom={i < HOURS.length - 1 ? "1px solid" : "none"}
            borderTop={i === 3 ? "1px solid" : "none"}
            borderColor={T.rowBorder}
            mt={i === 3 ? 2 : 0}
            pt={i === 3 ? 4 : undefined}
          >
            <Text fontSize="13px" color={T.muted}>{row.day}</Text>
            {row.badge ? <Badge24 /> : (
              <Text fontSize="13px" color="white" fontWeight="500">{row.time}</Text>
            )}
          </Flex>
        ))}
      </Flex>

      <CardLabel>Location</CardLabel>
      <Flex
        h="160px" borderRadius="12px" direction="column"
        align="center" justify="center" gap={2} mb={4}
        bg="rgba(70,130,169,0.08)" border="1px solid" borderColor="rgba(70,130,169,0.15)"
      >
        <Text fontSize="28px">📍</Text>
        <Text fontSize="14px" color="rgba(255,255,255,0.75)" fontWeight="500" textAlign="center" lineHeight="1.5">
          23, Rajpur Road<br />Dehradun, Uttarakhand – 248001
        </Text>
        <Text fontSize="12px" color={T.faint} textAlign="center">
          Opposite Clock Tower · Near ISBT
        </Text>
      </Flex>

      <Button
        w="100%" h="44px" borderRadius="10px"
        bg="rgba(70,130,169,0.20)" border="1px solid" borderColor="rgba(70,130,169,0.35)"
        color={T.light} fontSize="13px" fontWeight="600" letterSpacing="0.04em"
        _hover={{ bg: "rgba(70,130,169,0.35)", borderColor: "rgba(145,200,228,0.5)" }}
        _active={{ transform: "scale(0.98)" }}
        transition="all 0.18s ease"
      >
        🧭 Get Directions
      </Button>
    </Card>
  );
}

function AppointmentForm() {
  const [form, setForm] = useState({ name: "", phone: "", department: "", date: "", note: "" });

  return (
    <Box style={{ gridColumn: "1 / -1" }}>
      <Card>
        <CardLabel>Book an Appointment</CardLabel>

        <Box
          display="grid"
          style={{ gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "16px" }}
        >
          {/* Name */}
          <Box>
            <LabelText>Full Name</LabelText>
            <input
              style={nativeInputStyle}
              placeholder="Your full name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </Box>

          {/* Phone */}
          <Box>
            <LabelText>Phone Number</LabelText>
            <input
              style={nativeInputStyle}
              type="tel"
              placeholder="+91"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
          </Box>

          {/* Department */}
          <Box>
            <LabelText>Department</LabelText>
            <select
              style={nativeSelectStyle}
              value={form.department}
              onChange={(e) => setForm({ ...form, department: e.target.value })}
            >
              <option value="">Select department</option>
              {DEPARTMENTS.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </Box>

          {/* Date */}
          <Box>
            <LabelText>Preferred Date</LabelText>
            <input
              style={{ ...nativeInputStyle, colorScheme: "dark" } as React.CSSProperties}
              type="date"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
            />
          </Box>

          {/* Note — full width */}
          <Box style={{ gridColumn: "1 / -1" }}>
            <LabelText>
              Brief Note{" "}
              <Text as="span" fontWeight="400" textTransform="none" letterSpacing="0" opacity={0.4}>
                (optional)
              </Text>
            </LabelText>
            <textarea
              style={nativeTextareaStyle}
              placeholder="Describe your symptoms or reason for visit…"
              value={form.note}
              onChange={(e) => setForm({ ...form, note: e.target.value })}
            />
          </Box>
        </Box>

        <Flex align="center" gap={5} mt={6} flexWrap="wrap">
          <Button
            h="48px" px={9} borderRadius="full"
            bgGradient={`linear(135deg, ${T.accent}, ${T.light})`}
            color="white" fontSize="14px" fontWeight="700" letterSpacing="0.05em"
            boxShadow="0 4px 20px rgba(70,130,169,0.35)"
            _hover={{ transform: "translateY(-2px)", boxShadow: "0 8px 28px rgba(70,130,169,0.50)" }}
            _active={{ transform: "translateY(0)" }}
            transition="all 0.2s ease"
          >
            Request Appointment
          </Button>
          <Text fontSize="12px" color="rgba(255,255,255,0.30)">
            We confirm within 2 hours on working days
          </Text>
        </Flex>
      </Card>
    </Box>
  );
}

// ─── Page ──────────────────────────────────────────────────────────────────────

export default function ContactPage() {
  return (
    <Box as="section" position="relative" minH="100vh" bg={T.bg} overflow="hidden">

      {/* Top rule */}
      <Box
        position="absolute" top="0" left="0" right="0" h="3px" zIndex={2}
        bgGradient="linear(to-r, #4682A9, #91C8E4, #749BC2)"
      />

      {/* Grid texture */}
      <Box
        position="absolute" inset="0" zIndex={0} opacity={0.03}
        style={{
          backgroundImage: `
            linear-gradient(rgba(145,200,228,1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(145,200,228,1) 1px, transparent 1px)
          `,
          backgroundSize: "48px 48px",
        }}
      />

      <Box maxW="1100px" mx="auto" px={{ base: 6, md: 8 }} position="relative" zIndex={1}>

        {/* Header */}
        <Box pt={{ base: "80px", md: "100px" }} pb={12}>
          <Flex align="center" gap={3} mb={5}>
            <Box w="24px" h="2px" bg={T.light} borderRadius="full" />
            <Text fontSize="11px" fontWeight="700" letterSpacing="0.2em" textTransform="uppercase" color={T.light}>
              Shivalik Hills Hospital · Uttarakhand
            </Text>
          </Flex>
          <Text
            as="h1"
            fontSize={{ base: "4xl", md: "6xl", lg: "7xl" }}
            fontWeight="800"
            color="white"
            lineHeight="1.0"
            letterSpacing="-0.02em"
          >
            Get in{"\n"}
            <Text as="span" color={T.light}>Touch.</Text>
          </Text>
          <Text fontSize="15px" color={T.muted} lineHeight="1.7" maxW="420px" mt={4}>
            Appointments, inquiries, or referrals — we're here around the clock.
            Reach the right department directly.
          </Text>
        </Box>

        {/* Divider */}
        <Box h="1px" bg={T.divider} mb={12} />

        {/* Main grid */}
        <Box
          display="grid"
          style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 460px), 1fr))", gap: "24px" }}
          pb={16}
        >
          <EmergencyStrip />
          <ContactCard />
          <HoursAndLocationCard />
          <AppointmentForm />
        </Box>

        {/* Footer */}
        <Text textAlign="center" fontSize="12px" color="rgba(255,255,255,0.25)" pb={8}>
          Shivalik Hills Hospital &nbsp;·&nbsp; NABH Accredited &nbsp;·&nbsp;
          <Text as="span" color="rgba(255,255,255,0.40)">Established 2004</Text>
        </Text>

      </Box>
    </Box>
  );
}
