const projects = [
  // April 2026 – Present
  {
    title: "Veloxa – WiFi Intelligence App",
    category: "dev",
    featured: true,
    description: "Network intelligence mobile app that discovers and identifies the devices on a WiFi network, tests connection quality and watches for new devices, with a full subscription backend.",
    tech: "React Native, Expo, Fastify, PostgreSQL, Swift, Kotlin",
    date: "April 2026 – Present",
    github: null,
    live: "https://veloxa.me",
    bullets: [
      "Built at Markhor Systems: a network intelligence app that discovers the devices on a WiFi network by combining ICMP and TCP sweeps, SSDP, NetBIOS, mDNS on iOS and router data, then identifies each one by vendor, name and type.",
      "Wrote custom native modules in Swift and Kotlin for network probing, WiFi and cellular information and high-throughput transfers that standard cross-platform APIs do not expose.",
      "Developed a speed test engine with multi-stream downloads and uploads, sliding-window measurement, latency-under-load checks, live graphing and local SQLite history, plus a background watchdog that alerts on new or untrusted devices.",
      "Implemented the subscription backend with email one-time codes, Google and Apple sign-in, JWT refresh token rotation, server-side Apple StoreKit 2 and Google Play purchase verification, and idempotent store webhook processing.",
    ],
  },

  // April 2026 – Present
  {
    title: "Caviendoo – Agricultural Intelligence Platform",
    category: "dev",
    featured: true,
    description: "Multi-country atlas of fruit cultivars with interactive D3 maps, AI-checked media pipelines, community contributions, a farm marketplace and a multilingual interface.",
    tech: "Next.js, TypeScript, Express, D3.js, PostgreSQL, Prisma, BullMQ, Redis, Claude, Docker, AWS S3",
    date: "April 2026 – Present",
    github: null,
    live: "https://www.caviendoo.com/",
    bullets: [
      "Built at Markhor Systems: a multi-country atlas mapping named fruit cultivars to countries and their administrative regions, which has grown into a moderated contribution platform and farm marketplace.",
      "Implemented interactive D3.js choropleth maps with switchable overlays for harvest density, aquifer water stress and UV index, backed by PostgreSQL, Prisma and country-scoped data models.",
      "Engineered AI pipelines that find, check and rank cultivar photos with Claude vision and screen community contributions before human review, alongside NASA POWER, SoilGrids, OpenUV, USDA and GBIF integrations.",
      "Secured accounts and content with revocable server-side sessions, CSRF protection, role-based access, TOTP two-factor login, SSRF-hardened link fetching and sanitised image uploads.",
      "Provisioned and administered the self-hosted production stack on AWS EC2 with Docker, Coolify, Traefik, PostgreSQL, Redis and S3-compatible object storage.",
    ],
  },

  // April 2026 – Present
  {
    title: "Enhancia – AI Real Estate Media Platform",
    category: "dev",
    featured: true,
    description: "AI platform for real-estate teams to enhance listing photos, virtually stage rooms, create marketing media and write listing copy with credit-based billing.",
    tech: "Next.js, TypeScript, MongoDB, BullMQ, Redis, Supabase Storage, Stripe, Gemini, OpenAI, Kling, ffmpeg",
    date: "June 2026 – Present",
    github: null,
    live: "https://enhancia.ai/",
    bullets: [
      "Built at Markhor Systems: a credit-metered real-estate media workspace where users upload property photos, run AI editing and staging tools, and manage the generated assets.",
      "Developed the Property Marketing Agent, a paid order flow that analyses each listing photo, decides which edits it needs, runs them through a background queue and passes the results to admin review before delivery.",
      "Built an image-to-video pipeline with Kling and ffmpeg, scene-aware prompts and tool suggestions using Gemini vision, and configurable virtual staging with Gemini and OpenAI image models.",
      "Implemented atomic credit deduction, server-side Stripe payment confirmation, webhook replay protection, Redis rate limiting, ownership checks and SSRF protection across the paid AI routes.",
    ],
  },

  // Sep 2026 – Present
  {
    title: "JoinExcursions – Tour Booking and Operations Platform",
    category: "dev",
    featured: true,
    description: "Tour booking website with a custom back office that manages bookings, pickups, pricing, vendors and settlements for an excursions business.",
    tech: "Laravel, PHP, WordPress, MySQL, Alpine.js, Tailwind CSS, Docker, Caddy",
    date: "Sep 2026 – Present",
    github: null,
    live: "https://joinexcursions.com/",
    bullets: [
      "Built at Markhor Systems: a WordPress booking website connected to a Laravel back office where the team runs bookings, pickups, vendors, pricing and accounts from one place.",
      "Developed reliable booking sync between the website and the back office, with automatic retries, scheduled reconciliation and idempotent event processing so repeated deliveries do not create duplicate events.",
      "Implemented pickup times by area and session, versioned vendor costs, a signed checkout currency rate, a payment ledger and vendor settlements.",
      "Hardened and shipped the platform with TOTP two-factor login, role-based access, encrypted backups, spreadsheet-injection protection and a CI/CD pipeline with health-checked Docker deployments.",
    ],
  },

  // Aug 2026 – Present (ongoing Final Year Project, through June 2027)
  {
    title: "AEGIS: Agent Evidence Gate for In-home Safety",
    category: "security",
    featured: true,
    description: "Ongoing Final Year Project (2026–2027): a security gateway between AI assistants and a whole smart home that bounds what any assistant can do without the owner, using single-use signed permissions and an owner-signed budget in physical units.",
    tech: "Python, Home Assistant, Ed25519/COSE, RFC 9421, SQLite, OPA/Rego, WebCrypto, Docker",
    date: "Aug 2026 – Present (FYP)",
    github: null,
    bullets: [
      "Final Year Project, built with my team of three, that grew out of the AEGIS prototype from my Protect Lab internship. A code-based audit of that prototype against our draft paper showed which claims did not hold, so we withdrew them and redesigned the system.",
      "The gateway sits between language-model assistants and a smart home running Home Assistant. It does not try to detect a hijacked assistant: the assistant never holds a hub credential, learned or statistical checks may only deny, ask or tighten, and every permitted action receives a single-use permission for one device and one value.",
      "The owner signs a budget in physical units (degree-hours, kilowatt-hours, litres) that refills only with time, so the consequence any assistant can cause without the owner in a given window is bounded.",
      "Engineered a keyless network-facing process separated from a key-holding core, the restrict-only decision pipeline, RFC 9421 request signing, single-use Ed25519 permissions, a crash-safe SQLite journal reconciled against the hub's own event log, a rollback guard, and owner approval cards signed on the owner's phone. The security evaluation is under way.",
    ],
  },

  // Mar 2026 – May 2026
  {
    title: "VeriChain AI – Zero-Trust Authentication Platform",
    category: "security",
    featured: true,
    description: "Enterprise zero-trust security architecture combining ZKP authentication, mTLS, AI anomaly detection, and blockchain-backed audit integrity.",
    tech: "ZKP, mTLS, Isolation Forest, Solidity, Docker, Redis",
    date: "Mar 2026 – May 2026",
    github: "https://github.com/AbdulRaafaay/verichain-ai",
    bullets: [
      "Engineered a zero-trust security architecture combining Zero-Knowledge Proof authentication, mutual TLS (mTLS), AI-based anomaly detection, and blockchain-backed audit integrity for enterprise access control.",
      "Implemented secure authentication and authorization workflows including replay-resistant nonce validation, Redis-backed session revocation, HMAC-protected service communication, and fail-closed policy enforcement.",
      "Built an AI-driven behavioral risk engine using Isolation Forest with hybrid z-score anomaly scoring driving real-time adaptive access decisions.",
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
    description: "Arabic and English study platform that turns lectures and documents into transcripts, flashcards, tests, summaries and mind maps.",
    tech: "MongoDB, Node.js, Express, React.js, TypeScript, Gemini, OpenAI, Moyasar",
    date: "Jan 2026 – April 2026",
    github: null,
    live: "https://memora-study.com/",
    bullets: [
      "Built at Markhor Systems: an Arabic and English study platform with an Express and TypeScript backend and a React frontend that turns lectures and documents into structured study material.",
      "Developed a transcription pipeline for long lectures using Gemini, with resumable uploads, parallel processing of audio segments and detection and retry of faulty output.",
      "Built content generation with OpenAI for flashcards, tests, summaries and mind maps from transcripts and PDFs, plus a spaced-repetition study engine.",
      "Implemented Moyasar subscriptions with payment status re-checked against the provider, recovery of paid but inactive checkouts and usage quotas, alongside JWT authentication, bcrypt, input validation, Helmet and rate limiting.",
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
    description: "Open-source SOAR pipeline automating detection, alerting, enrichment and case creation.",
    tech: "Wazuh, TheHive, Cortex, Docker, MISP, Python",
    date: "Oct 2025 – Nov 2025",
    github: "https://github.com/AbdulRaafaay/Automated-SOC-Using-Wazuh-TheHive-Cortex",
    bullets: [
      "Engineered a unified, open-source SOAR architecture (Wazuh, TheHive, Cortex, MISP) to automate the detection → alert → enrichment → case creation workflow.",
      "Automated the manual investigation steps of incident response end to end, validating the pipeline with a simulated SSH brute-force attack (using Hydra).",
      "Deployed Python logic with Wazuh to bridge the detection gap and automatically trigger cases in TheHive, enabling intelligence-driven operations.",
      "Implemented a powerful IOC enrichment workflow by configuring Cortex to query local MISP threat intelligence and external APIs (VirusTotal, AbuseIPDB), successfully tagging the attacker IP as 'suspicious'.",
    ],
  },

  // Oct – Nov 2025
  {
    title: "Machine Learning for Database Intrusion Detection",
    category: "security",
    featured: false,
    description: "Re-implementation of a peer-reviewed ML intrusion detection method using SQL fingerprinting and TSASM clustering.",
    tech: "Python, Scikit-learn, NumPy, Pandas, MySQL",
    date: "Oct 2025 – Nov 2025",
    github: "https://github.com/AbdulRaafaay/ml-database-intrusion-detection",
    bullets: [
      "Implemented a full intrusion detection pipeline using the n-quiplet SQL fingerprinting method and TSASM (Tabu Search + K-Means) clustering to discover implicit user roles from unlabeled query data.",
      "Generated and processed a 20,000-query synthetic dataset across 9 roles using Zipf and uniform distributions, converting SQL logs into 9-feature numerical vectors for unsupervised learning.",
      "Evaluated detection quality and identified the method's critical weaknesses, such as cluster collisions that drive up false positives and false negatives.",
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
