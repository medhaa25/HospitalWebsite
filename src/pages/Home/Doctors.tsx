// import { useState } from "react";
// import {
//   Box,
//   Button,
//   Flex,
//   Grid,
//   HStack,
//   Input,
//   Text,
//   VStack,
// } from "@chakra-ui/react";

// // ─── Data ─────────────────────────────────────────────────────────────────────

// const departments = [
//   "All", "ENT", "General Surgery", "Gynaecology", "General Medicine",
//   "Cardiology", "Orthopedics", "Pediatrics", "Pathology", "Anaesthesia", "General Duty",
// ];

// const deptColors: Record<string, string> = {
//   "ENT": "#4682A9",
//   "General Surgery": "#059669",
//   "Gynaecology": "#DB2777",
//   "General Medicine": "#7C3AED",
//   "Cardiology": "#4682A9",
//   "Orthopedics": "#059669",
//   "Pediatrics": "#D97706",
//   "Pathology": "#0284C7",
//   "Anaesthesia": "#749BC2",
//   "General Duty": "#6B7280",
// };

// // NOTE: exp, days, timing, rating, reviews, available, tags are DUMMY placeholder
// // values — not from real records. Replace with actual data when available.
// const rawDoctors = [
//   { name: "Dr. R.S Chauhan", dept: "ENT", role: "ENT Surgeon & Medical Superintendent", qual: "MBBS, DLO", exp: "20 yrs", days: "Mon, Wed, Fri", timing: "10 AM – 1 PM", rating: 4.8, reviews: 120, available: true, tags: ["ENT Surgery", "Sinus Care"] },
//   { name: "Dr. Pawan Yadav", dept: "General Surgery", role: "General & Laparoscopic Surgeon", qual: "MBBS, MS, FMAS", exp: "15 yrs", days: "Tue, Thu, Sat", timing: "9 AM – 12 PM", rating: 4.7, reviews: 98, available: true, tags: ["Laparoscopy", "Hernia"] },
//   { name: "Dr. Anu Bharti", dept: "Gynaecology", role: "Obstetrics & Gynaecology", qual: "MBBS, MS, DNB, FMAS", exp: "14 yrs", days: "Mon – Sat", timing: "11 AM – 2 PM", rating: 4.9, reviews: 210, available: true, tags: ["High-Risk OB", "Laparoscopy"] },
//   { name: "Dr. J.P Chamoli", dept: "General Medicine", role: "Physician", qual: "MBBS, MD", exp: "22 yrs", days: "Mon, Tue, Thu", timing: "9 AM – 1 PM", rating: 4.6, reviews: 145, available: true, tags: ["Internal Medicine", "Diabetes Care"] },
//   { name: "Dr. Avttar Singh Mehra", dept: "Cardiology", role: "Physician, Interventional Cardiologist & Radiologist", qual: "MBBS, MD (Gold Medalist), DNB (Cardiology), DMRD (Radiology)", exp: "18 yrs", days: "Mon, Wed, Fri", timing: "10 AM – 2 PM", rating: 4.9, reviews: 260, available: true, tags: ["Angioplasty", "Echo", "Imaging"] },
//   { name: "Dr. Ishan Budhiraja", dept: "Orthopedics", role: "Orthopaedic Joint Replacement Surgeon", qual: "MBBS, DNB, FIJR, FIAA", exp: "13 yrs", days: "Wed, Fri, Sat", timing: "11 AM – 3 PM", rating: 4.7, reviews: 132, available: false, tags: ["Joint Replacement", "Arthroscopy"] },
//   { name: "Dr. Atish Pagare", dept: "Pediatrics", role: "Pediatrician", qual: "MBBS, DNB", exp: "10 yrs", days: "Tue, Thu, Fri", timing: "9 AM – 12 PM", rating: 4.8, reviews: 176, available: true, tags: ["Vaccination", "Child Care"] },
//   { name: "Dr. Kanishka Harariya", dept: "Pathology", role: "Pathologist", qual: "MBBS, MD", exp: "11 yrs", days: "Mon – Fri", timing: "9 AM – 4 PM", rating: 4.5, reviews: 64, available: true, tags: ["Biopsy", "Lab Diagnostics"] },
//   { name: "Dr. Anshuman Singh", dept: "Anaesthesia", role: "Anaesthetist", qual: "MBBS, MD", exp: "12 yrs", days: "Mon – Sat", timing: "On-Call", rating: 4.7, reviews: 58, available: true, tags: ["General Anaesthesia", "Pain Management"] },
//   { name: "Dr. Abhay Nautiyal", dept: "General Duty", role: "General Duty Doctor", qual: "MBBS, FIDM", exp: "6 yrs", days: "Rotational Shifts", timing: "24 / 7 Coverage", rating: 4.4, reviews: 40, available: true, tags: ["Diabetes Care", "General Duty"] },
//   { name: "Dr. Priya Chaudhary", dept: "General Duty", role: "General Duty Doctor", qual: "MBBS", exp: "4 yrs", days: "Rotational Shifts", timing: "24 / 7 Coverage", rating: 4.3, reviews: 27, available: true, tags: ["General Duty"] },
//   { name: "Dr. Md. Riyaz Anwar", dept: "General Duty", role: "General Duty Doctor", qual: "MBBS", exp: "5 yrs", days: "Rotational Shifts", timing: "24 / 7 Coverage", rating: 4.4, reviews: 33, available: true, tags: ["General Duty"] },
//   { name: "Dr. Vivek Ramola", dept: "General Duty", role: "General Duty Doctor", qual: "MBBS", exp: "5 yrs", days: "Rotational Shifts", timing: "24 / 7 Coverage", rating: 4.3, reviews: 29, available: false, tags: ["General Duty"] },
//   { name: "Dr. Malika Sajwan", dept: "General Duty", role: "General Duty Doctor", qual: "MBBS", exp: "3 yrs", days: "Rotational Shifts", timing: "24 / 7 Coverage", rating: 4.2, reviews: 21, available: true, tags: ["General Duty"] },
// ];

// const doctors = rawDoctors.map((d, i) => ({
//   ...d,
//   id: i + 1,
//   initials: d.name
//     .replace("Dr. ", "")
//     .split(" ")
//     .map((w) => w[0])
//     .filter(Boolean)
//     .slice(0, 2)
//     .join("")
//     .toUpperCase(),
//   color: deptColors[d.dept] || "#4682A9",
// }));

// // ─── Star Rating ──────────────────────────────────────────────────────────────

// function Stars({ rating }: { rating: number }) {
//   return (
//     <HStack gap={0.5}>
//       {[1, 2, 3, 4, 5].map((s) => (
//         <svg key={s} width="11" height="11" viewBox="0 0 24 24"
//           fill={s <= Math.round(rating) ? "#F59E0B" : "none"}
//           stroke="#F59E0B" strokeWidth="2">
//           <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
//         </svg>
//       ))}
//     </HStack>
//   );
// }

// // ─── Doctor Card ──────────────────────────────────────────────────────────────

// function DoctorCard({ doc }: { doc: typeof doctors[0] }) {
//   const [hovered, setHovered] = useState(false);

//   return (
//     <Box
//       bg="white"
//       borderRadius="20px"
//       border="1.5px solid"
//       borderColor={hovered ? `${doc.color}33` : "#E0ECF5"}
//       overflow="hidden"
//       boxShadow={hovered
//         ? `0 16px 48px ${doc.color}14, 0 2px 8px rgba(0,0,0,0.04)`
//         : "0 2px 12px rgba(70,130,169,0.06)"}
//       transform={hovered ? "translateY(-5px)" : "translateY(0)"}
//       transition="all 0.24s ease"
//       onMouseEnter={() => setHovered(true)}
//       onMouseLeave={() => setHovered(false)}
//       cursor="pointer"
//     >
//       {/* Top colour band */}
//       <Box h="4px" bg={doc.color} />

//       <Box p={6}>
//         <Flex gap={4} align="flex-start" mb={5}>
//           {/* Avatar */}
//           <Box
//             w="60px"
//             h="60px"
//             borderRadius="14px"
//             bg={`${doc.color}18`}
//             border="2px solid"
//             borderColor={`${doc.color}33`}
//             display="flex"
//             alignItems="center"
//             justifyContent="center"
//             flexShrink={0}
//           >
//             <Text fontSize="lg" fontWeight="800" color={doc.color} letterSpacing="-0.02em">
//               {doc.initials}
//             </Text>
//           </Box>

//           {/* Name + dept */}
//           <Box flex="1" minW="0">
//             <Text fontSize="md" fontWeight="700" color="#1A2E3E" lineHeight="1.2">
//               {doc.name}
//             </Text>
//             <Text fontSize="xs" color={doc.color} fontWeight="600" mt={0.5}>
//               {doc.role}
//             </Text>
//             <HStack gap={2} mt={1.5}>
//               <Box
//                 px={2}
//                 py={0.5}
//                 borderRadius="full"
//                 bg={`${doc.color}12`}
//                 border="1px solid"
//                 borderColor={`${doc.color}22`}
//               >
//                 <Text fontSize="9px" fontWeight="700" color={doc.color} letterSpacing="0.1em" textTransform="uppercase">
//                   {doc.dept}
//                 </Text>
//               </Box>
//               <Box
//                 px={2}
//                 py={0.5}
//                 borderRadius="full"
//                 bg={doc.available ? "#D1FAE5" : "#FEE2E2"}
//               >
//                 <HStack gap={1}>
//                   <Box w="5px" h="5px" borderRadius="full" bg={doc.available ? "#10B981" : "#EF4444"} />
//                   <Text fontSize="9px" fontWeight="700" color={doc.available ? "#065F46" : "#991B1B"} letterSpacing="0.08em">
//                     {doc.available ? "Available" : "On Leave"}
//                   </Text>
//                 </HStack>
//               </Box>
//             </HStack>
//           </Box>
//         </Flex>

//         {/* Qualification */}
//         <Box
//           px={3}
//           py={2}
//           borderRadius="8px"
//           bg="#F0F7FF"
//           mb={4}
//         >
//           <Text fontSize="11px" color="#4A6E8A" lineHeight="1.5">
//             {doc.qual}
//           </Text>
//         </Box>

//         {/* Tags */}
//         <HStack gap={1.5} flexWrap="wrap" mb={4}>
//           {doc.tags.map((t) => (
//             <Box
//               key={t}
//               px={2}
//               py={0.5}
//               borderRadius="md"
//               bg={hovered ? `${doc.color}10` : "#F4F8FB"}
//               transition="background 0.2s"
//             >
//               <Text fontSize="10px" fontWeight="600" color={hovered ? doc.color : "#5A7A90"}>
//                 {t}
//               </Text>
//             </Box>
//           ))}
//         </HStack>

//         {/* Rating + Exp */}
//         <Flex justify="space-between" align="center" mb={5}>
//           <HStack gap={2}>
//             <Stars rating={doc.rating} />
//             <Text fontSize="12px" fontWeight="700" color="#374151">{doc.rating}</Text>
//             <Text fontSize="11px" color="#9BADB8">({doc.reviews})</Text>
//           </HStack>
//           <HStack gap={1}>
//             <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#91C8E4" strokeWidth="2.5" strokeLinecap="round">
//               <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
//             </svg>
//             <Text fontSize="11px" fontWeight="600" color="#5A7A90">{doc.exp} exp.</Text>
//           </HStack>
//         </Flex>

//         {/* Schedule */}
//         <Box
//           px={3}
//           py={2.5}
//           borderRadius="10px"
//           border="1px dashed"
//           borderColor="#C8DFF0"
//           bg="#F7FBFF"
//           mb={5}
//         >
//           <HStack justify="space-between">
//             <HStack gap={1.5}>
//               <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#749BC2" strokeWidth="2.5" strokeLinecap="round">
//                 <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
//               </svg>
//               <Text fontSize="10px" fontWeight="600" color="#4A6E8A">{doc.days}</Text>
//             </HStack>
//             <HStack gap={1.5}>
//               <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#749BC2" strokeWidth="2.5" strokeLinecap="round">
//                 <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
//               </svg>
//               <Text fontSize="10px" fontWeight="600" color="#4A6E8A">{doc.timing}</Text>
//             </HStack>
//           </HStack>
//         </Box>

//         {/* Actions */}
//         <HStack gap={2}>
//           <Button
//             flex="1"
//             h="40px"
//             borderRadius="10px"
//             fontSize="xs"
//             fontWeight="700"
//             color="white"
//             bg={doc.color}
//             _hover={{ filter: "brightness(1.08)", transform: "translateY(-1px)" }}
//             _active={{ transform: "translateY(0)" }}
//             transition="all 0.18s ease"
//             // isDisabled={!doc.available}
//             opacity={doc.available ? 1 : 0.5}
//           >
//             Book Appointment
//           </Button>
//           <Button
//             h="40px"
//             w="40px"
//             borderRadius="10px"
//             variant="outline"
//             borderColor="#C8DFF0"
//             color="#749BC2"
//             p={0}
//             _hover={{ bg: `${doc.color}10`, borderColor: doc.color, color: doc.color }}
//             transition="all 0.18s ease"
//             aria-label="View profile"
//           >
//             <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
//               <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
//             </svg>
//           </Button>
//         </HStack>
//       </Box>
//     </Box>
//   );
// }

// // ─── Main Screen ──────────────────────────────────────────────────────────────

// export default function DoctorsScreen() {
//   const [activeTab, setActiveTab] = useState("All");
//   const [search, setSearch] = useState("");

//   const filtered = doctors.filter((d) => {
//     const matchDept = activeTab === "All" || d.dept === activeTab;
//     const q = search.toLowerCase();
//     const matchSearch =
//       !q ||
//       d.name.toLowerCase().includes(q) ||
//       d.dept.toLowerCase().includes(q) ||
//       d.role.toLowerCase().includes(q) ||
//       d.tags.some((t) => t.toLowerCase().includes(q));
//     return matchDept && matchSearch;
//   });

//   return (
//     <Box as="section" bg="#311541ea" minH="100vh" py={{ base: 12, md: 20 }}>

//       {/* ── Header ── */}
//       <Box maxW="1200px" mx="auto" px={{ base: 6, md: 12 }} mb={10}>
//         <HStack gap={3} mb={4}>
//           <Box w="24px" h="2px" bg="#B18AD1" borderRadius="full" />
//           <Text fontSize="11px" fontWeight="700" letterSpacing="0.2em" textTransform="uppercase" color="#B18AD1">
//             Our Medical Team
//           </Text>
//         </HStack>

//         <Flex justify="space-between" align="flex-end" flexWrap="wrap" gap={6} mb={8}>
//           <Box>
//             <Text
//               fontSize={{ base: "3xl", md: "5xl" }}
//               fontWeight="800"
//               color="#eee5f7"
//               lineHeight="1.05"
//               letterSpacing="-0.025em"
//             >
//               Meet Our{" "}
//               <Text as="span" color="#B18AD1">
//                 Specialists.
//               </Text>
//             </Text>
//             <Text fontSize="md" color="#cdbcdb" mt={3} maxW="440px" lineHeight="1.7" textAlign="left">
//               Trained at India's top institutions, our doctors bring metropolitan expertise to every consultation.
//             </Text>
//           </Box>

//           {/* Search */}
//           <Box position="relative" w={{ base: "100%", md: "320px" }} flexShrink={0}>
//             <Box position="absolute" left={4} top="50%" transform="translateY(-50%)" color="#91C8E4" zIndex={1}>
//               <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
//                 <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
//               </svg>
//             </Box>
//             <Input
//               pl={10}
//               h="46px"
//               borderRadius="12px"
//               border="1.5px solid"
//               borderColor="#C8DFF0"
//               bg="white"
//               fontSize="sm"
//               color="#2b1a3e"
//               placeholder="Search by name, dept, specialty…"
//               _placeholder={{ color: "#b5a0c8" }}
//               _focus={{ borderColor: "#502173", boxShadow: "0 0 0 3px #7c509d76" }}
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//             />
//           </Box>
//         </Flex>

//         {/* ── Department filter tabs ── */}
//         <Box
//           overflowX="auto"
//           pb={2}
//           css={{
//             "&::-webkit-scrollbar": { height: "3px" },
//             "&::-webkit-scrollbar-track": { background: "transparent" },
//             "&::-webkit-scrollbar-thumb": { background: "#ddc8f0", borderRadius: "9999px" },
//           }}
//         >
//           <HStack gap={2} minW="max-content">
//             {departments.map((dept) => {
//               const active = activeTab === dept;
//               return (
//                 <Button
//                   key={dept}
//                   h="36px"
//                   px={5}
//                   borderRadius="full"
//                   fontSize="xs"
//                   fontWeight={active ? "700" : "600"}
//                   bg={active ? "#8d69cf" : "white"}
//                   color={active ? "white" : "#6B8EA8"}
//                   border="1.5px solid"
//                   borderColor={active ? "#4682A9" : "#C8DFF0"}
//                   _hover={{
//                     bg: active ? "#4f3a94" : "#f4eefb",
//                     borderColor: active ? "#5f3a94" : "#c491e4",
//                   }}
//                   onClick={() => setActiveTab(dept)}
//                   transition="all 0.18s ease"
//                   flexShrink={0}
//                 >
//                   {dept}
//                 </Button>
//               );
//             })}
//           </HStack>
//         </Box>
//       </Box>

//       {/* ── Cards Grid ── */}
//       <Box maxW="1200px" mx="auto" px={{ base: 6, md: 12 }}>
//         {filtered.length === 0 ? (
//           <Flex direction="column" align="center" justify="center" py={24} gap={4}>
//             <Box color="#B8D4E4">
//               <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
//                 <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
//               </svg>
//             </Box>
//             <Text fontSize="lg" fontWeight="700" color="#4A6E8A">No doctors found</Text>
//             <Text fontSize="sm" color="#8BAEC4">Try a different department or search term.</Text>
//             <Button
//               mt={2}
//               h="40px"
//               px={6}
//               borderRadius="full"
//               fontSize="sm"
//               fontWeight="600"
//               bg="#6946a9"
//               color="white"
//               _hover={{ bg: "#5b3a94" }}
//               onClick={() => { setActiveTab("All"); setSearch(""); }}
//             >
//               Clear Filters
//             </Button>
//           </Flex>
//         ) : (
//           <>
//             <Flex justify="space-between" align="center" mb={6}>
//               <Text fontSize="sm" color="#d7bdf1" fontWeight="500">
//                 Showing{" "}
//                 <Text as="span" color="#edeaf0" fontWeight="700">{filtered.length}</Text>
//                 {" "}doctor{filtered.length !== 1 ? "s" : ""}
//                 {activeTab !== "All" ? ` in ${activeTab}` : ""}
//               </Text>
//               <HStack gap={2}>
//                 <Text fontSize="xs" color="#e8dbf3">Sort:</Text>
//                 <Button
//                   h="32px"
//                   px={4}
//                   borderRadius="full"
//                   fontSize="xs"
//                   fontWeight="600"
//                   variant="outline"
//                   borderColor="#e8dbf3"
//                   color="#e8dbf3"
//                   _hover={{ bg: "white", borderColor: "#e8dbf3" }}
//                 >
//                   Experience ↓
//                 </Button>
//               </HStack>
//             </Flex>

//             <Grid
//               templateColumns={{
//                 base: "1fr",
//                 md: "repeat(2, 1fr)",
//                 lg: "repeat(3, 1fr)",
//               }}
//               gap={6}
//             >
//               {filtered.map((doc) => (
//                 <DoctorCard key={doc.id} doc={doc} />
//               ))}
//             </Grid>
//           </>
//         )}
//       </Box>
//     </Box>
//   );
// }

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
} from "@chakra-ui/react";

// ─── Data ─────────────────────────────────────────────────────────────────────

const departments = [
  "All", "ENT", "General Surgery", "Gynaecology", "General Medicine",
  "Cardiology", "Orthopedics", "Pediatrics", "Pathology", "Anaesthesia", "General Duty",
];

const deptColors: Record<string, string> = {
  "ENT": "#1E2A6E",
  "General Surgery": "#059669",
  "Gynaecology": "#DB2777",
  "General Medicine": "#6B3FA0",
  "Cardiology": "#1E2A6E",
  "Orthopedics": "#059669",
  "Pediatrics": "#D97706",
  "Pathology": "#0284C7",
  "Anaesthesia": "#6B3FA0",
  "General Duty": "#6B7280",
};

// NOTE: exp, days, timing, rating, reviews, available, tags are DUMMY placeholder
// values — not from real records. Replace with actual data when available.
const rawDoctors = [
  { name: "Dr. R.S Chauhan", dept: "ENT", role: "ENT Surgeon & Medical Superintendent", qual: "MBBS, DLO", exp: "20 yrs", days: "Mon, Wed, Fri", timing: "10 AM – 1 PM", rating: 4.8, reviews: 120, available: true, tags: ["ENT Surgery", "Sinus Care"] },
  { name: "Dr. Pawan Yadav", dept: "General Surgery", role: "General & Laparoscopic Surgeon", qual: "MBBS, MS, FMAS", exp: "15 yrs", days: "Tue, Thu, Sat", timing: "9 AM – 12 PM", rating: 4.7, reviews: 98, available: true, tags: ["Laparoscopy", "Hernia"] },
  { name: "Dr. Anu Bharti", dept: "Gynaecology", role: "Obstetrics & Gynaecology", qual: "MBBS, MS, DNB, FMAS", exp: "14 yrs", days: "Mon – Sat", timing: "11 AM – 2 PM", rating: 4.9, reviews: 210, available: true, tags: ["High-Risk OB", "Laparoscopy"] },
  { name: "Dr. J.P Chamoli", dept: "General Medicine", role: "Physician", qual: "MBBS, MD", exp: "22 yrs", days: "Mon, Tue, Thu", timing: "9 AM – 1 PM", rating: 4.6, reviews: 145, available: true, tags: ["Internal Medicine", "Diabetes Care"] },
  { name: "Dr. Avttar Singh Mehra", dept: "Cardiology", role: "Physician, Interventional Cardiologist & Radiologist", qual: "MBBS, MD (Gold Medalist), DNB (Cardiology), DMRD (Radiology)", exp: "18 yrs", days: "Mon, Wed, Fri", timing: "10 AM – 2 PM", rating: 4.9, reviews: 260, available: true, tags: ["Angioplasty", "Echo", "Imaging"] },
  { name: "Dr. Ishan Budhiraja", dept: "Orthopedics", role: "Orthopaedic Joint Replacement Surgeon", qual: "MBBS, DNB, FIJR, FIAA", exp: "13 yrs", days: "Wed, Fri, Sat", timing: "11 AM – 3 PM", rating: 4.7, reviews: 132, available: false, tags: ["Joint Replacement", "Arthroscopy"] },
  { name: "Dr. Atish Pagare", dept: "Pediatrics", role: "Pediatrician", qual: "MBBS, DNB", exp: "10 yrs", days: "Tue, Thu, Fri", timing: "9 AM – 12 PM", rating: 4.8, reviews: 176, available: true, tags: ["Vaccination", "Child Care"] },
  { name: "Dr. Kanishka Harariya", dept: "Pathology", role: "Pathologist", qual: "MBBS, MD", exp: "11 yrs", days: "Mon – Fri", timing: "9 AM – 4 PM", rating: 4.5, reviews: 64, available: true, tags: ["Biopsy", "Lab Diagnostics"] },
  { name: "Dr. Anshuman Singh", dept: "Anaesthesia", role: "Anaesthetist", qual: "MBBS, MD", exp: "12 yrs", days: "Mon – Sat", timing: "On-Call", rating: 4.7, reviews: 58, available: true, tags: ["General Anaesthesia", "Pain Management"] },
  { name: "Dr. Abhay Nautiyal", dept: "General Duty", role: "General Duty Doctor", qual: "MBBS, FIDM", exp: "6 yrs", days: "Rotational Shifts", timing: "24 / 7 Coverage", rating: 4.4, reviews: 40, available: true, tags: ["Diabetes Care", "General Duty"] },
  { name: "Dr. Priya Chaudhary", dept: "General Duty", role: "General Duty Doctor", qual: "MBBS", exp: "4 yrs", days: "Rotational Shifts", timing: "24 / 7 Coverage", rating: 4.3, reviews: 27, available: true, tags: ["General Duty"] },
  { name: "Dr. Md. Riyaz Anwar", dept: "General Duty", role: "General Duty Doctor", qual: "MBBS", exp: "5 yrs", days: "Rotational Shifts", timing: "24 / 7 Coverage", rating: 4.4, reviews: 33, available: true, tags: ["General Duty"] },
  { name: "Dr. Vivek Ramola", dept: "General Duty", role: "General Duty Doctor", qual: "MBBS", exp: "5 yrs", days: "Rotational Shifts", timing: "24 / 7 Coverage", rating: 4.3, reviews: 29, available: false, tags: ["General Duty"] },
  { name: "Dr. Malika Sajwan", dept: "General Duty", role: "General Duty Doctor", qual: "MBBS", exp: "3 yrs", days: "Rotational Shifts", timing: "24 / 7 Coverage", rating: 4.2, reviews: 21, available: true, tags: ["General Duty"] },
];

const doctors = rawDoctors.map((d, i) => ({
  ...d,
  id: i + 1,
  initials: d.name
    .replace("Dr. ", "")
    .split(" ")
    .map((w) => w[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase(),
  color: deptColors[d.dept] || "#6B3FA0",
}));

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
        : "0 2px 12px rgba(30,42,110,0.08)"}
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
            <Text fontSize="md" fontWeight="700" color="#1A2E3E" lineHeight="1.2">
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
                <Text fontSize="9px" fontWeight="700" color={doc.color} letterSpacing="0.12em" textTransform="uppercase">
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
                  <Box w="5px" h="5px" borderRadius="full" bg={doc.available ? "#10B981" : "#E4322E"} />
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
          bg="#F5F0FA"
          mb={4}
        >
          <Text fontSize="11px" color="#4A3E5E" lineHeight="1.5">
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
              bg={hovered ? `${doc.color}10` : "#F4F1FA"}
              transition="background 0.2s"
            >
              <Text fontSize="10px" fontWeight="600" color={hovered ? doc.color : "#6B5F7E"}>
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
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#B18AD1" strokeWidth="2.5" strokeLinecap="round">
              <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
            </svg>
            <Text fontSize="11px" fontWeight="600" color="#6B5F7E">{doc.exp} exp.</Text>
          </HStack>
        </Flex>

        {/* Schedule */}
        <Box
          px={3}
          py={2.5}
          borderRadius="10px"
          border="1px dashed"
          borderColor="#DCC8EA"
          bg="#FAF7FD"
          mb={5}
        >
          <HStack justify="space-between">
            <HStack gap={1.5}>
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#6B3FA0" strokeWidth="2.5" strokeLinecap="round">
                <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
              </svg>
              <Text fontSize="10px" fontWeight="600" color="#4A3E5E">{doc.days}</Text>
            </HStack>
            <HStack gap={1.5}>
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#6B3FA0" strokeWidth="2.5" strokeLinecap="round">
                <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
              </svg>
              <Text fontSize="10px" fontWeight="600" color="#4A3E5E">{doc.timing}</Text>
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
            opacity={doc.available ? 1 : 0.5}
          >
            Book Appointment
          </Button>
          <Button
            h="40px"
            w="40px"
            borderRadius="10px"
            variant="outline"
            borderColor="#DCC8EA"
            color="#6B3FA0"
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
    <Box as="section" bg="#1B1235" minH="100vh" py={{ base: 12, md: 20 }} position="relative" overflow="hidden">

      {/* Top accent rule — consistent with other dark sections */}
      <Box
        position="absolute" top="0" left="0" right="0" h="3px" zIndex={2}
        bgGradient="linear(to-r, #1E2A6E, #6B3FA0, #E4322E)"
      />

      {/* Subtle background glow */}
      <Box position="absolute" top="-100px" right="-100px" w="480px" h="480px" borderRadius="full"
        style={{ background: "radial-gradient(circle, rgba(107,63,160,0.16) 0%, transparent 70%)" }} zIndex={0} />
      <Box position="absolute" bottom="-80px" left="-80px" w="380px" h="380px" borderRadius="full"
        style={{ background: "radial-gradient(circle, rgba(30,42,110,0.14) 0%, transparent 70%)" }} zIndex={0} />

      {/* ── Header ── */}
      <Box maxW="1200px" mx="auto" px={{ base: 6, md: 12 }} mb={10} position="relative" zIndex={1}>
        <HStack gap={3} mb={4}>
          <Box w="24px" h="2px" bg="#B18AD1" borderRadius="full" />
          <Text fontSize="11px" fontWeight="700" letterSpacing="0.2em" textTransform="uppercase" color="#B18AD1">
            Our Medical Team
          </Text>
        </HStack>

        <Flex justify="space-between" align="flex-end" flexWrap="wrap" gap={6} mb={8}>
          <Box>
            <Text
              fontSize={{ base: "3xl", md: "5xl" }}
              fontWeight="800"
              color="#F3EEFA"
              lineHeight="1.05"
              letterSpacing="-0.025em"
            >
              Meet Our{" "}
              <Text as="span" color="#B18AD1">
                Specialists.
              </Text>
            </Text>
            <Text fontSize="md" color="#B8A9CC" mt={3} maxW="440px" lineHeight="1.7" textAlign="left">
              Trained at India's top institutions, our doctors bring metropolitan expertise to every consultation.
            </Text>
          </Box>

          {/* Search */}
          <Box position="relative" w={{ base: "100%", md: "320px" }} flexShrink={0}>
            <Box position="absolute" left={4} top="50%" transform="translateY(-50%)" color="#8A6BA8" zIndex={1}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
            </Box>
            <Input
              pl={10}
              h="46px"
              borderRadius="12px"
              border="1.5px solid"
              borderColor="#DCC8EA"
              bg="white"
              fontSize="sm"
              color="#2B1E42"
              placeholder="Search by name, dept, specialty…"
              _placeholder={{ color: "#A896BC" }}
              _focus={{ borderColor: "#6B3FA0", boxShadow: "0 0 0 3px #6B3FA033" }}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </Box>
        </Flex>

        {/* ── Department filter tabs ── */}
        <Box
          overflowX="auto"
          pb={2}
          css={{
            "&::-webkit-scrollbar": { height: "3px" },
            "&::-webkit-scrollbar-track": { background: "transparent" },
            "&::-webkit-scrollbar-thumb": { background: "#5C4670", borderRadius: "9999px" },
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
                  bg={active ? "#6B3FA0" : "whiteAlpha.100"}
                  color={active ? "white" : "#C9B8DC"}
                  border="1.5px solid"
                  borderColor={active ? "#6B3FA0" : "whiteAlpha.200"}
                  _hover={{
                    bg: active ? "#5a3486" : "whiteAlpha.200",
                    borderColor: active ? "#5a3486" : "#8A6BA8",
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
      <Box maxW="1200px" mx="auto" px={{ base: 6, md: 12 }} position="relative" zIndex={1}>
        {filtered.length === 0 ? (
          <Flex direction="column" align="center" justify="center" py={24} gap={4}>
            <Box color="#8A6BA8">
              <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
            </Box>
            <Text fontSize="lg" fontWeight="700" color="#D8CCE6">No doctors found</Text>
            <Text fontSize="sm" color="#B8A9CC">Try a different department or search term.</Text>
            <Button
              mt={2}
              h="40px"
              px={6}
              borderRadius="full"
              fontSize="sm"
              fontWeight="600"
              bg="#6B3FA0"
              color="white"
              _hover={{ bg: "#5a3486" }}
              onClick={() => { setActiveTab("All"); setSearch(""); }}
            >
              Clear Filters
            </Button>
          </Flex>
        ) : (
          <>
            <Flex justify="space-between" align="center" mb={6}>
              <Text fontSize="sm" color="#B8A9CC" fontWeight="500">
                Showing{" "}
                <Text as="span" color="#F3EEFA" fontWeight="700">{filtered.length}</Text>
                {" "}doctor{filtered.length !== 1 ? "s" : ""}
                {activeTab !== "All" ? ` in ${activeTab}` : ""}
              </Text>
              <HStack gap={2}>
                <Text fontSize="xs" color="#B8A9CC">Sort:</Text>
                <Button
                  h="32px"
                  px={4}
                  borderRadius="full"
                  fontSize="xs"
                  fontWeight="600"
                  variant="outline"
                  borderColor="whiteAlpha.300"
                  color="#D8CCE6"
                  _hover={{ bg: "whiteAlpha.100", borderColor: "#B18AD1" }}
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
      </Box>
    </Box>
  );
}