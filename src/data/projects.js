const projects = [
  // April 2026 – Present
  {
    title: "Veloxa – Privacy-First WiFi Intelligence App",
    category: "dev",
    featured: true,
    description: "Privacy-first network intelligence mobile app running six parallel device discovery methods entirely on-device, with a full subscription backend.",
    tech: "React Native, Expo, Fastify, PostgreSQL, Swift, Kotlin",
    date: "April 2026 – Present",
    github: null,
    live: "https://veloxa.me",
    bullets: [
      "Built at Markhor Systems as part of the mobile engineering team — a privacy-first network intelligence mobile app running six parallel device discovery methods — ARP sweep, mDNS, SSDP, NetBIOS, TCP sweep, and router DHCP scraping — enriching each discovered device with OUI vendor lookup, reverse DNS, and type classification entirely on-device.",
      "Wrote custom native modules in Swift and Kotlin for TCP ping, raw ICMP sweeps, kernel ARP table reading, and WiFi/cellular info — enabling low-level network primitives unavailable through standard cross-platform APIs.",
      "Delivered a statistically rigorous speed test engine modelled after Cloudflare's methodology with multi-stream parallel testing, percentile-based reporting, live Mbps graphing, and per-run SQLite history with CSV/JSON export.",
      "Implemented a full subscription backend with passwordless magic-link authentication, JWT refresh token rotation, server-side Apple StoreKit 2 and Google Play Billing receipt verification, and Traefik-managed infrastructure with automatic TLS.",
    ],
  },

  // April 2026 – Present
  {
    title: "Caviendoo – Agricultural Intelligence Platform",
    category: "dev",
    featured: true,
    description: "Production geospatial atlas mapping 7,075 fruit cultivars across 17 countries with D3 choropleths, PostGIS, AI-verified media pipelines, 10-language i18n, and self-hosted infrastructure.",
    tech: "Next.js, TypeScript, D3.js, PostgreSQL/PostGIS, Prisma, BullMQ, Redis, Docker, AWS S3",
    date: "April 2026 – Present",
    github: null,
    live: "https://www.caviendoo.com/",
    bullets: [
      "Built at Markhor Systems — a production multi-country agricultural intelligence atlas covering 7,075 named fruit cultivars across 17 countries and 602 administrative regions.",
      "Implemented interactive D3.js choropleth maps with switchable overlays for harvest density, aquifer water stress, and UV index, backed by PostgreSQL, PostGIS, Prisma, and country-scoped data models.",
      "Engineered AI-assisted media and data pipelines using Claude vision, OpenAI image generation, NASA POWER, SoilGrids, OpenUV, USDA, GBIF, and FAOSTAT integrations with BullMQ background workers.",
      "Provisioned and administered the self-hosted production stack on AWS EC2 with Docker, Coolify, Traefik, PostgreSQL, Redis, S3-compatible object storage, CDN delivery, and separate frontend/API/admin deployables.",
    ],
  },

  // April 2026 – Present
  {
    title: "Enhancia – AI Real Estate Media Platform",
    category: "dev",
    featured: true,
    description: "Production AI platform for real-estate teams to enhance photos, virtually stage rooms, generate floor plans, create AI videos, write listing copy, and manage credit-based billing.",
    tech: "Next.js, TypeScript, MongoDB, BullMQ, Redis, Supabase Storage, Stripe, Gemini, OpenAI, Kling, Remotion",
    date: "June 2026 – Present",
    github: null,
    live: "https://enhancia.ai/",
    bullets: [
      "Built at Markhor Systems — a credit-metered real-estate media workspace where users upload property photos, run AI enhancement/staging/video/floor-plan tools, and manage generated assets per project.",
      "Designed async generation flows that reserve credits atomically, upload sources to Supabase Storage, enqueue BullMQ jobs, process work in dedicated workers, refund failures, and expose polling-based job status to the UI.",
      "Integrated Gemini and OpenAI image editing, OpenAI copy generation, Kling image-to-video, Shotstack rendering, Remotion previews, ffmpeg processing, Mapbox geocoding, Stripe subscriptions, and GoHighLevel automation.",
      "Implemented production-grade controls across authentication, single active sessions, admin-configurable prompts/pricing, rate limiting, ownership-scoped queries, Stripe webhook replay protection, and worker-based deployment on Coolify.",
    ],
  },

  // Aug 2026 – Present (ongoing Final Year Project, expected through 2027)
  {
    title: "AEGIS: Governance-Aware Continuous Trust for Autonomous Maintenance Agents in Industrial IoT",
    category: "security",
    featured: true,
    description: "Ongoing Final Year Project (2026–2027) specializing a five-layer zero-trust platform — built during an R&D internship at Protect Lab, FAST-NUCES — for governed autonomous predictive-maintenance agents in Industrial IoT: device-bound identity, policy-as-code, continuous risk scoring, and short-lived verifiable capabilities.",
    tech: "OIDC/OAuth2, Keycloak, OPA/Rego, gRPC, Kubernetes (AKS), Windows CNG/TPM, Groth16, FastAPI, Redis, MQTT, OPC UA",
    date: "Aug 2026 – Present (FYP)",
    github: null,
    bullets: [
      "Ongoing Final Year Project, running through 2027, that specializes AEGIS — a five-layer continuous-trust architecture originally built during an Applied R&D internship at Protect Lab, FAST-NUCES — into a governed platform for autonomous predictive and diagnostic maintenance agents in Industrial IoT.",
      "Extending the platform's device-bound identity, OPA/Rego policy-as-code, and behavioral risk engine with a governance-aware agent-creation and lifecycle model for plant diagnostic, OEM diagnostic, and maintenance-coordinator agents operating over a software-defined industrial testbed (MQTT telemetry, OPC UA control).",
      "Designing a hybrid, calibrated Layer 3 risk model with uncertainty and out-of-distribution abstention, evaluated on public industrial datasets (NASA IMS, MIMII, HAI) plus AEGIS-generated cross-layer authorization traces, using temporal and agent-disjoint splits with ablation studies.",
      "Issuing short-lived, narrowly-scoped verifiable capability tokens (with Groth16 zero-knowledge proof foundations) so a compromised or misbehaving maintenance agent's authority stays bounded even after successful authentication, deployed and evaluated on Azure Kubernetes Service.",
    ],
  },

  // Mar 2026 – May 2026
  {
    title: "VeriChain AI – Zero-Trust Authentication Platform",
    category: "security",
    featured: true,
    description: "Enterprise zero-trust security architecture combining ZKP authentication, mTLS, AI anomaly detection (94.8% recall), and blockchain-backed audit integrity.",
    tech: "ZKP, mTLS, Isolation Forest, Solidity, Docker, Redis",
    date: "Mar 2026 – May 2026",
    github: "https://github.com/AbdulRaafaay/verichain-ai",
    bullets: [
      "Engineered a zero-trust security architecture combining Zero-Knowledge Proof authentication, mutual TLS (mTLS), AI-based anomaly detection, and blockchain-backed audit integrity for enterprise access control.",
      "Implemented secure authentication and authorization workflows including replay-resistant nonce validation, Redis-backed session revocation, HMAC-protected service communication, and fail-closed policy enforcement.",
      "Built an AI-driven behavioral risk engine using Isolation Forest with hybrid z-score anomaly scoring, achieving 94.8% attack-detection recall with real-time adaptive access decisions.",
      "Designed tamper-evident audit infrastructure using Merkle tree anchoring and Solidity smart contracts with multi-signature policy enforcement, immutable session logging, and real-time integrity monitoring.",
    ],
  },

  // April 2026 – May 2026
  {
    title: "QuantumShield – Post-Quantum Secure Messaging",
    category: "security",
    featured: true,
    description: "End-to-end encrypted messaging using ML-KEM-768 and ML-DSA-65 with a zero-server-trust model — cryptographically resilient against quantum adversaries.",
    tech: "Node.js, React, MongoDB, ML-KEM-768, ML-DSA-65",
    date: "April 2026 – May 2026",
    github: "https://github.com/AbdulRaafaay/Post-Quantum-Secure-Messaging-System",
    bullets: [
      "Implemented end-to-end encrypted messaging using ML-KEM-768 for key encapsulation and ML-DSA-65 for digital signatures — providing cryptographic resilience against both classical and quantum-enabled adversaries.",
      "Designed a zero-server-trust model where private keys are generated and stored exclusively in the browser, the server holds only public keys and ciphertext, and all sensitive cryptographic operations remain fully client-side.",
      "Applied transcript-bound signatures on both handshake and message payloads, with unique IV constraints on stored ciphertexts as a replay-defense mechanism and SHA-256 safety number fingerprints for out-of-band identity verification.",
      "Secured the backend with rate limiting, Helmet security headers, CORS restrictions, and ownership-enforced authorization middleware ensuring participants can only access their own conversation data.",
    ],
  },

  // April 2026
  {
    title: "Vigilance – AI-Assisted Digital Forensics Engine",
    category: "security",
    featured: true,
    description: "Forensic analysis engine ingesting disk images, extracting Windows artifacts, scoring anomalies via Isolation Forest, and enabling natural-language RAG queries against evidence.",
    tech: "Python, FAISS, Gradio, RAG, Isolation Forest",
    date: "April 2026",
    github: "https://github.com/AbdulRaafaay/Vigilance",
    bullets: [
      "Built a forensic analysis engine that ingests raw and EWF disk images, automatically extracts Windows artifacts including event logs, registry hives, USB history, browser data, and Recycle Bin entries, then scores suspicious events using Isolation Forest anomaly detection.",
      "Implemented a Retrieval-Augmented Generation pipeline enabling investigators to ask natural language questions directly against extracted forensic artifacts, with evidence-grounded responses and a multi-LLM fallback chain for uninterrupted availability.",
      "Designed a SHA-256 hash-locked case caching architecture keying all extracted artifacts per image, preventing AI reasoning from operating on mismatched evidence sources.",
      "Delivered investigator-facing features including an anomaly-tagged artifact dashboard, PDF forensic report generation with chain-of-custody metadata, and comprehensive USB, browser, and communication artifact extraction.",
    ],
  },

  // Jan 2026 – April 2026
  {
    title: "Memora – AI-Powered Educational Platform",
    category: "dev",
    featured: true,
    description: "Production-grade SaaS backend transforming audio/PDF uploads into structured educational content via OpenAI.",
    tech: "MongoDB, Node.js, Express, React.js, TypeScript, OpenAI, Stripe",
    date: "Jan 2026 – April 2026",
    github: null,
    live: "https://memora-study.com/",
    bullets: [
      "Built at Markhor Systems — architected a production-grade SaaS backend using Express.js with TypeScript, implementing modular MVC architecture with service layers to separate business logic from HTTP handling for scalability and maintainability.",
      "Built a complex AI-driven content pipeline integrating OpenAI API to transform user uploads (audio, PDFs) into structured educational content, implementing robust prompt engineering and JSON parsing with validation.",
      "Designed and implemented secure Stripe webhook integration using express.raw middleware with signature verification for tamper-proof subscription management, handling payment events and updating user access in real-time.",
      "Implemented comprehensive security architecture including JWT authentication, bcrypt password hashing, Helmet security headers, express-rate-limit for DDoS protection, and CORS configuration for cross-origin security.",
    ],
  },

  // Jan – Feb 2026
  {
    title: "Aurixon – Enterprise ESG & Carbon Management Platform",
    category: "dev",
    featured: false,
    description: "Multi-tenant SaaS platform for carbon emissions tracking, CSRD compliance reporting, and GHG Protocol calculations.",
    tech: "PostgreSQL, React.js, Node.js, Express, Stripe, pdfkit",
    date: "Jan 2026 – Feb 2026",
    github: null,
    bullets: [
      "Built at Markhor Systems — developed a multi-tenant SaaS backend with PostgreSQL and node-postgres, implementing isolated data architecture with role-based access control (RBAC) ensuring data security across multiple organizations.",
      "Built a sophisticated calculation engine for carbon emissions, implementing complex emission factor lookup, scope classification (1, 2, 3), and unit conversion logic processing activity data against GHG Protocol standards.",
      "Designed RESTful APIs with Express.js following industry best practices for CSRD compliance reporting, including automated report generation using pdfkit and exceljs with transactional data integrity.",
      "Integrated Stripe for subscription management and Nodemailer for transactional emails, implementing robust error handling and input validation across all API endpoints.",
    ],
  },

  // Nov – Dec 2025
  {
    title: "CyberAware – Cybersecurity Incident Management System",
    category: "dev",
    featured: false,
    description: "Production-ready MERN application for incident tracking with RBAC, JWT auth, Redis caching, and Docker deployment.",
    tech: "MongoDB, React.js, Node.js, Express, Redis, Docker, Swagger",
    date: "Nov 2025 – Dec 2025",
    github: "https://github.com/AbdulRaafaay/CyberAware-MERN",
    bullets: [
      "Built a production-ready MERN application for incident tracking with role-based access control, JWT authentication with refresh tokens, and ownership-based authorization.",
      "Implemented advanced filtering, search, pagination, and analytics dashboards for managing large incident datasets efficiently.",
      "Integrated Redis caching, Winston logging, and Swagger API documentation, and containerized the full stack using Docker Compose.",
      "Applied backend security best practices including Joi validation, Helmet security headers, CORS, and NoSQL injection prevention.",
    ],
  },

  // Oct – Nov 2025
  {
    title: "End-to-End SOC Automation",
    category: "security",
    featured: true,
    description: "Open-source SOAR pipeline reducing incident response from 5–10 minutes to under 10 seconds.",
    tech: "Wazuh, TheHive, Cortex, Docker, MISP, Python",
    date: "Oct 2025 – Nov 2025",
    github: "https://github.com/AbdulRaafaay/Automated-SOC-Using-Wazuh-TheHive-Cortex",
    bullets: [
      "Engineered a unified, open-source SOAR architecture (Wazuh, TheHive, Cortex, MISP) to automate the detection → alert → enrichment → case creation workflow.",
      "Reduced the incident response workflow time from an estimated 5–10 minutes (manual investigation) to under 10 seconds (automated), validating the system with a simulated SSH brute-force attack (using Hydra).",
      "Deployed Python logic with Wazuh to bridge the detection gap and automatically trigger cases in TheHive, enabling intelligence-driven operations.",
      "Implemented a powerful IOC enrichment workflow by configuring Cortex to query local MISP threat intelligence and external APIs (VirusTotal, AbuseIPDB), successfully tagging the attacker IP as 'suspicious'.",
    ],
  },

  // Oct – Nov 2025
  {
    title: "Machine Learning for Database Intrusion Detection",
    category: "security",
    featured: false,
    description: "ML intrusion detection pipeline achieving 91.90% recall using SQL fingerprinting and TSASM clustering.",
    tech: "Python, Scikit-learn, NumPy, Pandas, MySQL",
    date: "Oct 2025 – Nov 2025",
    github: "https://github.com/AbdulRaafaay/ml-database-intrusion-detection",
    bullets: [
      "Implemented a full intrusion detection pipeline using the n-quiplet SQL fingerprinting method and TSASM (Tabu Search + K-Means) clustering to discover implicit user roles from unlabeled query data.",
      "Generated and processed a 20,000-query synthetic dataset across 9 roles using Zipf and uniform distributions, converting SQL logs into 9-feature numerical vectors for unsupervised learning.",
      "Achieved a 91.90% intrusion detection rate (Recall) and 75.45% overall accuracy, while identifying critical model weaknesses such as cluster collisions causing high FP (41%) and FN (8.10%) rates.",
      "Conducted in-depth evaluation and proposed improvements including semi-supervised role anchoring and context-sequence analysis to mitigate blind spots in unsupervised clustering-based IDS models.",
    ],
  },

  // Aug 2025
  {
    title: "HoneyShield: Virtual Honeypot Lab",
    category: "security",
    featured: false,
    description: "Layered honeynet with pfSense, OpenCanary, and Snort for real-time intrusion detection and forensic analysis.",
    tech: "pfSense, Snort, OpenCanary, VirtualBox, Kali Linux",
    date: "Aug 2025",
    github: "https://github.com/AbdulRaafaay/HoneyShield-Virtual-Honeypot",
    bullets: [
      "Designed and deployed a layered honeynet with pfSense as a firewall/IDS gateway, Ubuntu Server hosting OpenCanary honeypots, and Snort for real-time intrusion detection.",
      "Simulated attacker activity from Kali Linux including Nmap reconnaissance, SSH brute-force with Hydra, and HTTP probing.",
      "Captured and correlated OpenCanary logs with Snort alerts to analyze attacker behavior and validate detection mechanisms.",
      "Ensured complete isolation of the honeynet with pfSense routing enforcement, enabling safe forensic analysis without risking production systems.",
    ],
  },

  // Aug 2025
  {
    title: "Vulnerability Assessment Lab (Kioptrix)",
    category: "security",
    featured: false,
    description: "Full penetration test on Kioptrix — exploiting Apache mod_ssl and Samba to achieve root access.",
    tech: "Kali Linux, Nmap, Nikto, Metasploit",
    date: "Aug 2025",
    github: "https://github.com/AbdulRaafaay/Kioprix-Pentesting-Report",
    bullets: [
      "Performed full penetration testing on the Kioptrix vulnerable machine, including network discovery, service enumeration, and vulnerability research.",
      "Exploited Apache mod_ssl 2.8.4 via the updated OpenFuck exploit to gain a remote shell.",
      "Leveraged Samba 2.2.1a trans2open Metasploit module for direct root access.",
      "Conducted post-exploitation by enumerating system users and confirming full administrative privileges.",
    ],
  },

  // Jul 2025
  {
    title: "M57 Data Exfiltration Investigation",
    category: "security",
    featured: false,
    description: "Full forensic investigation tracing a data breach to a spoofed email attack using FTK Imager and PST analysis.",
    tech: "FTK Imager, Outlook PST Viewer",
    date: "Jul 2025",
    github: "https://github.com/AbdulRaafaay/digital-forensics-m57-breach",
    bullets: [
      "Conducted a full forensic investigation of a data breach using FTK Imager and Outlook PST analysis, tracing a leaked spreadsheet back to a spoofed email attack.",
      "Analyzed file metadata, email headers, and disk images to reconstruct the timeline of exfiltration and identify the attacker's deception technique.",
      "Authored a 13-page forensic report with recommendations on email authentication (SPF, DKIM), 2FA enforcement, and phishing awareness training.",
    ],
  },

  // Jul 2025
  {
    title: "OWASP Juice Shop (Web App Pentest Lab)",
    category: "security",
    featured: false,
    description: "End-to-end web application security testing uncovering SQL injection, XSS, and JWT manipulation vulnerabilities.",
    tech: "Kali Linux, Nmap, Burp Suite, SQLmap, ffuf, Wireshark",
    date: "Jul 2025",
    github: "https://github.com/AbdulRaafaay/JuiceShop-Pentest",
    bullets: [
      "Conducted end-to-end security testing on OWASP Juice Shop using industry-standard tools and methodologies.",
      "Discovered critical vulnerabilities including SQL Injection, XSS, broken access control, and sensitive data exposure.",
      "Exploited authentication flaws and privilege escalation via JWT manipulation and session fixation attacks.",
      "Provided detailed security recommendations based on OWASP best practices to strengthen application security posture.",
    ],
  },

  // Jul 2025
  {
    title: "Vulnerability Assessment Lab (Metasploitable2)",
    category: "security",
    featured: false,
    description: "Comprehensive vulnerability assessment achieving root access via vsftpd exploit and SQL injection credential extraction.",
    tech: "Kali Linux, Nmap, Metasploit, Burp Suite, SQLmap",
    date: "Jul 2025",
    github: "https://github.com/AbdulRaafaay/Vulnerability-Assessment-Metasploitable2",
    bullets: [
      "Performed a comprehensive vulnerability assessment on Metasploitable2 using enumeration, web scanning, and fingerprinting tools.",
      "Gained root access by exploiting vsftpd 2.3.4 via Metasploit.",
      "Used SQLmap to extract credentials through SQL injection in DVWA.",
      "Demonstrated RCE potential by accessing Apache Tomcat Manager with weak credentials and outlining WAR shell deployment.",
    ],
  },

  // Mar – May 2025
  {
    title: "EliteBank",
    category: "dev",
    featured: false,
    description: "Full-responsive banking web application with secure authentication built in an Agile team.",
    tech: "JavaScript, React.js, Node.js, MongoDB, Express",
    date: "Mar – May 2025",
    github: "https://github.com/AbdulRaafaay/ELiteBank-Web-App",
    bullets: [
      "Built a full-responsive banking web application frontend using React with modular, reusable UI components.",
      "Implemented secure authentication with login, signup, and form validation using Express & MongoDB.",
      "Collaborated in an Agile 3-member team using Trello (tasks) and Figma (UI design) for structured sprint delivery.",
    ],
  },

  // May 2025
  {
    title: "Enterprise Network Simulation",
    category: "security",
    featured: false,
    description: "Full enterprise network simulation with EIGRP, OSPF, RIP, VLSM, DHCP, NAT, and ACLs.",
    tech: "Cisco Packet Tracer",
    date: "May 2025",
    github: "https://github.com/AbdulRaafaay/Enterprise-Network-Simulation",
    bullets: [
      "Simulated a full enterprise network with multiple subnets using EIGRP, OSPF, RIP, and route redistribution.",
      "Implemented VLSM-based IP addressing and real-world network services including DHCP, NAT, ACLs, FTP, and Email.",
      "Verified connectivity using IOS CLI tools (ping, traceroute, show ip route) with structured troubleshooting.",
    ],
  },

  // Dec 2024
  {
    title: "SkyNav AI",
    category: "dev",
    featured: false,
    description: "Flight routing system using Dijkstra's algorithm, custom MinHeap, and dynamic filtering.",
    tech: "C++",
    date: "Dec 2024",
    github: "https://github.com/AbdulRaafaay/SkyNav-AI",
    bullets: [
      "Developed a flight routing system using graphs (Adjacency List), Dijkstra's algorithm, and DFS.",
      "Implemented custom Stack and MinHeap for efficient route calculations.",
      "Enabled dynamic filtering by airline, date, and transit city with file-based flight & hotel data.",
    ],
  },

  // Dec 2023
  {
    title: "Cafe Management System",
    category: "dev",
    featured: false,
    description: "Console-based cafe system with role-specific dashboards, billing, and inventory management.",
    tech: "C++",
    date: "Dec 2023",
    github: "https://github.com/AbdulRaafaay/Cafe-Management-System",
    bullets: [
      "Developed a console-based cafe system with role-specific dashboards (Admin, Employee, Student).",
      "Implemented order handling, billing, inventory, and complaints using file I/O.",
      "Organized code with multiple files and enhanced CLI UX via color-coded output.",
    ],
  },
];

export default projects;
