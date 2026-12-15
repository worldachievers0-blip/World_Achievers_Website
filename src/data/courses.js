// Edit this file to change courses. Pages, cards and home tiles are generated from it.
// group: 'technical' | 'nontechnical' | 'medical'     level: 'UG' | 'PG'
// duration, short, after and options are all optional.
const note =
  "Options differ by college. We shortlist the ones that fit your marks, budget and city.";
const mk = (slug, name, level, group, o = {}) => ({
  slug,
  name,
  level,
  group,
  short: o.short || name,
  duration: o.duration || "",
  after: o.after || (level === "UG" ? "After 12th" : "After graduation"),
  blurb: o.blurb || "",
  options: o.options || [],
  note,
});

export const courses = [
  // ---------- Technical (after 12th) ----------
  mk("btech", "B.Tech / B.E.", "UG", "technical", {
    short: "B.Tech",
    duration: "4 years",
    blurb:
      "Undergraduate engineering degree after 12th. Dual degree programmes (B.Tech + M.Tech) are also available.",
    options: [
      "Computer Science",
      "Mechanical",
      "Civil",
      "Electrical",
      "Electronics",
      "AI & Data Science",
      "Dual degree (B.Tech + M.Tech)",
    ],
  }),
  mk("barch-bplan", "B.Arch / B.Plan", "UG", "technical", {
    short: "B.Arch / B.Plan",
    duration: "4 to 5 years",
    blurb:
      "Degrees in architecture and in planning. The Bachelor of Planning (B.Plan) takes 4 years.",
    options: ["B.Arch (Architecture)", "B.Plan (Bachelor of Planning)"],
  }),
  mk("bs-integrated-msc", "B.S / Integrated M.Sc", "UG", "technical", {
    short: "B.S / Int. M.Sc",
    blurb:
      "Science degrees in technology and applied sciences, including integrated M.Sc programmes.",
    options: [
      "B.S",
      "Integrated M.Sc (Tech)",
      "Integrated M.Sc (Applied Sciences)",
    ],
  }),
  mk("bca", "BCA / B.Sc Computer Science", "UG", "technical", {
    short: "BCA / B.Sc CS",
    duration: "3 to 4 years",
    blurb:
      "Undergraduate degrees in computer applications and computer science, with integrated 5-year options.",
    options: [
      "BCA",
      "B.Sc in Computer Science",
      "Integrated BCA + MCA (5 years)",
      "Integrated B.Sc + M.Sc in IT / CS (5 years)",
    ],
  }),
  mk("bdes", "B.Des (Design)", "UG", "technical", {
    short: "B.Des",
    duration: "4 years",
    blurb: "Four-year undergraduate degree in design.",
  }),
  mk("agriculture", "Agriculture & Allied", "UG", "technical", {
    short: "B.Sc / B.Tech Agri",
    duration: "3 to 4 years",
    blurb:
      "Degrees in agriculture, fisheries, dairy, food technology and rural business.",
    options: [
      "B.Sc (Hons.) Agriculture",
      "B.Sc (Hons.) Horticulture",
      "B.Sc (Hons.) Forestry",
      "B.F.Sc (Fisheries)",
      "B.Tech in Agricultural Engineering",
      "B.Tech / B.Sc in Dairy or Food Technology",
      "BBA in Rural Management / Agribusiness",
    ],
  }),
  mk("forensic-cyber", "Forensic Science & Cyber Security", "UG", "technical", {
    short: "Forensic / Cyber",
    blurb:
      "Degrees in forensic science, and in cyber security with digital forensics.",
    options: [
      "B.Sc / B.Sc (Hons.) in Forensic Science",
      "B.Sc / BCA in Cyber Security & Digital Forensics",
    ],
  }),
  mk("polytechnic", "Polytechnic Diploma in Engineering", "UG", "technical", {
    short: "Polytechnic",
    blurb: "Diploma programmes in engineering.",
  }),
  mk("bvoc", "B.Voc (Bachelor of Vocation)", "UG", "technical", {
    short: "B.Voc",
    duration: "3 years",
    blurb: "Skill-based vocational degree.",
  }),
  mk("marine", "Marine Engineering & Nautical Science", "UG", "technical", {
    short: "Marine / Nautical",
    duration: "3 to 4 years",
    blurb: "Degrees for careers at sea and in the shipping industry.",
  }),
  mk("mtech", "M.Tech", "PG", "technical", {
    duration: "2 years",
    blurb:
      "Postgraduate engineering degree for graduates who want to specialise.",
    options: [
      "Computer Science",
      "Structural",
      "VLSI",
      "Thermal",
      "Data Science",
    ],
  }),
  mk("mca", "MCA", "PG", "technical", {
    duration: "2 years",
    blurb: "Postgraduate degree in computer applications for graduates.",
    options: [
      "Software engineering",
      "Data science",
      "Cloud",
      "Cyber security",
    ],
  }),

  // ---------- Non-technical ----------
  mk("bba-bms", "BBA / BMS", "UG", "nontechnical", {
    duration: "3 to 4 years",
    blurb: "Undergraduate management degrees and a base for an MBA.",
    options: ["BBA", "BMS"],
  }),
  mk("ipm", "IPM (BBA + MBA)", "UG", "nontechnical", {
    short: "IPM",
    duration: "5 years",
    blurb: "Integrated management programme that combines a BBA and an MBA.",
  }),
  mk("bcom", "B.Com / B.Com (Hons.)", "UG", "nontechnical", {
    short: "B.Com",
    duration: "3 to 4 years",
    blurb:
      "Undergraduate commerce degrees covering accounting, finance and business.",
    options: ["B.Com", "B.Com (Hons.)"],
  }),
  mk("economics", "B.A. / B.Sc (Hons.) Economics", "UG", "nontechnical", {
    short: "Economics",
    duration: "3 to 4 years",
    blurb: "Undergraduate degrees in economics.",
  }),
  mk("law", "B.A. LLB / BBA LLB / B.Com LLB", "UG", "nontechnical", {
    short: "Integrated LLB",
    duration: "5 years",
    blurb: "Integrated law degrees after 12th.",
    options: [
      "B.A. LLB (Hons.)",
      "BBA LLB (Hons.)",
      "B.Com LLB",
      "Integrated law with Tech / Science",
    ],
  }),
  mk("bsw", "BSW (Bachelor of Social Work)", "UG", "nontechnical", {
    short: "BSW",
    duration: "3 to 4 years",
    blurb: "Undergraduate degree in social work.",
  }),
  mk("bjmc", "BJMC / BA (JMC)", "UG", "nontechnical", {
    short: "BJMC",
    duration: "3 to 4 years",
    blurb: "Undergraduate degrees in journalism and mass communication.",
  }),
  mk("hotel", "BHM / Hotel Management", "UG", "nontechnical", {
    short: "BHM",
    duration: "3 to 4 years",
    blurb: "Degrees in hotel management and hospitality.",
    options: ["BHM", "B.Sc Hospitality & Hotel Administration"],
  }),
  mk("itep", "ITEP (Integrated Teacher Education)", "UG", "nontechnical", {
    short: "ITEP",
    duration: "4 years",
    blurb: "Four-year integrated teaching degree.",
    options: ["B.A. B.Ed", "B.Sc. B.Ed", "B.Com. B.Ed"],
  }),
  mk("ca-cs-cma", "CA / CS / CMA", "UG", "nontechnical", {
    blurb:
      "Professional courses in accounting, company secretaryship and cost accounting.",
    options: [
      "CA (Chartered Accountancy)",
      "CS (Company Secretary)",
      "CMA (Cost & Management Accountancy)",
    ],
  }),
  mk(
    "fashion-design",
    "B.Des in Fashion / Textile / Knitwear / Leather Design",
    "UG",
    "nontechnical",
    {
      short: "B.Des Fashion",
      duration: "4 years",
      blurb: "Four-year design degrees in fashion and textiles.",
      options: [
        "Fashion design",
        "Textile design",
        "Knitwear design",
        "Leather design",
      ],
    },
  ),
  mk("fashion-tech", "B.F.Tech (Fashion Technology)", "UG", "nontechnical", {
    short: "B.F.Tech",
    blurb: "Undergraduate degree in fashion technology.",
  }),
  mk(
    "interior",
    "B.Sc / B.Des in Interior Design & Spatial Planning",
    "UG",
    "nontechnical",
    {
      short: "Interior Design",
      duration: "3 to 4 years",
      blurb: "Degrees in interior design and spatial planning.",
    },
  ),
  mk("bped", "B.P.Ed (Physical Education)", "UG", "nontechnical", {
    short: "B.P.Ed",
    blurb: "Undergraduate degree in physical education.",
  }),
  mk("mba", "MBA", "PG", "nontechnical", {
    duration: "2 years",
    blurb:
      "Postgraduate management degree for graduates and working professionals.",
    options: [
      "Marketing",
      "Finance",
      "HR",
      "Operations",
      "Business analytics",
      "International business",
    ],
  }),
  mk("mcom", "M.Com", "PG", "nontechnical", {
    duration: "2 years",
    blurb: "Postgraduate commerce degree for graduates.",
    options: ["Accounting", "Finance", "Taxation"],
  }),
  mk("llm", "LLM", "PG", "nontechnical", {
    duration: "1 to 2 years",
    blurb: "Postgraduate law degree for law graduates.",
    options: ["Corporate law", "Criminal law", "Constitutional law"],
  }),
  mk("mjmc", "MJMC", "PG", "nontechnical", {
    duration: "2 years",
    blurb: "Postgraduate degree in journalism and mass communication.",
  }),

  // ---------- Medical ----------
  mk("mbbs", "MBBS", "UG", "medical", {
    duration: "5.5 years",
    blurb: "Bachelor of Medicine and Bachelor of Surgery.",
  }),
  mk("bds", "BDS", "UG", "medical", { blurb: "Bachelor of Dental Surgery." }),
  mk("ayush", "AYUSH Degrees", "UG", "medical", {
    short: "BAMS / BHMS",
    blurb: "Degrees in Ayurveda, Homeopathy, Unani and Siddha medicine.",
    options: ["BAMS", "BHMS", "BUMS", "BSMS"],
  }),
  mk("bvsc", "BVSc & AH", "UG", "medical", {
    duration: "5.5 years",
    blurb: "Bachelor of Veterinary Science and Animal Husbandry.",
  }),
  mk("nursing", "B.Sc Nursing", "UG", "medical", {
    duration: "4 years",
    blurb: "Bachelor of Nursing.",
  }),
  mk("pharmacy", "B.Pharm / D.Pharm", "UG", "medical", {
    duration: "2 to 4 years",
    blurb: "Pharmacy degree (B.Pharm, 4 years) and diploma (D.Pharm, 2 years).",
    options: ["B.Pharm (4 years)", "D.Pharm (2 years)"],
  }),
  mk("physio", "BPT / BOT", "UG", "medical", {
    duration: "4 to 4.5 years",
    blurb: "Bachelor of Physiotherapy and Bachelor of Occupational Therapy.",
  }),
  mk("paramedical", "Paramedical & Allied Science", "UG", "medical", {
    short: "Paramedical",
    blurb:
      "Degrees in medical laboratory, imaging, therapy and allied health technology.",
    options: [
      "MLT",
      "B.Sc Radiology & Imaging Technology",
      "B.Sc O.T. / Anaesthesia Technology",
      "B.Sc Dialysis Technology",
      "B.Sc Optometry",
      "BASLP",
    ],
  }),
  mk("life-sciences", "Health & Life Sciences", "UG", "medical", {
    short: "Life Sciences",
    blurb: "Science degrees linked to health, nutrition and biology.",
    options: [
      "B.Sc Biotechnology",
      "B.Sc Microbiology",
      "B.Sc Biomedical Science",
      "B.Sc Nutrition & Dietetics",
      "BPH",
    ],
  }),
  mk("md-ms-dnb", "MD / MS / DNB", "PG", "medical", {
    after: "After MBBS",
    blurb: "Postgraduate medical degrees after MBBS.",
    options: ["MD", "MS", "DNB"],
  }),
  mk("pg-diplomas", "PG Diplomas, MPH & MHA", "PG", "medical", {
    short: "PG Diplomas",
    after: "After MBBS",
    blurb:
      "Postgraduate diplomas and public health and hospital management degrees after MBBS.",
    options: [
      "NBEMS Diploma (2 years)",
      "Public Health & Hospital Management",
      "MPH",
      "MHA",
    ],
  }),
  mk("msc-phd", "M.Sc / Ph.D. (Medical)", "PG", "medical", {
    short: "M.Sc / Ph.D.",
    after: "After MBBS",
    blurb: "Research and science degrees after MBBS.",
  }),
  mk("super-specialty", "DM / M.Ch / DrNB", "PG", "medical", {
    duration: "3 years",
    after: "After medical PG",
    blurb: "Super specialty degrees taken after a medical postgraduate degree.",
    options: ["DM", "M.Ch", "DrNB"],
  }),
];

export const bySlug = (s) => courses.find((c) => c.slug === s);
export const groupLabel = {
  technical: "Technical",
  nontechnical: "Non-technical",
  medical: "Medical",
};

// Home page tiles: one per stream, with the UG and PG course each opens (pg: null = no PG tile).
export const tiles = [
  { name: "Engineering", color: "#E0E7FF", ug: "btech", pg: "mtech" },
  { name: "Medical", color: "#FEE2E2", ug: "mbbs", pg: "md-ms-dnb" },
  { name: "Management", color: "#DCFCE7", ug: "bba-bms", pg: "mba" },
  { name: "Commerce", color: "#FEF3C7", ug: "bcom", pg: "mcom" },
  { name: "Computer Apps", color: "#FCE7F3", ug: "bca", pg: "mca" },
  { name: "Arts & Law", color: "#FFEDD5", ug: "law", pg: "llm" },
  { name: "Media & Design", color: "#CFFAFE", ug: "bjmc", pg: "mjmc" },
  { name: "Hospitality", color: "#F3E8FF", ug: "hotel", pg: null },
];
