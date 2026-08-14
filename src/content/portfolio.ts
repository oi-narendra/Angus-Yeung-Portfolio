/**
 * Copy from Angus Yeung’s CV and public LinkedIn
 * (angus-yeung-18479116b). Company names omitted where the CV
 * did not list them.
 */

export type ExperienceItem = {
  id: string;
  role: string;
  company: string;
  location?: string;
  dates: string;
  summary: string;
  highlights: string[];
};

export type ProjectItem = {
  id: string;
  title: string;
  context: string;
  line: string;
  outcome?: string;
  href?: string;
  tags: string[];
  drawing: "metro" | "airport";
};

export const portfolio = {
  name: "Angus",
  lastName: "Yeung",
  fullName: "Angus Yeung",
  role: "Geotechnical Data Manager",
  company: "Sixense Group",
  tagline:
    "Turn geotechnical arrays into decisions — on live Tier 1 works.",
  location: "Sydney, NSW",
  email: "angusyeungyt@gmail.com",
  phone: "0415 275 051",
  phoneHref: "tel:+61415275051",
  linkedin: "https://www.linkedin.com/in/angus-yeung-18479116b",
  nav: [
    { label: "Appointment", href: "#experience" },
    { label: "Programmes", href: "#work" },
    { label: "Practice", href: "#about" },
    { label: "Contact", href: "#contact" },
  ],
  heroCtas: [
    { label: "Programmes", href: "#work", primary: true },
    { label: "Contact", href: "#contact", primary: false },
  ],
  chain: [
    { code: "01", title: "Capture", note: "Arrays online, channels true" },
    { code: "02", title: "Calibrate", note: "Config, QC, Beyond Monitoring" },
    { code: "03", title: "Interpret", note: "Piezo, inclinometer, strain" },
    { code: "04", title: "Advise", note: "Actionable data for the works" },
  ],
  experience: [
    {
      id: "sixense",
      role: "Geotechnical Instrumentation & Monitoring Data Manager",
      company: "Sixense Group",
      location: "Sydney, NSW",
      dates: "Jul 2023 — Current",
      summary:
        "Owns I&M data across Tier 1 and Tier 2 civil programmes in NSW and QLD — configuration, calibration, and interpretation so construction teams can act on the reading, not the noise.",
      highlights: [
        "Data lead on Sydney Metro West — Western Tunnelling Package.",
        "Configures and interprets piezometers, inclinometers, extensometers, strain gauges, load cells, and automated total stations.",
        "Leads management and optimisation of instrumentation inside Beyond Monitoring.",
      ],
    },
    {
      id: "assistant-engineer",
      role: "Assistant Project Engineer",
      company: "Building systems",
      location: "Hong Kong",
      dates: "Nov 2021 — May 2023",
      summary:
        "Assistant engineer on building BMU and façade systems — drawings, tenders, and compliance before moving into geotechnical monitoring.",
      highlights: [
        "Engineering illustration and modelling of General Building Plans and restraint sockets in AutoCAD.",
        "Tender support and monitoring of project guideline compliance.",
      ],
    },
    {
      id: "airfreight",
      role: "Airfreight Export Officer",
      company: "Export operations",
      location: "Australia",
      dates: "Dec 2020 — Aug 2021",
      summary:
        "Airway Bills and shipment compliance against Australian and international regulations, with client-facing export solutions.",
      highlights: [
        "Managed Airway Bills and monitored consignments for regulatory compliance.",
        "Consulted with clients on professional export solutions.",
      ],
    },
  ] as ExperienceItem[],
  projects: [
    {
      id: "metro-west",
      title: "Sydney Metro West",
      context: "Western Tunnelling Package",
      drawing: "metro",
      line: "I&M data management on the Western Tunnelling Package — geotechnical and survey channels configured, QC’d, and held in Beyond Monitoring so ground and structural behaviour stays readable through TBM and station works.",
      outcome:
        "Reliable traces for the construction team — piezometers, inclinometers, strain, ATS — interpreted rather than merely logged.",
      tags: ["Beyond Monitoring", "Piezometers", "Inclinometers", "ATS"],
    },
    {
      id: "wsaa",
      title: "Western Sydney Airport",
      context: "Aviation · Civil precinct",
      drawing: "airport",
      line: "Geotechnical instrumentation and monitoring data on a Tier 1 aviation precinct — setup, calibration, and interpretation of in-ground and structural arrays under live civil works.",
      outcome:
        "Complex datasets translated into insights the project could use, not just store.",
      tags: ["Geotech I&M", "Calibration", "Data QC"],
    },
  ] as ProjectItem[],
  skills: [
    "Beyond Monitoring",
    "Tunnel Insight",
    "Power BI",
    "ArcGIS",
    "Python",
    "MATLAB",
    "AutoCAD / Revit / Civil 3D",
    "SolidWorks",
  ],
  languages: ["English", "Cantonese", "Mandarin"],
  certifications: [
    "Autodesk AutoCAD, Revit, Civil 3D",
    "Construction White Card",
    "First Aid",
    "Driver’s licence",
  ],
  about: {
    headline: "Data that construction can trust.",
    body: "Geotechnical Data Manager at Sixense Group, Sydney. I set up, calibrate, and interpret piezometers, inclinometers, extensometers, strain gauges, load cells, and automated total stations — then turn those traces into advice on Tier 1 works including Sydney Metro West and Western Sydney Airport. B.Eng Aeronautical, University of Sydney.",
    meta: [
      "Appointment · Geotechnical Data Manager",
      "Firm · Sixense Group",
      "Base · Stanhope Gardens, NSW",
      "Education · B.Eng Aeronautical, University of Sydney",
    ],
  },
  contact: {
    headline: "Let’s read the next array.",
    supporting: "I&M data · Sydney.",
    cta: "Email Angus",
  },
};

export type Portfolio = typeof portfolio;
