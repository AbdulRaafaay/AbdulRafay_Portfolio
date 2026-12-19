const experience = [
  {
    title: "Junior Full Stack Developer",
    company: "Markhor Systems",
    location: "Islamabad, Pakistan",
    dates: "Jan 2026 – Present",
    bullets: [
      "Contributed to production-grade SaaS platforms, AI-powered applications, and mobile systems using React, Next.js, React Native, Node.js, Fastify, PostgreSQL, MongoDB, and TypeScript in collaborative monorepo environments.",
      "Engineered scalable backend features including JWT refresh token rotation, OAuth integrations, RBAC systems, presigned URL workflows, background job queues, and secure REST APIs with comprehensive validation and error handling.",
      "Integrated advanced AI capabilities using OpenAI GPT-4o Vision, Whisper, DALL·E 3, and Anthropic Claude APIs to power computer vision, transcription, intelligent content generation, and data analysis workflows.",
      "Built and maintained modern frontend dashboards and mobile interfaces with Next.js App Router, TailwindCSS, D3.js, Recharts, and React Native while contributing to Docker-based development workflows and cloud storage integrations using AWS S3 and Cloudflare R2.",
    ],
  },
  {
    title: "Applied R&D Intern – Zero-Trust Agentic Systems",
    company: "Protect Lab, FAST-NUCES Islamabad",
    location: "Islamabad, Pakistan",
    dates: "June 2026 – Aug 2026",
    bullets: [
      "Built the first prototype of AEGIS: Governance-Aware Continuous Trust for Autonomous Agents, a five-layer zero-trust platform that re-checks every request an AI agent makes to an industrial pump simulator instead of trusting a one-time login, spanning identity, policy, risk, capability and enforcement.",
      "Built a Windows device-bound identity flow using OIDC Authorization Code + PKCE + MFA, with non-exportable P-256 keys created via the Windows CNG Platform Crypto Provider and a companion app talking to a privileged LocalService agent over protected named pipes.",
      "Implemented mutual TLS between gRPC services, OPA/Rego policy evaluation, short-lived capability tokens, a Policy Enforcement Point with replay protection, and a Raft-replicated, hash-chained audit ledger.",
      "Containerized the platform and deployed it on Kubernetes (k3s) in AWS, with CI/CD, a Windows MSI release and infrastructure workflows. This prototype became the starting point of my Final Year Project.",
    ],
  },
  {
    title: "Cybersecurity Intern",
    company: "Digital Empowerment Network (DEN)",
    location: "Remote / Islamabad, Pakistan",
    dates: "July 2025 – Sep 2025",
    bullets: [
      "Conducted penetration testing on web and network systems, identifying critical vulnerabilities and suggesting mitigation strategies.",
      "Investigated data exfiltration and social engineering incidents through digital forensics, analyzing disk and network evidence.",
      "Designed and deployed a honeypot lab with pfSense, OpenCanary, and Snort for real-time threat monitoring.",
      "Performed static malware analysis on Windows and Android samples, extracting indicators of compromise and reporting findings.",
    ],
  },
];

export default experience;
