const projects = [
  // Jan 2026 – Present
  {
    title: "Memora – AI-Powered Educational Platform",
    category: "dev",
    featured: true,
    description: "Production-grade SaaS backend transforming audio/PDF uploads into structured educational content via OpenAI.",
    tech: "MongoDB, Node.js, Express, React.js, TypeScript, OpenAI, Stripe",
    date: "Jan 2026 – Present",
    github: null,
    bullets: [
      "Architected a production-grade SaaS backend using Express.js with TypeScript, implementing modular MVC architecture with service layers to separate business logic from HTTP handling.",
      "Built a complex AI-driven content pipeline integrating OpenAI API to transform user uploads (audio, PDFs) into structured educational content, with robust prompt engineering and JSON parsing.",
      "Designed and implemented secure Stripe webhook integration using express.raw middleware with signature verification for tamper-proof subscription management.",
      "Implemented comprehensive security architecture including JWT authentication, bcrypt password hashing, Helmet security headers, express-rate-limit for DDoS protection, and CORS configuration.",
    ],
  },

  // Jan – Feb 2026
  {
    title: "Aurixon – Enterprise ESG & Carbon Management Platform",
    category: "dev",
    featured: true,
    description: "Multi-tenant SaaS platform for carbon emissions tracking, CSRD compliance reporting, and GHG Protocol calculations.",
    tech: "PostgreSQL, React.js, Node.js, Express, Stripe, pdfkit",
    date: "Jan 2026 – Feb 2026",
    github: null,
    bullets: [
      "Developed a multi-tenant SaaS backend with PostgreSQL and node-postgres, implementing isolated data architecture with role-based access control (RBAC) ensuring data security across multiple organizations.",
      "Built a sophisticated calculation engine for carbon emissions, implementing complex emission factor lookup, scope classification (1, 2, 3), and unit conversion logic processing activity data against GHG Protocol standards.",
      "Designed RESTful APIs with Express.js following industry best practices for CSRD compliance reporting, including automated report generation using pdfkit and exceljs with transactional data integrity.",
      "Integrated Stripe for subscription management and Nodemailer for transactional emails, implementing robust error handling and input validation across all API endpoints.",
    ],
  },

  // Nov – Dec 2025
  {
    title: "CyberAware – Cybersecurity Incident Management System",
    category: "dev",
    featured: true,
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
    featured: true,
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