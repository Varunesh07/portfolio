import { github } from "./profile";
export interface Project {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  detail?: string;
  year?: number;
  dateRange?: string;
  technologies: string[];
  repositoryLinks: Record<string, string>;
  liveUrl?: string;
  product?: {
    category: string;
    frames?: boolean;
    release?: string;
  };
  windowsExe?: string;
  androidApk?: string;
  archiveOnly?: boolean;
  image?: string;
  imageSize?: [number, number];
  imageAlt?: string;
  preserveScreenshot?: boolean;
  featured?: boolean;
  collaborative?: boolean;
  contribution?: string;
  displayOrder: number;
}
const repo = (slug: string) => ({ GitHub: github + "/" + slug });
export const projects: Project[] = [
  {
    title: "ForensIQ India",
    id: "forensiq",
    displayOrder: 0,
    featured: true,
    year: 2026,
    dateRange: "December 2026",
    subtitle: "Explainable Financial Anomaly Screening",
    description:
      "Ranks unusual financial patterns across 335 listed Indian companies using statistical screening of 26 features derived from over 1.2 million financial values.",
    detail:
      "Analysts can trace findings to source data and use Isolation Forest and Ridge regression for additional context.",
    technologies: ["Python", "scikit-learn", "FastAPI", "SQLite", "React"],
    repositoryLinks: repo("ForensIQ"),
    image: "/images/projects/forensiq.webp",
    imageSize: [1024, 640],
    preserveScreenshot: true,
    imageAlt:
      "ForensIQ India statistical analysis with Isolation Forest diagnostics and a comparison of actual and estimated operating cash yield",
  },
  {
    title: "KidSure",
    id: "kidsure",
    displayOrder: 1,
    featured: true,
    year: 2026,
    dateRange: "February–March 2026",
    subtitle: "Geospatial Pediatric Healthcare Discovery Platform",
    description:
      "Helps families find nearby pediatric specialists and hospitals using AI-assisted symptom interpretation and geospatial search.",
    detail:
      "The interactive map uses MongoDB 2dsphere indexes and district polygons, with role-based access, Google OAuth2 and refreshable JWTs.",
    technologies: ["React", "Node.js", "Express", "MongoDB", "Groq", "Leaflet"],
    repositoryLinks: {
      Frontend: github + "/kidsurefrontend",
      Backend: github + "/KidSure-Backend",
    },
    liveUrl: "https://kidsurefrontend.vercel.app",
    image: "/images/projects/kidsure.webp",
    imageAlt: "KidSure discovery screen listing nearby hospitals",
  },
  {
    title: "MaathirAI",
    id: "maathirai",
    displayOrder: 2,
    featured: true,
    year: 2026,
    subtitle: "Agentic Prescription and Medical Document Assistant",
    description:
      "Reads prescriptions with OCR and retrieves medical context through ChromaDB vector search to flag potential drug interactions.",
    detail:
      "LangChain tools map around 20,000 Indian brand names to generic ingredients. This informational prototype cannot replace professional medical advice.",
    technologies: [
      "Python",
      "FastAPI",
      "LangChain",
      "ChromaDB",
      "React",
      "Groq",
    ],
    repositoryLinks: repo("MaathirAI"),
    image: "/images/projects/maathiraiclear.png",
    imageSize: [1911, 977],
    imageAlt: "MaathirAI conversation and medication reference panel",
  },
  {
    title: "SurgeMap",
    id: "surgemap",
    displayOrder: 3,
    featured: true,
    year: 2026,
    collaborative: true,
    subtitle: "Spatio-Temporal Taxi Demand Forecasting",
    description:
      "Forecasts taxi demand across New York City using Graph WaveNet to model connections between zones and changes in demand over time.",
    detail:
      "An interactive dashboard maps predictions across multiple forecast horizons and supports model evaluation.",
    technologies: ["Python", "PyTorch", "Graph WaveNet", "NumPy", "Streamlit"],
    repositoryLinks: repo("SurgeMap"),
    image: "/images/projects/surgemap.webp",
    imageAlt:
      "SurgeMap demand forecast map with highlighted New York taxi zones",
  },
  {
    title: "PDFKaruvi",
    id: "pdfkaruvi",
    displayOrder: 4,
    year: 2026,
    product: {
      category: "Windows · Android · Productivity",
      release: github + "/PDFKaruvi/releases/latest",
    },
    description:
      "Eight offline PDF tools in one Flutter app. Merge, split, extract, remove, reorder or rotate pages, and convert between PDFs and images. Files stay on your device.",
    technologies: ["Flutter", "Dart", "PDFium", "Riverpod"],
    repositoryLinks: repo("PDFKaruvi"),
    image: "/images/products/pdfkaruvi.webp",
    imageAlt: "PDFKaruvi on Windows showing all eight document tools",
  },
  {
    title: "Indiadle",
    id: "indiadle",
    displayOrder: 5,
    year: 2026,
    product: { category: "Web · Geography Game", frames: true },
    description:
      "Guess an Indian state, district or city from colour clues on an interactive map. Try the daily challenges or practise with unlimited rounds.",
    technologies: ["React", "Vite", "Tailwind CSS", "D3.js", "TopoJSON"],
    repositoryLinks: repo("Indiadle"),
    liveUrl: "https://indiadle.vercel.app/",
    image: "/images/products/indiadle.webp",
    imageAlt: "Indiadle Statele round with guesses shaded by proximity on the India map",
  },
  {
    title: "Pootu",
    id: "pootu",
    displayOrder: 6,
    product: {
      category: "Privacy · Security Utility",
      release: github + "/Pootu/releases/latest",
    },
    image: "/images/products/pootu.webp",
    imageAlt: "Pootu demo vault on Windows with a masked password",
    year: 2026,
    dateRange: "December 2026",
    description:
      "Keep passwords, API keys and .env files in a local encrypted vault. Move encrypted backups between Windows and Android, and unlock with a fingerprint on Android.",
    technologies: [
      "React",
      "JavaScript",
      "Electron",
      "Capacitor",
      "Argon2id",
      "Android Keystore",
    ],
    repositoryLinks: repo("Pootu"),
    windowsExe:
      github + "/Pootu/releases/download/v2.0.0/Pootu-1.0.0-Portable.exe",
    androidApk: github + "/Pootu/releases/download/v2.0.0/Pootu-2.0.0.apk",
  },
  {
    title: "VaravuSelavu",
    androidApk:
      github + "/VaravuSelavu/releases/download/v1.1.0/Varavuselavu-v1.1.0.apk",
    id: "finance",
    displayOrder: 7,
    product: { category: "Android · Personal Finance", frames: true },
    image: "/images/products/varavuselavu.webp",
    imageAlt: "VaravuSelavu’s panda companion thinking, waving and celebrating",
    year: 2026,
    description:
      "Track income and expenses offline, explore spending patterns with interactive charts, and watch a panda companion react as your balance changes.",
    technologies: [
      "React Native",
      "Expo",
      "TypeScript",
      "SQLite",
      "Zustand",
      "Groq",
    ],
    repositoryLinks: repo("VaravuSelavu"),
  },
  {
    title: "GridSense",
    id: "grid",
    displayOrder: 8,
    year: 2026,
    collaborative: true,
    description:
      "Streams smart meter readings through Kafka and PySpark, stores live metrics in HBase and queries Parquet files with DuckDB for energy analytics.",
    technologies: ["Kafka", "PySpark", "HBase", "DuckDB", "Streamlit"],
    repositoryLinks: repo("GridSense"),
  },
  {
    title: "LeaveFlow",
    id: "leave",
    displayOrder: 9,
    year: 2026,
    description:
      "Leave management backend with manager and HR approvals, balance tracking, decision history and emergency document uploads.",
    technologies: [
      "NestJS",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Docker",
      "JWT",
    ],
    repositoryLinks: repo("LeaveFlow"),
  },
  {
    title: "ESP32 Distance & Direction Estimation",
    id: "esp",
    displayOrder: 10,
    year: 2025,
    collaborative: true,
    description:
      "Filters noisy Wi-Fi and BLE signal measurements to estimate device distance and display results on a local web dashboard.",
    technologies: [
      "Embedded C",
      "ESP32",
      "ESP-IDF",
      "Wi-Fi",
      "BLE",
      "Kalman Filter",
    ],
    repositoryLinks: repo(
      "Distance-and-Direction-estimation-system-using-esp32-and-ESP-IDF",
    ),
  },
  {
    title: "Choose Better",
    id: "choose",
    displayOrder: 11,
    year: 2025,
    collaborative: true,
    description:
      "Combines multi-site product scraping with heap sort, greedy selection and 0/1 knapsack to compare products within a budget.",
    technologies: ["Python", "Selenium", "BeautifulSoup", "Algorithms"],
    repositoryLinks: repo("Choose-Better"),
  },
  {
    title: "All Star Team",
    archiveOnly: true,
    id: "ipl",
    displayOrder: 12,
    year: 2025,
    description:
      "Migrated an IPL statistics dashboard from vanilla JavaScript to React. An Express and MySQL API supplies match logs, leaderboards, player records and All-Star XI selections.",
    technologies: ["React", "Vite", "Node.js", "Express", "MySQL"],
    repositoryLinks: repo("ALL_STAR_TEAM-MIGRATED-TO-REACT-"),
  },
].sort((a, b) => a.displayOrder - b.displayOrder) as Project[];
